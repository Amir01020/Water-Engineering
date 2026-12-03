// v-draw — "чертёжная" анимация: все линии SVG прорисовываются как пером плоттера,
// когда элемент попадает во вьюпорт.
// Использование: <svg v-draw="{ delay: 200, duration: 1600, stagger: 60 }">…</svg>
// Элементы с атрибутом data-fill проявляются заливкой после прорисовки.
// Элементы с data-nodraw не анимируются.

const SHAPES = 'path, line, polyline, polygon, circle, ellipse, rect'
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function prepare(el) {
  const shapes = [...el.querySelectorAll(SHAPES)].filter((s) => !s.closest('[data-nodraw]'))
  shapes.forEach((s) => {
    let len = 0
    try { len = s.getTotalLength() } catch { len = 0 }
    if (!len) len = 1000
    // при vector-effect: non-scaling-stroke пунктир считается в экранных пикселях
    if (getComputedStyle(s).vectorEffect === 'non-scaling-stroke') {
      const m = s.getScreenCTM?.()
      if (m) len *= Math.max(Math.abs(m.a), Math.abs(m.d), 1)
    }
    len = Math.ceil(len) + 2
    s.style.strokeDasharray = `${len} ${len}`
    s.style.strokeDashoffset = `${len}`
    s.dataset.len = len
  })
  el.querySelectorAll('[data-fill], text').forEach((f) => { f.style.opacity = '0' })
  return shapes
}

function play(el, opts) {
  const { delay = 0, duration = 1400, stagger = 40 } = opts
  const shapes = el.__drawShapes || []
  shapes.forEach((s, i) => {
    const d = delay + i * stagger
    const ownDur = Number(s.dataset.dur) || duration
    s.style.transition = `stroke-dashoffset ${ownDur}ms cubic-bezier(.65,.05,.36,1) ${d}ms`
    s.style.strokeDashoffset = '0'
  })
  const total = delay + shapes.length * stagger + duration * 0.6
  el.querySelectorAll('[data-fill], text').forEach((f, i) => {
    f.style.transition = `opacity 600ms ease ${Math.min(total, delay + 400 + i * 30)}ms`
    f.style.opacity = ''
  })
}

export const draw = {
  mounted(el, binding) {
    if (reduce()) return
    const opts = binding.value || {}
    el.__drawShapes = prepare(el)
    if (opts.manual) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            play(el, opts)
            io.disconnect()
          }
        })
      },
      { threshold: opts.threshold ?? 0.2 },
    )
    io.observe(el)
    el.__drawIO = io
  },
  unmounted(el) {
    el.__drawIO?.disconnect()
  },
}

export function playDraw(el, opts = {}) {
  if (reduce()) return
  play(el, opts)
}

// Перерисовать заново (например, при наведении на карточку)
export function replayDraw(el, opts = {}) {
  if (reduce() || !el.__drawShapes) return
  el.__drawIO?.disconnect()
  el.__drawShapes.forEach((s) => {
    s.style.transition = 'none'
    s.style.strokeDashoffset = s.dataset.len
  })
  el.querySelectorAll('[data-fill], text').forEach((f) => { f.style.transition = 'none'; f.style.opacity = '0' })
  void el.getBoundingClientRect() // фиксируем сброс перед новой анимацией
  play(el, opts)
}
