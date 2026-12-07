<template>
  <!-- Страница «Услуги» по макету «Услуги.pdf»: фото на весь экран с подписью, затем сетка из девяти карточек -->
  <div class="svp">
    <section class="svp-hero">
      <img class="svp-hero__img" src="/images/services/hero.jpg" alt="" />
      <div class="container svp-hero__in">
        <h1 class="svp-hero__title">
          <span class="split-line"><span>{{ $t('nav.services') }}</span></span>
        </h1>
        <i class="svp-hero__dash" aria-hidden="true" />
        <ul class="svp-hero__tags">
          <li v-for="(t, i) in tags" :key="t" :style="{ animationDelay: `${600 + i * 90}ms` }">{{ t }}</li>
        </ul>
      </div>

      <div class="svp-band dark">
        <div class="container svp-band__in">
          <p class="svp-band__text">Девять услуг, одна команда:<br />от изысканий до запуска объекта.</p>
          <button type="button" class="svp-band__btn" @click="toGrid">
            Смотреть услуги
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" /></svg>
          </button>
        </div>
      </div>
    </section>

    <section ref="grid" class="svp-list">
      <div class="container">
        <div class="sgrid">
          <router-link
            v-for="(s, i) in services"
            :key="s.slug"
            :to="`/services/${s.slug}`"
            class="scard"
            v-reveal
            :style="{ transitionDelay: `${(i % 3) * 80}ms` }"
            data-cursor
          >
            <div class="scard__top">
              <span class="scard__no">{{ s.no }}</span>
              <svg class="scard__arr" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 15L15 3M6 3h9v9" /></svg>
            </div>
            <div class="scard__draw">
              <ServiceDrawing :type="s.drawing" :delay="(i % 3) * 120" />
            </div>
            <h2 class="scard__title">{{ s.title }}</h2>
            <p class="scard__text">{{ s.short }}</p>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ServiceDrawing from '@/components/ServiceDrawing.vue'
import { services } from '@/data/services'
import { getLenis } from '@/composables/ui'

const tags = ['Изыскания', 'Проектирование', 'Надзор', 'Запуск']

const grid = ref(null)
function toGrid() {
  const el = grid.value
  if (!el) return
  const lenis = getLenis()
  lenis ? lenis.scrollTo(el, { duration: 1.2 }) : el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
/* ---------- Первый экран ---------- */
.svp-hero { position: relative; display: flex; flex-direction: column; min-height: 100svh; overflow: hidden; background: #5d6a80; color: var(--white); }
.svp-hero__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 60%; animation: heroIn 1.8s var(--ease-out) both; }
@keyframes heroIn { from { transform: scale(1.06); } }
/* холодная дымка поверх фото, как в макете */
.svp-hero::before { content: ''; position: absolute; inset: 0; z-index: 1; background: rgba(110, 126, 156, 0.22); pointer-events: none; }
.svp-hero__in { position: relative; z-index: 2; flex: 1; width: 100%; padding-top: calc(var(--header-h) + clamp(48px, 5.5vw, 105px)); }
.svp-hero__title { font-size: clamp(52px, 5.6vw, 108px); font-weight: 500; letter-spacing: -0.04em; line-height: 1; }
.svp-hero__title .split-line > span { animation: titleUp 1.1s var(--ease-out) 0.3s both; transform: none; }
@keyframes titleUp { from { transform: translateY(105%); } }
.svp-hero__dash { display: block; width: clamp(36px, 2.5vw, 48px); height: 1px; margin-top: clamp(18px, 1.6vw, 30px); background: rgba(255, 255, 255, 0.6); }
.svp-hero__tags { display: flex; flex-wrap: wrap; gap: 8px clamp(16px, 1.3vw, 26px); margin: clamp(14px, 1.1vw, 22px) 0 0; padding: 0; list-style: none; }
.svp-hero__tags li { font-size: clamp(12px, 0.75vw, 14px); font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255, 255, 255, 0.85); animation: tagIn 0.9s var(--ease-out) both; }
@keyframes tagIn { from { opacity: 0; transform: translateY(8px); } }

.svp-band { position: relative; z-index: 2; background: rgba(19, 33, 61, 0.88); backdrop-filter: blur(2px); }
.svp-band__in { display: flex; align-items: center; justify-content: space-between; gap: 32px; min-height: clamp(160px, 11.4vw, 219px); }
.svp-band__text { margin: 0; font-size: clamp(22px, 1.75vw, 34px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.25; color: var(--white); }
.svp-band__btn { flex: none; display: inline-flex; align-items: center; gap: clamp(20px, 1.8vw, 34px); height: clamp(40px, 2.4vw, 46px); padding: 0 clamp(14px, 1vw, 18px); background: var(--white); color: var(--deep); font-size: clamp(11px, 0.7vw, 13px); font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; transition: background 0.3s, color 0.3s; }
.svp-band__btn svg { width: 13px; fill: none; stroke: currentColor; stroke-width: 1.5; transition: transform 0.4s var(--ease); }
.svp-band__btn:hover { background: var(--blue); color: var(--white); }
.svp-band__btn:hover svg { transform: translateY(3px); }

/* ---------- Сетка услуг ---------- */
.svp-list { padding: clamp(80px, 9.4vw, 180px) 0 clamp(80px, 7vw, 135px); background: #f4f4f4; }
.sgrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.4vw, 26px); }
.scard { position: relative; display: flex; flex-direction: column; min-height: clamp(400px, 26vw, 500px); padding: clamp(24px, 2vw, 38px) clamp(22px, 2vw, 40px); background: var(--white); color: var(--deep-2); transition: box-shadow 0.4s, transform 0.5s var(--ease); }
.scard::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--blue); transform: scaleX(0); transform-origin: left; transition: transform 0.6s var(--ease); }
.scard:hover { box-shadow: 0 18px 40px rgba(19, 33, 61, 0.08); }
.scard:hover::after { transform: scaleX(1); }
.scard__top { display: flex; justify-content: space-between; align-items: center; }
.scard__no { font-size: clamp(13px, 0.8vw, 15px); font-weight: 500; }
.scard__arr { width: clamp(14px, 0.9vw, 17px); fill: none; stroke: currentColor; stroke-width: 1.4; transition: transform 0.5s var(--ease); }
.scard:hover .scard__arr { transform: rotate(45deg); }
.scard__draw { width: clamp(84px, 5.6vw, 108px); margin-top: clamp(24px, 2vw, 38px); color: var(--deep-2); }
.scard__title { margin-top: auto; padding-top: clamp(32px, 3vw, 56px); font-size: clamp(18px, 1.25vw, 24px); font-weight: 500; letter-spacing: -0.01em; line-height: 1.3; }
.scard__text { margin-top: clamp(10px, 0.8vw, 16px); font-family: var(--font-text); font-size: 16px; line-height: 1.55; color: #55606e; }

@media (max-width: 1080px) { .sgrid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) {
  .sgrid { grid-template-columns: 1fr; }
  .scard { min-height: 0; }
  .svp-band__in { flex-direction: column; align-items: flex-start; justify-content: center; padding: 28px 0; }
}
@media (prefers-reduced-motion: reduce) {
  .svp-hero__img, .svp-hero__title .split-line > span, .svp-hero__tags li { animation: none; }
}
</style>
