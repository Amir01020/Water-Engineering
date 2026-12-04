<template>
  <!-- Путеводная линия: синие вертикальные отрезки (2px) в полях и промежутках между текстами.
       Каждый отрезок прорисовывается вместе с прокруткой — кончик держится на 75% высоты экрана,
       при прокрутке вверх втягивается обратно. Где отрезок касается линии сетки, та прорисовывается
       из точки касания. Сами отрезки задаёт страница (проп build) — по реальной вёрстке, поэтому
       линия не режет текст ни на каком экране. -->
  <svg ref="svg" class="gl" :width="w" :height="h" :viewBox="`0 0 ${w} ${h}`" aria-hidden="true">
    <defs>
      <clipPath :id="`${uid}-hero`"><rect x="0" y="0" :width="w" :height="heroBottom" /></clipPath>
      <!-- участки, где линия другого цвета: белая на фото, светло-синяя на тёмных панелях -->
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
      <!-- на первом экране главной: синяя на чертеже, белая на видео -->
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
  // (ctx) => { lines, zones?, triggers?, heroBottom? } — отрезки страницы, см. ctx ниже
  build: { type: Function, required: true },
  // от левого края этого элемента считается поле страницы, где идёт линия
  anchor: { type: String, default: '.container' },
  intro: { type: Boolean, default: true }, // первый экран показался — верхние отрезки (gated) рисуются сами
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

let routes = [] // { pts, base, segs, total, gated, introLen, target, follow? }
let triggers = [] // сетки без своего отрезка: прорисовываются, когда до них дошла прокрутка
let introP = 0

function measure() {
  const root = svg.value?.parentElement
  if (!root) return
  const page = root.parentElement || root
  const R = root.getBoundingClientRect()
  const q = (sel, ctx = root) => ctx.querySelector(sel)
  // Сдвиг от анимации появления: блок с v-reveal ещё «въезжает» снизу (translateY 40px).
  // Линию ставим по месту, где он встанет, — иначе отрезок съезжает ниже текста.
  const shift = (el) => {
    let dx = 0
    let dy = 0
    for (let n = el; n && n !== root; n = n.parentElement) {
      if (!n.classList.contains('rv')) continue
      const t = getComputedStyle(n).transform
      if (t && t !== 'none') {
        const m = new DOMMatrixReadOnly(t)
        dx += m.m41
        dy += m.m42
      }
    }
    return { dx, dy }
  }
  const box = (el) => {
    const r = el.getBoundingClientRect()
    const { dx, dy } = shift(el)
    const x = r.left - R.left - dx
    const y = r.top - R.top - dy
    return { el, x, y, w: r.width, h: r.height, r: x + r.width, b: y + r.height }
  }
  // реальные границы текста (а не блока): от верха первой строки до низа последней
  const text = (el) => {
    const rg = document.createRange()
    rg.selectNodeContents(el)
    const r = rg.getBoundingClientRect()
    const { dx, dy } = shift(el)
    return { x: r.left - R.left - dx, y: r.top - R.top - dy, r: r.right - R.left - dx, b: r.bottom - R.top - dy }
  }
  const px = (v) => Math.round(v) + 0.5
  const vline = (x, y1, y2) => [[x, Math.round(y1)], [x, Math.round(y2)]]

  const A = q(props.anchor)
  if (!A) return
  const lo = box(A).x + (parseFloat(getComputedStyle(A).paddingLeft) || 0) // левый край контента
  const X0 = px(lo - 14) // поле слева от контента — там линия не заденет ни одного текста
  const narrow = R.width < 760
  // отрезок в промежутке левее текста; если промежутка нет (телефон, перенос) — по левому полю
  const beside = (el, gap, minLeft = lo + 12) => {
    if (narrow || !el) return X0
    const x = text(el).x - gap
    return x >= minLeft ? px(x) : X0
  }
  const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80

  const res = props.build({ root, page, R, q, box, text, px, vline, beside, lo, X0, narrow, headerH }) || {}
  const list = res.lines || []
  const zs = res.zones || []
  triggers = res.triggers || []
  heroBottom.value = res.heroBottom || 0

  routes = list.map((r) => {
    const g = geom(r.pts)
    return { ...r, base: r.pts, dy: 0, ...g, introLen: Math.min(r.introLen || 0, g.total), on: null }
  })
  for (const t of [...routes.map((r) => r.target).filter(Boolean), ...triggers]) {
    t.el.classList.add('ln-wait') // линия сетки ждёт касания
    if (t.ox) t.el.style.setProperty('--ox', t.ox)
    t.on = null
  }
  zones.value = zs
  lines.value = routes.map((r) => ({ d: toD(r.pts), total: r.total, drawn: 0, hero: !!r.hero }))
  w.value = Math.ceil(R.width)
  h.value = Math.ceil(Math.max(0, ...list.flatMap((r) => r.pts.map((p) => p[1] + (r.follow?.max || 0))), ...zs.map((z) => z.y + z.h)) + 4)
  update()
}

// длины участков отрезка (линия идёт только по вертикали и горизонтали)
function geom(pts) {
  const segs = []
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1]
    const [bx, by] = pts[i]
    segs.push({ len: Math.abs(bx - ax) + Math.abs(by - ay), flat: ay === by, y: Math.min(ay, by) })
  }
  return { pts, segs, total: segs.reduce((s, g) => s + g.len, 0) }
}
const toD = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ')

// часть отрезка едет вместе с блоком, который двигается при прокрутке (follow.dy() — его сдвиг)
function follow(r, i) {
  const dy = r.follow.dy()
  if (Math.abs(dy - r.dy) < 0.1) return
  r.dy = dy
  Object.assign(r, geom(r.base.map((p, k) => (k >= r.follow.from ? [p[0], p[1] + dy] : p))))
  if (!lines.value[i]) return
  lines.value[i].d = toD(r.pts)
  lines.value[i].total = r.total
}

const toggle = (t, on) => {
  if (on === t.on) return
  t.on = on
  t.el.classList.toggle('is-drawn', on)
}

// Сколько отрезка нарисовано, когда кончик на высоте tip. Вертикальные участки идут вровень с кончиком,
// горизонтальные дорисовываются за FLAT пикселей прокрутки (всё, что ниже, ждёт их)
const FLAT = 140
function drawnLen(r, tip) {
  let lag = 0
  let len = 0
  for (const g of r.segs) {
    const d = g.flat ? g.len * Math.min(1, Math.max(0, (tip - lag - g.y) / FLAT)) : Math.min(g.len, Math.max(0, tip - lag - g.y))
    len += d
    if (d < g.len) break
    if (g.flat) lag += FLAT
  }
  return len
}

function update() {
  const root = svg.value?.parentElement
  if (!root) return
  const tip = window.innerHeight * TIP - root.getBoundingClientRect().top
  routes.forEach((r, i) => {
    if (r.follow) follow(r, i)
    let len = still ? r.total : drawnLen(r, tip)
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
let late
onMounted(() => {
  measure()
  if (props.intro) playIntro()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', remeasure)
  ro = new ResizeObserver(remeasure)
  ro.observe(svg.value.parentElement)
  document.fonts?.ready.then(remeasure)
  // после перехода между страницами вёрстка встаёт на место не сразу
  late = setTimeout(remeasure, 1200)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', remeasure)
  ro?.disconnect()
  clearTimeout(late)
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
