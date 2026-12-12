<script setup lang="ts">
import { useRoute } from 'vue-router'
import { site } from '@/site.config'
import ThemeToggle from './ThemeToggle.vue'
import Landscape from './Landscape.vue'
const route = useRoute()
</script>

<template>
  <header class="site-header" :class="{ panorama: route.name === 'home' }">
    <Landscape v-if="route.name === 'home'" />
    <div class="mast">
      <div class="site-brand">
        <RouterLink to="/" class="site-title">{{ site.title }}</RouterLink>
        <p v-if="route.name === 'home'" class="site-subtitle">{{ site.subtitle }}</p>
      </div>
      <nav class="site-nav" aria-label="主导航">
        <RouterLink to="/" :class="{ active: route.name === 'home' }">首页</RouterLink>
        <RouterLink to="/about" :class="{ active: route.name === 'about' }">关于</RouterLink>
        <ThemeToggle />
      </nav>
    </div>
  </header>
</template>
