<script setup lang="ts">
import { computed, ref } from 'vue'
import { posts } from 'virtual:posts'
import type { PostMeta } from '@/types'
import PostItem from '@/components/PostItem.vue'

// 标签筛选（客户端过滤，不额外发请求）
const activeTag = ref<string | null>(null)
const allTags = computed(() => [...new Set(posts.flatMap((p) => p.tags))].sort())
const filtered = computed(() =>
  activeTag.value ? posts.filter((p) => p.tags.includes(activeTag.value!)) : posts,
)

// 按年份分组展示
const groups = computed(() => {
  const map = new Map<number, PostMeta[]>()
  for (const p of filtered.value) {
    if (!map.has(p.year)) map.set(p.year, [])
    map.get(p.year)!.push(p)
  }
  return [...map.entries()].sort((a, b) => b[0] - a[0])
})
</script>

<template>
  <section class="home">
    <div class="archive-title">
      <h1>文章归档</h1>
      <label class="filter">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M6 12h12m-9 6h6"/></svg>
        <select v-model="activeTag" aria-label="按标签筛选">
          <option :value="null">全部标签</option>
          <option v-for="t in allTags" :key="t" :value="t">{{ t }}</option>
        </select>
      </label>
    </div>


    <div v-for="[year, list] in groups" :key="year" class="year-group">
      <h2 class="year">{{ year }}</h2>
      <ul class="post-list">
        <PostItem v-for="p in list" :key="p.slug" :post="p" />
      </ul>
    </div>

    <p v-if="!filtered.length" class="empty">这里还没有文章。</p>
  </section>
</template>
