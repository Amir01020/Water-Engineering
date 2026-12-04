<template>
  <!-- Чертёж виден сразу, затем «оживает» в видео с объекта. Один раз за визит. -->
  <div class="hs" :class="{ 'is-video': showVideo }" :style="{ '--reveal': `${reveal}ms` }">
    <canvas v-if="!seen" ref="canvas" class="hs__canvas" aria-hidden="true" />
    <video
      ref="video"
      class="hs__video"
      src="/video/hero.mp4"
      poster="/images/hero/poster.jpg"
      muted
      loop
      playsinline
      preload="auto"
      aria-label="Видео: водозаборные сооружения"
    />
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { ui } from '@/composables/ui'

const props = defineProps({
  start: { type: Boolean, default: true }, // отсчёт идёт, когда первый экран стал виден
  delay: { type: Number, default: 1500 }, // через сколько мс видео начинает проявляться
  reveal: { type: Number, default: 1000 }, // длительность проявления видео, мс
})
const emit = defineEmits(['state', 'revealed'])

// видео уже показывали в этом визите — чертёж больше не показываем
const seen = ui.heroSeen
const canvas = ref(null)
const video = ref(null)
const showVideo = ref(seen)
watch(showVideo, (v) => emit('state', v ? 'video' : 'drawing'))
const INK = [28, 42, 52] // #1C2A34

const timers = []
const wait = (ms) => new Promise((r) => timers.push(setTimeout(r, ms)))

// чертёж рисуем сразу целиком: белые линии маски → линии цвета туши
async function drawSketch() {
  const im = new Image()
  im.src = '/images/hero/sketch-ink.png'
  await im.decode()
  const c = canvas.value
  if (!c) return
  c.width = im.naturalWidth
  c.height = im.naturalHeight
  const ctx = c.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(im, 0, 0)
  const img = ctx.getImageData(0, 0, c.width, c.height)
  const d = img.data
  for (let p = 0; p < d.length; p += 4) {
    const v = d[p]
    d[p] = INK[0]; d[p + 1] = INK[1]; d[p + 2] = INK[2]
    d[p + 3] = v < 18 ? 0 : v
  }
  ctx.putImageData(img, 0, 0)
}

// запускаем видео заранее (оно ещё скрыто), чтобы при проявлении оно уже шло
function playVideo() {
  const v = video.value
  if (!v) return Promise.resolve()
  return Promise.resolve(v.play()).catch(() => {})
}

let started = false
async function run() {
  if (started) return
  started = true
  const playing = playVideo()
  await wait(props.delay)
  // если видео ещё не успело загрузиться — даём ему немного времени, но не ждём бесконечно
  await Promise.race([playing, wait(2500)])
  showVideo.value = true
  ui.heroSeen = true
  await wait(props.reveal)
  emit('revealed') // текст — после того, как видео проявилось
}

let ready = false
watch(() => props.start, (v) => { if (v && ready) run() })

onMounted(async () => {
  if (seen) {
    playVideo()
    emit('revealed')
    return
  }
  await drawSketch()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    emit('revealed')
    return
  }
  ready = true
  if (props.start) run()
})
onBeforeUnmount(() => timers.forEach(clearTimeout))
</script>

<style scoped>
.hs { position: absolute; inset: 0; overflow: hidden; background: var(--white); }
.hs__canvas, .hs__video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hs__canvas { object-position: 50% 60%; }
.hs__video { clip-path: inset(0 100% 0 0); transition: clip-path var(--reveal) var(--ease); }
.is-video .hs__video { clip-path: inset(0 0 0 0); }
</style>
