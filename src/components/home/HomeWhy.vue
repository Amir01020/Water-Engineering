<template>
  <!-- Почему выбирают нас: пять карточек в ряд из шести мест. Под каждой карточкой спрятано её фото.
       У активной карточки фото выезжает из-под неё вправо, а карточки справа отъезжают на место дальше.
       Пока не наводили — активна последняя (фото в конце ряда); после наведения активной остаётся та,
       на которой курсор был последним. По краю открытого фото идёт синий отрезок путеводной линии
       (по макету «Главная.svg»): он прорисовывается сверху вниз по мере прокрутки и переезжает вместе с фото,
       а линии сетки расходятся из точки, где он начался. -->
  <section class="hw section">
    <div class="container">
      <div class="hw-head">
        <h2 class="hw-title" v-reveal>{{ $t('h.why.title') }} <span>{{ $t('h.why.accent') }}</span></h2>
        <p class="hw-lead" v-reveal>{{ $t('h.why.text') }}</p>
      </div>

      <div
        ref="grid"
        class="hw-grid ln-wait"
        :class="{ 'is-drawn': p > 0 }"
        :style="{ '--n': advantages.length + 1, '--ox': `${((active + 1) / (advantages.length + 1)) * 100}%` }"
      >
        <span class="hw-guide" :style="{ '--edge': active + 1, '--p': p }" aria-hidden="true" />
        <div
          v-for="(a, i) in advantages"
          :key="`photo-${i}`"
          class="hw-photo"
          :class="{ 'is-on': active === i }"
          :style="{ '--slot': slot(i) + (active === i ? 1 : 0) }"
          aria-hidden="true"
        >
          <img v-reveal="'fade'" :src="a.photo" alt="" loading="lazy" />
        </div>
        <div
          v-for="(a, i) in advantages"
          :key="a.title"
          class="hw-cell"
          :class="{ 'is-on': active === i, 'at-start': slot(i) === 0 }"
          :style="{ '--slot': slot(i) }"
          @mouseenter="active = i"
        >
          <span class="hw-no">{{ String(i + 1).padStart(2, '0') }}</span>
          <div class="hw-body">
            <span class="hw-line" />
            <h3 class="hw-h">{{ a.title }}</h3>
            <p class="hw-p">{{ a.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { advantages } from '@/data/site'

// пока не наводили — активна последняя карточка; дальше — та, где курсор был последним
const active = ref(advantages.length - 1)
// место карточки в ряду: активная остаётся на месте, всё правее неё сдвинуто на одно место —
// туда выезжает фото активной карточки
const slot = (i) => (i <= active.value ? i : i + 1)

// отрезок путеводной линии: кончик на 75% высоты экрана, как у остальных отрезков на главной
const grid = ref(null)
const p = ref(0)
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const update = () => {
  const el = grid.value
  if (!el) return
  const r = el.getBoundingClientRect()
  p.value = still ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.75 - r.top) / r.height))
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
.hw-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 40px; flex-wrap: wrap; margin-bottom: clamp(40px, 5vw, 72px); }
.hw-title { font-size: clamp(40px, 5vw, 80px); font-weight: 400; letter-spacing: -0.04em; line-height: 1; }
.hw-title span { color: var(--cyan); }
.hw-lead { max-width: 34ch; color: var(--ink-2); font-size: 16px; line-height: 1.6; }

/* ряд из --n мест; карточки и фото стоят каждый на своём месте (--slot) и переезжают трансформом */
.hw-grid { position: relative; overflow: hidden; height: clamp(420px, 34vw, 560px); }
/* верхняя и нижняя линии сетки: расходятся из точки касания путеводной линии (--ox), нижняя — следом */
.hw-grid::before, .hw-grid::after { content: ''; position: absolute; left: 0; right: 0; height: 1px; background: var(--line); z-index: 4;
  transform-origin: var(--ox, 50%) 50%; transition: transform 1.1s var(--ease); }
.hw-grid::before { top: 0; }
.hw-grid::after { bottom: 0; }
.hw-grid.ln-wait::before, .hw-grid.ln-wait::after { transform: scaleX(0); }
.hw-grid.ln-wait.is-drawn::before { transform: scaleX(1); }
.hw-grid.ln-wait.is-drawn::after { transform: scaleX(1); transition-delay: 0.5s; }
.hw-cell, .hw-photo {
  position: absolute; top: 0; bottom: 0; left: 0; width: calc(100% / var(--n));
  transform: translateX(calc(var(--slot) * 100%));
  transition: transform 0.9s var(--ease);
}
/* синий отрезок по левому краю открытого фото: растёт сверху вниз с прокруткой, переезжает вместе с фото */
.hw-guide { position: absolute; top: 0; bottom: 0; left: calc(var(--edge) * 100% / var(--n)); z-index: 5; width: 2px; margin-left: -1px;
  background: var(--blue); pointer-events: none; transform: scaleY(var(--p)); transform-origin: 50% 0; transition: left 0.9s var(--ease); }
/* фото лежит под своей карточкой; у активной выезжает из-под неё на место вправо */
.hw-photo { z-index: 1; overflow: hidden; }
.hw-photo img { width: 100%; height: 100%; object-fit: cover; }
.hw-cell {
  z-index: 2; background: var(--white);
  display: flex; flex-direction: column; justify-content: space-between;
  padding: 36px 22px 32px; cursor: default;
  transition: transform 0.9s var(--ease), padding 0.9s var(--ease);
}
.hw-cell.at-start { padding-left: 4px; }
/* разделитель слева от карточки — опускается после верхней линии, как «падающие» линии на behaveglobal */
.hw-cell::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 1px; background: var(--line);
  transform-origin: 50% 0; transition: transform 0.6s var(--ease), opacity 0.5s; }
.hw-cell.at-start::before { opacity: 0; }
.hw-grid.ln-wait .hw-cell::before { transform: scaleY(0); }
.hw-grid.ln-wait.is-drawn .hw-cell::before { transform: scaleY(1); transition-delay: 0.45s, 0s; }
.hw-no { font-size: clamp(44px, 4.2vw, 72px); font-weight: 400; letter-spacing: -0.04em; line-height: 1; color: #c3cad0; transition: color 0.5s; }
.hw-line { display: block; width: 24px; height: 1px; background: var(--line-strong); margin-bottom: 18px; transition: width 0.5s var(--ease), background 0.5s; }
.hw-h { font-size: 18px; font-weight: 500; line-height: 1.3; letter-spacing: -0.01em; margin-bottom: 12px; }
.hw-p { font-size: 14px; line-height: 1.55; color: var(--ink-2); }
.hw-cell.is-on .hw-no { color: var(--cyan); }
.hw-cell.is-on .hw-line { width: 36px; height: 2px; background: var(--cyan); }

/* планшет и телефон: без переездов — фото сверху, карточки сеткой */
@media (max-width: 1000px) {
  .hw-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); height: auto; overflow: visible; }
  .hw-cell, .hw-photo { position: relative; width: auto; transform: none; transition: none; }
  .hw-cell { min-height: 240px; border-top: 1px solid var(--line); padding-left: 22px; border-left: 1px solid var(--line); }
  .hw-cell::before, .hw-guide { display: none; }
  .hw-cell:nth-child(2n + 1 of .hw-cell) { border-left: 0; padding-left: 4px; }
  /* все фото в одной ячейке сверху, видно фото активной карточки */
  .hw-photo { grid-column: 1 / -1; grid-row: 1; aspect-ratio: 16 / 9; opacity: 0; transition: opacity 0.6s; }
  .hw-photo.is-on { opacity: 1; }
}
@media (max-width: 560px) {
  .hw-grid { grid-template-columns: 1fr; }
  .hw-cell, .hw-cell:nth-child(2n + 1 of .hw-cell) { border-left: 0; padding-left: 4px; min-height: 0; gap: 28px; }
}
</style>
