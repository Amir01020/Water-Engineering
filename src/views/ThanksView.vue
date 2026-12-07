<template>
  <!-- «Спасибо за заявку» по макету: рисунок водозабора на фоне, по центру благодарность и кнопка на главную -->
  <section class="ty">
    <img class="ty__bg" src="/images/thanks/sketch.jpg" alt="" aria-hidden="true" />
    <div class="ty__frame" aria-hidden="true"><i /><i /><i /><i /></div>

    <div class="container ty__in">
      <h1 class="ty__title">
        <span class="split-line"><span>Спасибо{{ name ? `, ${name}` : '' }}!</span></span>
      </h1>
      <p class="ty__text">
        <template v-if="isCareer">Мы изучим ваше резюме и свяжемся с вами,<br />если опыт подходит под открытые позиции.</template>
        <template v-else>Мы получили вашу заявку и свяжемся с вами<br />в течение рабочего дня.</template>
      </p>
      <router-link to="/" class="ty__btn">
        На главную
        <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 9h15M10 3l6 6-6 6" /></svg>
      </router-link>
    </div>

    <div class="ty__bar">
      <div class="container ty__bar-in">
        <span>Срочный вопрос: <a :href="site.phoneHref">{{ site.phone }}</a></span>
        <span>© {{ year }} Water Engineering-Pro</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '@/data/site'

const route = useRoute()
const name = computed(() => String(route.query.name || '').slice(0, 40))
const isCareer = computed(() => route.query.type === 'career')
const year = new Date().getFullYear()
</script>

<style scoped>
.ty { --bar: clamp(80px, 6.4vw, 124px); position: relative; display: flex; flex-direction: column; min-height: 100svh; overflow: hidden; background: #f7fafd; color: var(--deep-2); }
.ty__bg { position: absolute; left: 0; right: 0; top: var(--header-h); bottom: var(--bar); width: 100%; height: calc(100% - var(--header-h) - var(--bar)); object-fit: cover; object-position: 50% 60%; opacity: 0.55; animation: bgIn 1.8s var(--ease-out) both; }
@keyframes bgIn { from { opacity: 0; transform: scale(1.04); } }
/* белая дымка к центру, чтобы текст читался поверх рисунка */
.ty::before { content: ''; position: absolute; inset: 0; z-index: 1; background: radial-gradient(ellipse 42% 38% at 50% 52%, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0) 100%), linear-gradient(180deg, #fff 0, rgba(255, 255, 255, 0) calc(var(--header-h) + 60px)); pointer-events: none; }

/* крестики по углам рабочего поля */
.ty__frame { position: absolute; z-index: 2; left: var(--gutter); right: var(--gutter); top: calc(var(--header-h) + clamp(24px, 3vw, 56px)); bottom: var(--bar); pointer-events: none; }
.ty__frame i { position: absolute; width: 11px; height: 11px; margin: -5px; }
.ty__frame i::before, .ty__frame i::after { content: ''; position: absolute; background: var(--deep-2); }
.ty__frame i::before { left: 5px; top: 0; width: 1px; height: 11px; }
.ty__frame i::after { left: 0; top: 5px; width: 11px; height: 1px; }
.ty__frame i:nth-child(1) { left: 0; top: 0; }
.ty__frame i:nth-child(2) { right: 0; top: 0; }
.ty__frame i:nth-child(3) { left: 0; bottom: 0; }
.ty__frame i:nth-child(4) { right: 0; bottom: 0; }

.ty__in { position: relative; z-index: 2; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding-top: calc(var(--header-h) + 40px); padding-bottom: 40px; text-align: center; }
.ty__title { font-size: clamp(56px, 7vw, 136px); font-weight: 500; letter-spacing: -0.04em; line-height: 1.05; color: var(--deep-2); }
.ty__title .split-line > span { animation: up 1.1s var(--ease-out) 0.2s both; transform: none; }
@keyframes up { from { transform: translateY(105%); } }
.ty__text { margin: clamp(20px, 2vw, 38px) 0 0; font-size: clamp(16px, 1.3vw, 25px); line-height: 1.55; color: #6b788c; animation: fade 0.9s var(--ease-out) 0.6s both; }
.ty__btn { display: inline-flex; align-items: center; gap: clamp(24px, 2.2vw, 42px); height: clamp(50px, 3.4vw, 64px); margin-top: clamp(28px, 2.6vw, 50px); padding: 0 clamp(20px, 1.6vw, 30px); background: var(--deep-2); color: var(--white); font-size: 16px; font-weight: 500; transition: background 0.3s; animation: fade 0.9s var(--ease-out) 0.8s both; }
.ty__btn svg { width: 18px; fill: none; stroke: currentColor; stroke-width: 1.6; transition: transform 0.4s var(--ease); }
.ty__btn:hover { background: var(--blue); }
.ty__btn:hover svg { transform: translateX(4px); }
@keyframes fade { from { opacity: 0; transform: translateY(12px); } }

.ty__bar { position: relative; z-index: 2; height: var(--bar); border-top: 1px solid #dfe3e8; background: var(--white); }
.ty__bar-in { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 100%; font-size: 16px; color: #6b788c; }
.ty__bar a { color: inherit; transition: color 0.3s; }
.ty__bar a:hover { color: var(--blue); }

@media (max-width: 640px) {
  .ty__text br { display: none; }
  .ty__bar-in { flex-direction: column; align-items: flex-start; justify-content: center; gap: 4px; font-size: 14px; }
}
@media (prefers-reduced-motion: reduce) {
  .ty__bg, .ty__title .split-line > span, .ty__text, .ty__btn { animation: none; }
}
</style>
