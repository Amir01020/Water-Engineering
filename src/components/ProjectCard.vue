<template>
  <router-link :to="`/projects/${project.slug}`" class="pc card" data-cursor>
    <div class="pc__media">
      <AppImage :src="project.image" :alt="project.title" :ratio="ratio" />
    </div>
    <div class="pc__body">
      <div class="pc__tags">
        <span v-for="c in project.categories" :key="c" class="mono">{{ c }}</span>
        <span class="mono pc__region">{{ project.region }}</span>
      </div>
      <h3 class="pc__title">{{ project.title }}</h3>
      <span class="pc__more">
        Смотреть проект
        <svg viewBox="0 0 18 18"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" /></svg>
      </span>
    </div>
  </router-link>
</template>

<script setup>
import AppImage from './AppImage.vue'
defineProps({ project: Object, ratio: { type: String, default: '4 / 3' } })
</script>

<style scoped>
.pc { display: flex; flex-direction: column; gap: 16px; padding: 10px; transition: border-color 0.3s, background 0.3s; }
.pc:hover { border-color: var(--cyan); background: var(--white); }
.pc__media { position: relative; overflow: hidden; border-radius: 0; }
.pc__media :deep(.ai) { border-radius: 0; }
.pc__media :deep(img) { transition: transform 1s var(--ease-out); }
.pc:hover .pc__media :deep(img) { transform: scale(1.04); }
.pc__body { display: flex; flex-direction: column; gap: 10px; padding: 0 8px 10px; flex: 1; }
.pc__tags { display: flex; gap: 6px 12px; flex-wrap: wrap; font-size: 13px; color: var(--ink-3); }
.pc__title { font-size: 18px; font-weight: 600; line-height: 1.3; letter-spacing: -0.01em; }
.pc__more { margin-top: auto; display: inline-flex; align-items: center; gap: 8px; font-weight: 600; font-size: 14px; }
.pc__more svg { width: 16px; transition: transform 0.4s var(--ease); }
.pc:hover .pc__more svg { transform: translateX(4px); }
</style>
