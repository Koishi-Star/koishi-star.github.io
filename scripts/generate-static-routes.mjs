// 构建后处理：为每个文章路由生成真实的静态入口（200 而非 404 兜底），
// 并为首页、文章页写入各自的 title / description / canonical / Open Graph。
// 同时生成 sitemap.xml、robots.txt 和带 noindex 的 404.html。
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const root = process.cwd()
const dist = path.join(root, 'dist')
const postsDir = path.join(root, 'posts')

const ORIGIN = 'https://koishi-star.github.io'
const SITE = {
  title: '犹格泡泡的时光屋',
  description: '犹格泡泡的时光屋 —— 以追求真理，将世间一切孩子气地收藏至宝库之中。',
}

const templatePath = path.join(dist, 'index.html')
if (!fs.existsSync(templatePath)) {
  console.error('[static-routes] dist/index.html not found, run vite build first')
  process.exit(1)
}
const template = fs.readFileSync(templatePath, 'utf8')

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

function renderPage({ title, description, route, type = 'website', date, tags = [], noindex = false }) {
  const fullTitle = title ? `${title} · ${SITE.title}` : SITE.title
  const url = ORIGIN + route
  const meta = [
    ...(noindex
      ? ['<meta name="robots" content="noindex" />']
      : [
          `<link rel="canonical" href="${esc(url)}" />`,
          `<meta property="og:site_name" content="${esc(SITE.title)}" />`,
          `<meta property="og:title" content="${esc(fullTitle)}" />`,
          `<meta property="og:description" content="${esc(description)}" />`,
          `<meta property="og:url" content="${esc(url)}" />`,
          `<meta property="og:type" content="${type}" />`,
          ...(date ? [`<meta property="article:published_time" content="${esc(date)}" />`] : []),
          ...tags.map((t) => `<meta property="article:tag" content="${esc(t)}" />`),
          '<meta name="twitter:card" content="summary" />',
        ]),
  ]
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(fullTitle)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${esc(description)}" />\n    ${meta.join('\n    ')}`,
    )
}

function writeRoute(route, html) {
  // route 以 / 结尾：/posts/xxx/ → dist/posts/xxx/index.html
  const clean = route.replace(/^\/+|\/+$/g, '')
  const dir = clean ? path.join(dist, ...clean.split('/')) : dist
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8')
}

// ---- 扫描文章元数据（同一 slug 优先用中文版元数据） ----
const bySlug = new Map()
for (const file of fs.readdirSync(postsDir)) {
  if (!file.endsWith('.md') || file.startsWith('_')) continue
  const isEn = file.endsWith('.en.md')
  const slug = file.slice(0, isEn ? -'.en.md'.length : -'.md'.length)
  const { data: fm } = matter(fs.readFileSync(path.join(postsDir, file), 'utf8'))
  const entry = {
    slug,
    lang: isEn ? 'en' : 'zh',
    title: typeof fm.title === 'string' ? fm.title : slug,
    excerpt: typeof fm.excerpt === 'string' ? fm.excerpt : SITE.description,
    date: fm.date ? new Date(fm.date).toISOString() : undefined,
    dateKey: fm.date ? String(fm.date instanceof Date ? fm.date.toISOString() : fm.date).slice(0, 10) : undefined,
    tags: Array.isArray(fm.tags) ? fm.tags.map(String) : [],
  }
  const prev = bySlug.get(slug)
  if (!prev || (prev.lang === 'en' && entry.lang === 'zh')) bySlug.set(slug, entry)
}

const posts = [...bySlug.values()].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
const sitemapUrls = []

// ---- 首页 ----
const homeHtml = renderPage({
  title: '',
  description: SITE.description,
  route: '/',
})
fs.writeFileSync(path.join(dist, 'index.html'), homeHtml, 'utf8')
sitemapUrls.push({ loc: ORIGIN + '/', lastmod: undefined })

// ---- 关于 ----
const aboutHtml = renderPage({
  title: '关于',
  description: '关于犹格泡泡：从底层手写的 Vue 小站，以及目前关注的方向。',
  route: '/about/',
})
writeRoute('/about/', aboutHtml)
sitemapUrls.push({ loc: ORIGIN + '/about/' })

// ---- 文章 ----
for (const p of posts) {
  const route = `/posts/${p.slug}/`
  const html = renderPage({
    title: p.title,
    description: p.excerpt,
    route,
    type: 'article',
    date: p.date,
    tags: p.tags,
  })
  writeRoute(route, html)
  sitemapUrls.push({
    loc: ORIGIN + route,
    lastmod: p.dateKey,
  })
}

// ---- sitemap.xml ----
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map(
    (u) =>
      `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`,
  ),
  '</urlset>',
  '',
].join('\n')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap, 'utf8')

// ---- robots.txt ----
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`,
  'utf8',
)

// ---- 404.html：SPA 兜底，但明确 noindex（未知路径仍然返回 404 状态码） ----
fs.writeFileSync(
  path.join(dist, '404.html'),
  renderPage({ title: '页面不存在', description: SITE.description, route: '/', noindex: true }),
  'utf8',
)

console.log(`[static-routes] generated ${posts.length} post pages, about, sitemap.xml, robots.txt, 404.html`)
