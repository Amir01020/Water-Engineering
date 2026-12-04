<template>
  <!-- Команда: как «вход в фото» на evolution-fitness — кадр раскрывается из небольшого окна на весь экран
       сразу, как секция показалась, и наезжает на предыдущую секцию; затем короткая пауза и текст -->
  <section ref="root" class="ht" :class="{ 'is-static': still }">
    <div class="ht-pin">
      <div ref="stage" class="ht-stage">
        <div class="ht-frame" :style="frame">
          <img src="/images/team/team-office.jpg" alt="Команда Water Engineering-Pro" />
          <div class="ht-shade" :style="{ opacity: shade }" aria-hidden="true" />
        </div>
      </div>
    </div>
    <div class="container ht-foot">
      <div>
        <p class="ht-lead" v-reveal>{{ $t('h.team.lead') }}</p>
        <router-link to="/about#team" class="ht-btn">
          {{ $t('h.team.btn') }}
          <svg viewBox="0 0 18 18"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.4" /></svg>
        </router-link>
      </div>
      <p class="ht-text" v-reveal>{{ $t('h.team.text') }}</p>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const root = ref(null)
const stage = ref(null)
const frame = ref({})
const shade = ref(0)
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const RATIO = 1490 / 800 // пропорции кадра в начале
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

const update = () => {
  const el = root.value
  const st = stage.value
  if (!el || !st) return
  const vh = window.innerHeight
  const W = st.clientWidth
  const H = st.clientHeight
  const top = el.getBoundingClientRect().top

  // раскрытие начинается сразу, как секция показалась снизу, и заканчивается,
  // когда она почти дошла до верха экрана; дальше — короткая пауза на закреплённом кадре
  const z = still ? 1 : easeInOut(clamp((vh - top) / (vh * 0.85), 0, 1))

  const mobile = W < 760
  const w0 = mobile ? W - 32 : Math.min(W * 0.5, 900)
  const h0 = w0 / RATIO
  // на телефоне кадр раскрывается на всю ширину, но не вытягивается в узкую вертикаль
  const h1 = mobile ? Math.min(H, W * 1.15) : H
  const w = w0 + (W - w0) * z
  const h = h0 + (h1 - h0) * z
  // по вертикали кадр поднимается вместе с секцией к центру экрана и, раскрываясь,
  // выходит за её верх — наезжает на предыдущую секцию
  const start = top + h0 / 2
  const cy = start + (H / 2 - start) * z
  const stageTop = Math.max(top, 0) // сцена прилипает к верху экрана
  frame.value = {
    width: `${w.toFixed(1)}px`,
    height: `${h.toFixed(1)}px`,
    left: `${((W - w) / 2).toFixed(1)}px`,
    top: `${(cy - h / 2 - stageTop).toFixed(1)}px`,
  }
  shade.value = clamp((z - 0.6) / 0.4, 0, 1)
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
/* выше предыдущей секции: раскрывающийся кадр ложится поверх неё */
.ht { position: relative; z-index: 2; }
/* высокая обёртка: пока её прокручиваем, сцена стоит на месте */
.ht-pin { height: 170svh; }
.ht-stage { position: sticky; top: 0; height: 100svh; }
.ht-frame { position: absolute; overflow: hidden; background: var(--surface); will-change: width, height, left, top; }
.ht-frame img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 70%; } /* в кадре все — от голов до ботинок */
/* лёгкое затемнение у краёв, когда фото на весь экран — под шапку */
.ht-shade { position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(180deg, rgba(28,42,52,.35) 0%, rgba(28,42,52,0) 22%, rgba(28,42,52,0) 78%, rgba(28,42,52,.25) 100%); }
.is-static .ht-pin { height: 100svh; }

.ht-foot { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; flex-wrap: wrap; padding-top: clamp(40px, 5vw, 72px); padding-bottom: clamp(56px, 7vw, 104px); }
.ht-lead { font-size: clamp(20px, 1.8vw, 28px); line-height: 1.35; letter-spacing: -0.015em; max-width: 34ch; margin-bottom: 32px; }
.ht-btn { display: inline-flex; align-items: center; gap: 28px; height: 48px; padding: 0 20px; border: 1px solid var(--line-strong); font-size: 14px; font-weight: 500; transition: background 0.3s, color 0.3s; }
.ht-btn svg { width: 14px; }
.ht-btn:hover { background: var(--navy); color: var(--white); }
.ht-text { max-width: 36ch; font-size: 15px; line-height: 1.6; color: var(--ink-2); }
</style>
