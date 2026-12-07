<template>
  <!-- Карточка статьи по макету «Блог»: фото, рубрика и дата, заголовок, подводка, «Читать статью →».
       Используется на /blog, в «Читайте также» и на главной. -->
  <router-link :to="`/blog/${post.slug}`" class="bcard">
    <div class="bcard__media">
      <AppImage :src="post.image" :alt="post.title" :animate="false" />
    </div>
    <p class="bcard__meta">
      <span class="bcard__cat">{{ post.category }}</span>
      <time :datetime="post.date">{{ formatDate(post.date) }}</time>
    </p>
    <h3 class="bcard__title">{{ post.title }}</h3>
    <p class="bcard__ex">{{ post.excerpt }}</p>
    <span class="bcard__more">
      Читать статью
      <svg viewBox="0 0 20 12" aria-hidden="true"><path d="M0 6h18M13 1l5 5-5 5" /></svg>
    </span>
  </router-link>
</template>

<script setup>
import AppImage from './AppImage.vue'
import { formatDate } from '@/data/blog'
defineProps({ post: { type: Object, required: true } })
</script>

<style scoped>
.bcard { display: flex; flex-direction: column; height: 100%; color: var(--deep-2); }
.bcard__media { aspect-ratio: 576 / 340; overflow: hidden; background: var(--surface); }
.bcard__media :deep(.ai) { height: 100%; min-height: 0; }
.bcard__media :deep(img) { transition: transform 1.2s cubic-bezier(0.14, 0.83, 0.4, 1); }
.bcard:hover .bcard__media :deep(img) { transform: scale(1.05); }

.bcard__meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px clamp(14px, 1.05vw, 20px); margin-top: clamp(18px, 1.45vw, 28px); font-family: var(--font-head); font-size: clamp(11px, 0.73vw, 14px); line-height: 1.3; color: #8a96a8; }
.bcard__cat { font-weight: 500; letter-spacing: 0.04em; text-transform: uppercase; color: var(--blue); }
.bcard__title { margin-top: clamp(12px, 1vw, 18px); font-family: var(--font-head); font-size: clamp(18px, 1.35vw, 26px); font-weight: 500; line-height: 1.3; letter-spacing: -0.01em; transition: color 0.3s; }
.bcard:hover .bcard__title { color: var(--blue); }
.bcard__ex { margin-top: clamp(8px, 0.65vw, 12px); font-size: clamp(14px, 0.9vw, 17px); line-height: 1.55; color: #6b788c; }
.bcard__more { margin-top: auto; padding-top: clamp(16px, 1.3vw, 24px); display: inline-flex; align-items: center; gap: 14px; font-family: var(--font-head); font-size: clamp(13px, 0.83vw, 16px); font-weight: 500; }
.bcard__more svg { width: 20px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.4; transition: transform 0.4s var(--ease); }
.bcard:hover .bcard__more svg { transform: translateX(5px); }
</style>
