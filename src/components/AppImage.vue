<template>
  <!-- Изображение с «чертёжным» проявлением.
       Если файла ещё нет (сгенерированное фото), показывается чертёжная заглушка с именем файла. -->
  <div class="ai" :class="{ 'ai--cover': cover }" :style="ratio ? { aspectRatio: ratio } : null" v-reveal="animate ? 'blueprint' : 'fade'">
    <img
      v-if="current && !failed"
      :src="current"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      @error="onError"
    />
    <div v-else class="ai__ph img-wrap">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0L100 100M100 0L0 100" /></svg>
      <span class="mono">{{ fileName }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  src: String,
  fallback: String,
  alt: { type: String, default: '' },
  ratio: String,
  cover: { type: Boolean, default: true },
  eager: Boolean,
  animate: { type: Boolean, default: true },
})

const current = ref(props.src)
const failed = ref(false)
const fileName = computed(() => (props.src || '').split('/').pop() || 'image.jpg')

watch(() => props.src, (v) => { current.value = v; failed.value = false })

function onError() {
  if (props.fallback && current.value !== props.fallback) current.value = props.fallback
  else failed.value = true
}
</script>

<style scoped>
.ai { position: relative; overflow: hidden; background: var(--surface); border-radius: 0; }
.ai img { width: 100%; height: 100%; }
.ai--cover img { object-fit: cover; position: absolute; inset: 0; }
.ai:not([style]) { height: 100%; min-height: 200px; }
.ai__ph { position: absolute; inset: 0; display: grid; place-items: center; color: var(--ink-3); background: var(--surface); }
.ai__ph svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.ai__ph path { fill: none; stroke: rgba(28, 42, 52, 0.08); stroke-width: 0.3; vector-effect: non-scaling-stroke; }
.ai__ph span { position: relative; background: var(--white); padding: 6px 12px; font-size: 13px; border: 1px solid var(--line); border-radius: 0; }
</style>
