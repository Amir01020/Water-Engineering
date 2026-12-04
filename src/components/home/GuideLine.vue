<template>
  <!-- Путеводная линия по макету «Главная.svg»: синие вертикальные отрезки (2px) в полях и промежутках
       между текстами. Каждый отрезок прорисовывается вместе с прокруткой — кончик держится на 75% высоты
       экрана, при прокрутке вверх втягивается обратно. Где отрезок касается линии сетки, та прорисовывается
       из точки касания. Позиции считаются по реальной вёрстке, поэтому линия не режет текст ни на каком экране.
       Отрезок в «Почему выбирают нас» живёт в HomeWhy — он ездит вместе с фото. -->
  <svg ref="svg" class="gl" :width="w" :height="h" :viewBox="`0 0 ${w} ${h}`" aria-hidden="true">
    <defs>
      <clipPath :id="`${uid}-hero`"><rect x="0" y="0" :width="w" :height="heroBottom" /></clipPath>
      <!-- участки, где линия другого цвета: белая на фото, светло-синяя на тёмной панели заявки -->
      <clipPath v-for="c in COLORS" :id="`${uid}-${c}`" :key="c">
        <rect v-for="(z, i) in zones.filter((z) => z.c === c)" :key="i" :x="z.x" :y="z.y" :width="z.w" :height="z.h" />
      </clipPath>
      <!-- всё остальное ниже первого экрана: синяя -->
      <mask :id="`${uid}-page`" maskUnits="userSpaceOnUse" x="0" y="0" :width="w" :height="h">
        <rect x="0" :y="heroBottom" :width="w" :height="Math.max(0, h - heroBottom)" fill="#fff" />
        <rect v-for="(z, i) in zones" :key="i" :x="z.x" :y="z.y" :width="z.w" :height="z.h" fill="#000" />
      </mask>
    </defs>
    <template v-for="(r, i) in lines" :key="i">
      <!-- на первом экране: синяя на чертеже, белая на видео -->
      <path v-if="r.hero" :d="r.d" class="gl__path gl__path--hero" :class="{ 'is-white': heroDark }" :clip-path="`url(#${uid}-hero)`" :style="dash(r)" />
      <path :d="r.d" class="gl__path" :mask="`url(#${uid}-page)`" :style="dash(r)" />
      <template v-for="c in COLORS" :key="c">
        <path v-if="zones.some((z) => z.c === c)" :d="r.d" class="gl__path" :class="`is-${c}`" :clip-path="`url(#${uid}-${c})`" :style="dash(r)" />
      </template>
    </template>
  </svg>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  intro: { type: Boolean, default: false }, // первый экран показался — верхние отрезки рисуются сами
  heroDark: { type: Boolean, default: false }, // на первом экране уже видео
})

const COLORS = ['white', 'soft']
const uid = `gl${Math.random().toString(36).slice(2, 8)}`
const svg = ref(null)
const w = ref(0)
const h = ref(0)
const heroBottom = ref(0)
const lines = ref([]) // для отрисовки: { d, total, drawn, hero }
const zones = ref([]) // { x, y, w, h, c }
const dash = (r) => ({ strokeDasharray: r.total, strokeDashoffset: r.total - r.drawn })

const TIP = 0.75 // кончик линии — на этой доле высоты экрана (как на behaveglobal)
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const ease = (x) => 1 - Math.pow(1 - x, 3)

let routes = [] // { pts, segs, total, y0, gated, introLen, target }
let triggers = [] // сетки без своего отрезка: прорисовываются, когда до них дошла прокрутка
let introP = 0

function measure() {
  const root = svg.value?.parentElement
  if (!root) return
  const page = root.parentElement || root
  const R = root.getBoundingClientRect()
  const q = (sel, ctx = root) => ctx.querySelector(sel)
  const box = (el) => {
    const r = el.getBoundingClientRect()
    return { el, x: r.left - R.left, y: r.top - R.top, w: r.width, h: r.height, r: r.right - R.left, b: r.bottom - R.top }
  }
  // реальные границы текста (а не блока)
  const text = (el) => {
    const rg = document.createRange()
    rg.selectNodeContents(el)
    const r = rg.getBoundingClientRect()
    return { x: r.left - R.left, y: r.top - R.top, r: r.right - R.left, b: r.bottom - R.top }
  }
  const px = (v) => Math.round(v) + 0.5
  const y = (v) => Math.round(v)

  const nums = q('.nums')
  const title = q('.hero__title')
  const hero = q('.hero')
  if (!nums || !title || !hero) return
  const N = box(nums)
  const lo = N.x // левый край контента
  const X0 = px(lo - 14) // поле слева от контента — там линия не заденет ни одного текста
  const narrow = R.width < 760
  const vline = (x, y1, y2) => [[x, y(y1)], [x, y(y2)]]
  // отрезок в промежутке левее текста; если промежутка нет (телефон, перенос) — по левому полю
  const beside = (el, gap, minLeft = lo + 12) => {
    if (narrow || !el) return X0
    const x = text(el).x - gap
    return x >= minLeft ? px(x) : X0
  }

  const list = []
  const zs = []
  const T = box(title)
  heroBottom.value = box(hero).b
  const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80

  // 0. Шапка: короткий отрезок у бургера — от верха страницы до низа шапки
  list.push({ pts: vline(X0, 0, headerH), hero: true, gated: true, introLen: headerH })

  // 1. Первый экран: вдоль заголовка вниз, через низ экрана — до заголовка «О компании»
  const aboutTitle = q('.about__title')
  list.push({ pts: vline(X0, T.y, aboutTitle ? box(aboutTitle).b + 8 : N.y), hero: true, gated: true, introLen: T.h })

  // 2. «О компании»: в промежутке между колонками, рядом с текстом
  const lead = q('.about__text .lead')
  if (lead) {
    const L = text(lead)
    list.push({ pts: vline(beside(lead, 31), L.y - 14, L.b + 6) })
  }
  // сетка цифр прорисовывается слева направо, когда до неё дошла прокрутка
  ;[...nums.children].forEach((li, i) => li.style.setProperty('--d', `${(i * 0.18).toFixed(2)}s`))
  triggers = [{ el: nums, y: N.y, ox: '0%' }]

  // 3. Услуги: рядом с подзаголовком, по его высоте
  const hsLead = q('.hs-lead')
  if (hsLead) {
    const L = text(hsLead)
    list.push({ pts: vline(beside(hsLead, 24), L.y - 6, L.b + 10) })
  }

  // 4. Проекты: от линии под заголовком вниз по промежутку между большим фото и маленькими — до конца ряда
  const hpHead = q('.hp-head')
  const row = q('.hp-row')
  if (hpHead && row) {
    const H = box(hpHead)
    const big = q('.pt--big .pt__media', row)
    const smalls = q('.hp-smalls', row)
    let x = X0
    if (!narrow && big && smalls) {
      const B = box(big)
      const S = box(smalls)
      x = px(S.x > B.r ? (B.r + S.x) / 2 : (S.r + B.x) / 2)
    }
    const pts = vline(x, H.b - 1, box(row).b)
    list.push({ pts, target: { el: hpHead, ox: `${(((x - H.x) / H.w) * 100).toFixed(2)}%`, at: 'start' } })
  }

  // 5. Команда: из нижней части фото (белая) вниз, рядом с правым текстом (синяя)
  const pin = q('.ht-pin')
  const htText = q('.ht-text')
  const htLeft = q('.ht-foot > div')
  if (pin && htText) {
    const P = box(pin)
    const Tx = text(htText)
    const minLeft = htLeft ? box(htLeft).r + 16 : lo + 12
    const x = beside(htText, 32, minLeft)
    if (narrow) list.push({ pts: vline(x, box(q('.ht-foot')).y, Tx.b + 8) })
    else {
      const stageH = q('.ht-stage')?.clientHeight || window.innerHeight
      zs.push({ x: 0, y: P.b - stageH, w: R.width, h: stageH, c: 'white' })
      list.push({ pts: vline(x, P.b - stageH * 0.25, Tx.b + 8) })
    }
  }

  // 6. Партнёры: по левому полю от «Стать партнёром» до ленты логотипов — её линия расходится из точки касания
  const join = q('.hpt-join')
  const strip = q('.hpt .ps')
  if (join && strip) {
    const S = box(strip)
    list.push({ pts: vline(X0, box(join).y - 20, S.y), target: { el: strip, ox: `${(((X0 - S.x) / S.w) * 100).toFixed(2)}%`, at: 'end' } })
  }

  // 7. Блог → заявка в подвале: по левому полю до низа кнопки «Связаться с нами»; на тёмной панели — светло-синяя
  const blog = q('.home-blog')
  const btn = q('.cta__btn', page)
  const ctaL = q('.cta__l', page)
  if (blog && btn) {
    if (ctaL) { const C = box(ctaL); zs.push({ x: C.x, y: C.y, w: C.w, h: C.h, c: 'soft' }) }
    list.push({ pts: vline(px(box(btn).x - 14), box(blog).y, box(btn).b) })
  }

  // геометрия отрезков
  routes = list.map((r) => {
    const segs = []
    for (let i = 1; i < r.pts.length; i++) {
      const [ax, ay] = r.pts[i - 1]
      const [bx, by] = r.pts[i]
      segs.push({ len: Math.abs(bx - ax) + Math.abs(by - ay) })
    }
    const total = segs.reduce((s, g) => s + g.len, 0)
    return { ...r, segs, total, y0: r.pts[0][1], introLen: Math.min(r.introLen || 0, total), on: null }
  })
  for (const t of [...routes.map((r) => r.target).filter(Boolean), ...triggers]) {
    t.el.classList.add('ln-wait') // линия сетки ждёт касания
    t.el.style.setProperty('--ox', t.ox)
    t.on = null
  }
  zones.value = zs
  lines.value = routes.map((r) => ({
    d: r.pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' '),
    total: r.total,
    drawn: 0,
    hero: !!r.hero,
  }))
  w.value = Math.ceil(R.width)
  h.value = Math.ceil(Math.max(...list.flatMap((r) => r.pts.map((p) => p[1])), ...zs.map((z) => z.y + z.h)) + 4)
  update()
}

const toggle = (t, on) => {
  if (on === t.on) return
  t.on = on
  t.el.classList.toggle('is-drawn', on)
}

function update() {
  const root = svg.value?.parentElement
  if (!root || !routes.length) return
  const top = root.getBoundingClientRect().top
  const tip = window.innerHeight * TIP - top
  routes.forEach((r, i) => {
    let len = still ? r.total : Math.max(0, tip - r.y0)
    // верхние отрезки ждут, пока первый экран покажется, и дорисовываются сами
    if (r.gated && !still) len = introP > 0 ? Math.max(len, r.introLen * ease(introP)) : 0
    len = Math.min(r.total, len)
    if (lines.value[i]) lines.value[i].drawn = len
    if (r.target) toggle(r.target, r.target.at === 'start' ? len > 0 : len >= r.total - 1)
  })
  triggers.forEach((t) => toggle(t, still || tip >= t.y))
}

// верхние отрезки дорисовываются сами, когда первый экран показался
let introRaf
function playIntro() {
  const t0 = performance.now()
  const step = (now) => {
    introP = Math.min(1, (now - t0) / 1100)
    update()
    if (introP < 1) introRaf = requestAnimationFrame(step)
  }
  introRaf = requestAnimationFrame(step)
}
watch(() => props.intro, (v) => { if (v) playIntro() })

let raf
const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
let mraf
const remeasure = () => { cancelAnimationFrame(mraf); mraf = requestAnimationFrame(measure) }
let ro
onMounted(() => {
  measure()
  if (props.intro) playIntro()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', remeasure)
  ro = new ResizeObserver(remeasure)
  ro.observe(svg.value.parentElement)
  document.fonts?.ready.then(remeasure)
  // после перехода между страницами вёрстка встаёт на место не сразу
  setTimeout(remeasure, 1200)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', remeasure)
  ro?.disconnect()
  cancelAnimationFrame(raf)
  cancelAnimationFrame(mraf)
  cancelAnimationFrame(introRaf)
})
</script>

<style scoped>
.gl { position: absolute; left: 0; top: 0; z-index: 3; pointer-events: none; overflow: visible; }
.gl__path { fill: none; stroke: var(--blue); stroke-width: 2; }
.gl__path--hero { transition: stroke 1.2s var(--ease); }
.gl__path.is-white { stroke: rgba(255, 255, 255, 0.92); }
.gl__path.is-soft { stroke: #7fb2d6; }
</style>
