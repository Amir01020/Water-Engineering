<template>
  <router-link :to="`/blog/${post.slug}`" class="post card" data-cursor>
    <AppImage :src="post.image" :alt="post.title" ratio="4 / 3" />
    <div class="post__meta mono">
      <span class="post__cat">{{ post.category }}</span>
      <span>{{ formatDate(post.date) }}</span>
      <span>{{ post.read }}</span>
    </div>
    <h3 class="post__title">{{ post.title }}</h3>
    <p class="post__ex muted">{{ post.excerpt }}</p>
  </router-link>
</template>

<script setup>
import AppImage from './AppImage.vue'
import { formatDate } from '@/data/blog'
defineProps({ post: Object })
</script>

<style scoped>
.post { display: flex; flex-direction: column; gap: 12px; padding: 10px 10px 20px; transition: border-color 0.3s, background 0.3s; }
.post:hover { border-color: var(--cyan); background: var(--white); }
.post :deep(.ai) { border-radius: 0; }
.post__meta, .post__title, .post__ex { padding: 0 8px; }
.post__meta { display: flex; gap: 12px; flex-wrap: wrap; font-size: 13px; color: var(--ink-3); margin-top: 6px; }
.post__cat { color: var(--navy); font-weight: 600; }
.post__title { font-size: 19px; font-weight: 600; line-height: 1.3; letter-spacing: -0.01em; }
.post__ex { font-size: 14px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
</style>
