<template>
  <!-- Чертёж прорисовывается линиями, затем «оживает» в видео с объекта -->
  <div class="hs" :class="{ 'is-video': showVideo }">
    <canvas ref="canvas" class="hs__canvas" aria-hidden="true" />
    <video
      ref="video"
      class="hs__video"
      src="/video/hero.mp4"
      poster="/images/hero/poster.jpg"
      muted
      playsinline
      preload="auto"
      @ended="backToDrawing"
      aria-label="Видео: водозаборные сооружения"
    />
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({
  start: { type: Boolean, default: true }, // можно задержать до окончания прелоадера
  duration: { type: Number, default: 2600 },
})

const canvas = ref(null)
const video = ref(null)
const showVideo = ref(false)
const emit = defineEmits(['state', 'drawn'])
watch(showVideo, (v) => emit('state', v ? 'video' : 'drawing'))
const INK = [28, 42, 52] // #1C2A34

let ctx, img, idx, times, inks, raf, timer, w, h, drawn = false

async function prepare() {
  const im = new Image()
  im.src = '/images/hero/sketch-ink.png'
  await im.decode()
  w = im.naturalWidth
  h = im.naturalHeight
  const c = canvas.value
  c.width = w
  c.height = h
  ctx = c.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(im, 0, 0)
  const src = ctx.getImageData(0, 0, w, h).data
  ctx.clearRect(0, 0, w, h)
  img = ctx.createImageData(w, h)

  // для каждого пикселя линии считаем «момент», когда перо до него дойдёт:
  // от водовода к краям листа, сильные линии раньше тонких, с лёгким шумом
  const fx = w * 0.42, fy = h * 0.58
  const maxD = Math.hypot(w, h) * 0.62
  const list = []
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      const v = src[i * 4]
      if (v < 18) continue
      const d = Math.min(1, Math.hypot((x - fx) * 0.8, (y - fy) * 1.4) / maxD)
      const n = (Math.sin(x * 0.021 + y * 0.013) + Math.sin(y * 0.031 - x * 0.007)) * 0.25 + 0.5
      const t = d * 0.86 + n * 0.08 + (1 - v / 255) * 0.12
      list.push(i, t, v)
    }
  }
  const n = list.length / 3
  idx = new Uint32Array(n)
  times = new Float32Array(n)
  inks = new Uint8Array(n)
  for (let k = 0; k < n; k++) {
    idx[k] = list[k * 3]
    times[k] = list[k * 3 + 1]
    inks[k] = list[k * 3 + 2]
  }
  const d = img.data
  for (let k = 0; k < n; k++) {
    const p = idx[k] * 4
    d[p] = INK[0]; d[p + 1] = INK[1]; d[p + 2] = INK[2]
  }
}

function render(t) {
  const d = img.data
  for (let k = 0; k < idx.length; k++) {
    let a = (t - times[k]) * 9
    a = a < 0 ? 0 : a > 1 ? 1 : a
    d[idx[k] * 4 + 3] = a * inks[k]
  }
  ctx.putImageData(img, 0, 0)
}

function animate() {
  cancelAnimationFrame(raf)
  clearTimeout(timer)
  drawn = false
  const t0 = performance.now()
  const step = (now) => {
    const p = Math.min(1, (now - t0) / props.duration)
    const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
    render(eased * 1.12 - 0.02)
    if (p < 1) raf = requestAnimationFrame(step)
    else {
      drawn = true
      emit('drawn') // сначала чертёж, потом текст, потом видео
      timer = setTimeout(playVideo, 2800)
    }
  }
  raf = requestAnimationFrame(step)
}

function playVideo() {
  const v = video.value
  if (!v) return
  v.currentTime = 0
  v.play().catch(() => {})
  showVideo.value = true
  // когда видео полностью закрыло чертёж — очищаем лист под следующий цикл
  timer = setTimeout(() => render(-1), 2000)
}

// после ролика — снова чертёж, и цикл повторяется
function backToDrawing() {
  showVideo.value = false
  timer = setTimeout(animate, 900)
}

let io
onMounted(async () => {
  await prepare()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    render(2)
    drawn = true
    emit('drawn')
    return
  }
  const go = () => {
    io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); animate() }
    }, { threshold: 0.3 })
    io.observe(canvas.value)
  }
  if (props.start) go()
  else {
    const stop = setInterval(() => { if (props.start) { clearInterval(stop); go() } }, 100)
  }
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  clearTimeout(timer)
  io?.disconnect()
})
</script>

<style scoped>
.hs { position: absolute; inset: 0; overflow: hidden; background: var(--white); }
.hs__canvas, .hs__video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hs__canvas { object-position: 50% 60%; }
.hs__video { clip-path: inset(0 100% 0 0); transition: clip-path 1.8s var(--ease); }
.is-video .hs__video { clip-path: inset(0 0 0 0); }
</style>
