<script setup lang="ts">
import type { PostMeta } from '@/types'

defineProps<{ post: PostMeta }>()
const fmt = new Intl.DateTimeFormat('zh-CN', { month: '2-digit', day: '2-digit', timeZone: 'Asia/Shanghai' })
</script>

<template>
  <li class="post-item">
    <RouterLink :to="`/posts/${post.slug}/`" class="entry">
      <time :datetime="post.date">{{ fmt.format(new Date(post.date)).replace('/', '.') }}</time>
      <div>
        <h3 class="post-item-title">{{ post.title }} <span v-if="post.langs?.includes('en')" class="lang-badge">EN</span></h3>
        <p class="post-item-excerpt">{{ post.excerpt }}</p>
        <p v-if="post.tags.length" class="post-item-meta">{{ post.tags.join('　·　') }}</p>
      </div>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
    </RouterLink>
  </li>
</template>
