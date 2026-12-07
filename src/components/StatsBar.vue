<template>
  <!-- Цифры компании по макету «О компании»: над каждой — шкала, синяя заливка бежит слева направо
       по мере прокрутки (начинает, когда шкала на 85% высоты экрана, заполнена к 35%).
       Стоит на главной (после «О компании») и на странице «О компании». -->
  <ul ref="root" class="stb">
    <li v-for="(s, i) in stats" :key="s.key" class="stb__item" :style="{ '--f': part(i) }">
      <strong class="stb__val">
        <CountUp :value="s.value" /><span v-if="s.unit" class="stb__unit" :class="{ 'is-word': s.word }">{{ s.word ? $t(s.unit) : s.unit }}</span>
      </strong>
      <span class="stb__label">{{ $t(s.key) }}</span>
    </li>
  </ul>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import CountUp from './CountUp.vue'
import { services } from '@/data/services'

const stats = [
  { value: 10, unit: '+', key: 'ab.st.years' },
  { value: services.length, key: 'ab.st.dirs' }, // направления = услуги сайта
  { value: 33, unit: 'ab.u.km', word: true, key: 'ab.st.km' },
  { value: 300, unit: 'ab.u.k', word: true, key: 'ab.st.people' },
]

const root = ref(null)
const p = ref(0) // заполнение всей шкалы, 0…1
// доля i-го участка
const part = (i) => Math.min(1, Math.max(0, p.value * stats.length - i))
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

let raf
const update = () => {
  const el = root.value
  if (!el) return
  if (still) { p.value = 1; return }
  const vh = window.innerHeight
  p.value = Math.min(1, Math.max(0, (vh * 0.85 - el.getBoundingClientRect().top) / (vh * 0.5)))
}
const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  cancelAnimationFrame(raf)
})
</script>

<style scoped>
.stb { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(16px, 2.1vw, 40px); }
.stb__item { position: relative; display: flex; flex-direction: column; gap: clamp(8px, 0.6vw, 12px); padding-top: clamp(22px, 1.8vw, 34px); }
/* шкала: серая подложка и синяя заливка (--f — доля, зависит от прокрутки) */
.stb__item::before, .stb__item::after { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 1px; background: #e3e5e9; }
.stb__item::after { height: 2px; top: -0.5px; background: var(--blue); transform: scaleX(var(--f, 0)); transform-origin: 0 50%; transition: transform 0.15s linear; }
.stb__val { font-size: clamp(36px, 3.4vw, 64px); font-weight: 400; letter-spacing: -0.03em; line-height: 1; color: var(--deep-2); white-space: nowrap; }
.stb__unit { color: var(--blue); }
.stb__unit.is-word { margin-left: 0.22em; font-size: 0.45em; font-weight: 500; letter-spacing: 0; }
.stb__label { white-space: pre-line; font-size: clamp(14px, 0.9vw, 17px); line-height: 1.47; color: #6b788c; }
@media (max-width: 1000px) { .stb { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 40px; } }
</style>
