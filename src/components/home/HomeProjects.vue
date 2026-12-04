<template>
  <!-- Проекты как в макете «03 Наши проекты» и секции «A selection of our work» на lpas.com:
       ряд = большой проект + два маленьких (во втором ряду зеркально).
       Маленькие сначала стоят по верху большого, при прокрутке съезжают вниз и встают по его низу. -->
  <section class="hp section">
    <div class="container">
      <div class="hp-head">
        <h2 class="hp-title" v-reveal>{{ $t('home.projects') }}</h2>
        <router-link to="/projects" class="hp-all">
          {{ $t('h.prj.all') }} ({{ String(projects.length).padStart(2, '0') }})
          <svg viewBox="0 0 18 18"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.4" /></svg>
        </router-link>
      </div>

      <div v-for="(row, r) in rows" :key="r" :ref="(el) => (rowEls[r] = el)" class="hp-row" :class="`hp-row--${r}`">
        <router-link :to="`/projects/${row.big.slug}`" class="pt pt--big" v-reveal="'fade'">
          <div class="pt__media" :class="r === 0 ? 'cut-tl' : 'cut-br'">
            <img :src="row.big.cover || row.big.image" :alt="row.big.title" loading="lazy" />
          </div>
          <h3 class="pt__title">{{ row.big.short || row.big.title }}</h3>
          <p class="pt__meta"><span v-for="t in row.big.tags" :key="t">{{ t }}</span></p>
        </router-link>

        <div class="hp-smalls">
          <router-link v-for="p in row.small" :key="p.slug" :to="`/projects/${p.slug}`" class="pt" v-reveal="'fade'">
            <div class="pt__media">
              <img :src="p.cover || p.image" :alt="p.title" loading="lazy" />
            </div>
            <h3 class="pt__title">{{ p.short || p.title }}</h3>
            <p class="pt__meta"><span v-for="t in p.tags" :key="t">{{ t }}</span></p>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { projects } from '@/data/projects'

const pick = (slug) => projects.find((p) => p.slug === slug)
// порядок и раскладка — как в макете
const rows = [
  { big: pick('syrdarya-water-supply'), small: [pick('nukus-sewerage'), pick('kashkadarya-wwtp-concept')] },
  { big: pick('khorezm-sewerage'), small: [pick('yangiyer-supervision'), pick('afd-masterplan')] },
]

const rowEls = []
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

// маленькие проекты съезжают вниз, пока ряд поднимается от 65% до 15% высоты экрана
const update = () => {
  const vh = window.innerHeight
  const off = still || window.innerWidth < 760
  rowEls.forEach((row) => {
    if (!row) return
    const smalls = row.querySelector('.hp-smalls')
    if (off) { smalls.style.transform = ''; return }
    const max = row.querySelector('.pt--big .pt__media').offsetHeight - smalls.querySelector('.pt__media').offsetHeight
    const p = clamp((vh * 0.65 - row.getBoundingClientRect().top) / (vh * 0.5), 0, 1)
    smalls.style.transform = `translate3d(0, ${(p * max).toFixed(1)}px, 0)`
  })
}

let raf
const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  update()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  cancelAnimationFrame(raf)
})
</script>

<style scoped>
.hp-head { position: relative; display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; padding-bottom: clamp(20px, 2vw, 28px); margin-bottom: clamp(20px, 2vw, 28px); }
/* линия под заголовком: ждёт касания путеводной линии и расходится из точки касания */
.hp-head::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--line-strong);
  transform-origin: var(--ox, 50%) 50%; transition: transform 1.1s var(--ease); }
.hp-head.ln-wait::after { transform: scaleX(0); }
.hp-head.ln-wait.is-drawn::after { transform: scaleX(1); }
.hp-title { font-size: clamp(40px, 5vw, 80px); font-weight: 400; letter-spacing: -0.04em; line-height: 1; }
.hp-all { white-space: nowrap; display: inline-flex; align-items: center; gap: 12px; font-size: 15px; font-weight: 500; }
.hp-all svg { width: 16px; transition: transform 0.4s var(--ease); }
.hp-all:hover svg { transform: translateX(4px); }

/* ряд: большой проект на половину ширины, два маленьких — на другую */
.hp-row { --g: clamp(8px, 0.8vw, 12px); display: grid; grid-template-columns: 1fr 1fr; gap: var(--g); align-items: start; }
.hp-row + .hp-row { margin-top: clamp(40px, 5vw, 72px); }
.hp-row--1 .pt--big { order: 2; }
.hp-smalls { display: grid; grid-template-columns: 1fr 1fr; gap: var(--g); will-change: transform; }

.pt { display: flex; flex-direction: column; }
.pt__media { aspect-ratio: 13 / 10; overflow: hidden; background: var(--surface); }
.pt__media img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.02); transition: transform 1.2s cubic-bezier(0.14, 0.83, 0.4, 1); }
.pt:hover .pt__media img { transform: scale(1.07); }
/* срезанный угол у больших фото — как отметка на чертеже */
.cut-tl { clip-path: polygon(48px 0, 100% 0, 100% 100%, 0 100%, 0 48px); }
.cut-br { clip-path: polygon(0 0, 100% 0, 100% calc(100% - 48px), calc(100% - 48px) 100%, 0 100%); }
.pt__title { margin-top: 14px; font-size: clamp(15px, 1.15vw, 18px); font-weight: 400; line-height: 1.35; letter-spacing: -0.01em; max-width: 40ch; transition: color 0.3s; }
.pt:hover .pt__title { color: var(--cyan); }
.pt__meta { margin-top: 6px; font-size: 12px; line-height: 1.5; color: var(--ink-3); }
.pt__meta span + span::before { content: '·'; margin: 0 6px; }

@media (max-width: 760px) {
  .hp-row { grid-template-columns: 1fr; row-gap: 32px; }
  .hp-row--1 .pt--big { order: 0; }
  .hp-smalls { column-gap: var(--g); row-gap: 32px; }
  .cut-tl, .cut-br { clip-path: none; }
}
</style>
