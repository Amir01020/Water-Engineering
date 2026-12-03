<template>
  <!-- Команда: одно большое фото раскрывается из маленького окна и «увеличивается» при прокрутке -->
  <section ref="root" class="ht section">
    <div class="container">
      <div class="ht-frame" :style="{ clipPath: clip }">
        <img :src="photo" alt="Команда Water Engineering-Pro" :style="{ transform: `scale(${scale})` }" @error="photo = '/images/projects/kashkadarya.jpg'" />
      </div>
      <div class="ht-foot">
        <div>
          <p class="ht-lead" v-reveal>{{ $t('h.team.lead') }}</p>
          <router-link to="/about#team" class="ht-btn">
            {{ $t('h.team.btn') }}
            <svg viewBox="0 0 18 18"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.4" /></svg>
          </router-link>
        </div>
        <p class="ht-text" v-reveal>{{ $t('h.team.text') }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const root = ref(null)
const photo = ref('/images/gen/team-drawings.jpg')
const p = ref(0) // 0 — фото ещё маленькое, 1 — раскрыто полностью

const clip = computed(() => {
  const e = 1 - Math.pow(1 - p.value, 3)
  const x = (1 - e) * 22 // % отступа по бокам
  const y = (1 - e) * 18 // % сверху и снизу
  return `inset(${y}% ${x}% ${y}% ${x}%)`
})
const scale = computed(() => 1.25 - 0.25 * (1 - Math.pow(1 - p.value, 3)))

let raf
const update = () => {
  const el = root.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const vh = window.innerHeight
  // раскрытие от момента появления блока до середины экрана
  p.value = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.85)))
}
const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { p.value = 1; return }
  window.addEventListener('scroll', onScroll, { passive: true })
  update()
})
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) })
</script>

<style scoped>
.ht-frame { aspect-ratio: 1490 / 800; overflow: hidden; background: var(--surface); will-change: clip-path; }
.ht-frame img { width: 100%; height: 100%; object-fit: cover; will-change: transform; }
.ht-foot { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; flex-wrap: wrap; margin-top: clamp(32px, 4vw, 56px); }
.ht-lead { font-size: clamp(20px, 1.8vw, 28px); line-height: 1.35; letter-spacing: -0.015em; max-width: 34ch; margin-bottom: 32px; }
.ht-btn { display: inline-flex; align-items: center; gap: 28px; height: 48px; padding: 0 20px; border: 1px solid var(--line-strong); font-size: 14px; font-weight: 500; transition: background 0.3s, color 0.3s; }
.ht-btn svg { width: 14px; }
.ht-btn:hover { background: var(--navy); color: var(--white); }
.ht-text { max-width: 36ch; font-size: 15px; line-height: 1.6; color: var(--ink-2); }
</style>
