<template>
  <div class="home">
    <!-- ============ HERO (как harkcap: заголовок внизу экрана, описание ниже — при прокрутке) ============ -->
    <section class="hero" :class="{ 'is-video': heroState === 'video' }">
      <div class="hero__bg">
        <HeroSketch :start="ui.loaded" @state="onHeroState" @drawn="textOn = true" />
        <div class="hero__paper" aria-hidden="true" />
        <div class="hero__shade" aria-hidden="true" />
      </div>
      <div class="container hero__inner" :class="{ 'is-on': textOn }">
        <h1 class="hero__title">
          <span class="split-line"><span>{{ $t('hero.title1') }}</span></span>
          <span class="split-line"><span>{{ $t('hero.title2') }}</span></span>
        </h1>
        <p class="hero__text">{{ $t('hero.text') }}</p>
      </div>
    </section>

    <!-- ============ О компании ============ -->
    <section id="about" class="section">
      <div class="container about">
        <h2 class="h2 about__title" v-reveal>{{ $t('home.about') }}</h2>
        <div class="about__text" v-reveal>
          <p class="lead">{{ $t('home.about.lead') }}</p>
          <router-link to="/about" class="link-line">{{ $t('home.about.more') }}</router-link>
        </div>
      </div>
      <div class="container">
        <ul class="nums">
          <li v-for="(s, i) in stats" :key="s.key" class="nums__item" v-reveal :style="{ transitionDelay: `${i * 90}ms` }">
            <strong class="nums__val"><CountUp :value="s.value" :suffix="$t(s.unit)" /></strong>
            <span class="nums__label">{{ $t(s.key) }}</span>
          </li>
        </ul>
      </div>
    </section>

    <HomeServices />
    <HomeProjects />
    <HomeWhy />
    <HomeTeam />
    <HomePartners />

    <!-- ============ Блог ============ -->
    <section class="section">
      <div class="container">
        <div class="head">
          <div>
            <h2 class="h2 head__title" v-reveal>{{ $t('home.blog') }}</h2>
          </div>
          <router-link to="/blog" class="btn btn--outline">{{ $t('home.blog.all') }}</router-link>
        </div>
        <div class="grid3">
          <PostCard v-for="p in posts.slice(0, 3)" :key="p.slug" :post="p" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import HeroSketch from '@/components/HeroSketch.vue'
import HomeServices from '@/components/home/HomeServices.vue'
import HomeProjects from '@/components/home/HomeProjects.vue'
import HomeWhy from '@/components/home/HomeWhy.vue'
import HomeTeam from '@/components/home/HomeTeam.vue'
import HomePartners from '@/components/home/HomePartners.vue'
import CountUp from '@/components/CountUp.vue'
import PostCard from '@/components/PostCard.vue'
import { posts } from '@/data/blog'
import { stats } from '@/data/site'
import { ref, nextTick } from 'vue'
import { ui } from '@/composables/ui'

const heroState = ref('drawing')
const textOn = ref(false)
const onHeroState = (v) => {
  heroState.value = v
  // шапка пересчитывает цвет логотипа под новым фоном
  nextTick(() => window.dispatchEvent(new Event('scroll')))
}
</script>

<style scoped>
/* ---------- Hero: фон на весь экран, заголовок внизу слева ---------- */
.hero { position: relative; height: calc(100svh + 320px); color: var(--navy); transition: color 1.2s var(--ease); }
.hero.is-video { color: var(--white); }
.hero__bg { position: sticky; top: 0; height: 100svh; overflow: hidden; }
.hero__shade { position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity 1.4s var(--ease);
  background: linear-gradient(180deg, rgba(28,42,52,.35) 0%, rgba(28,42,52,0) 28%, rgba(28,42,52,.1) 50%, rgba(28,42,52,.6) 100%); }
.hero.is-video .hero__shade { opacity: 1; }
.hero__paper { position: absolute; inset: 0; pointer-events: none; transition: opacity 1.2s var(--ease);
  background: radial-gradient(ellipse 60% 55% at 0% 100%, rgba(255,255,255,.96) 0%, rgba(255,255,255,.85) 45%, rgba(255,255,255,0) 100%); }
.hero.is-video .hero__paper { opacity: 0; }
.hero__inner { position: absolute; inset: 0; left: 0; right: 0; margin: 0 auto; }
.hero__title {
  position: absolute; left: var(--gutter); top: calc(100svh - clamp(32px, 4vw, 56px)); transform: translateY(-100%);
  font-size: clamp(48px, 7.4vw, 124px); font-weight: 400; line-height: 0.96; letter-spacing: -0.045em;
}
.hero__title .split-line > span { transform: translateY(105%); transition: transform 1.1s var(--ease-out); }
.hero__title .split-line:nth-child(2) > span { transition-delay: 0.12s; }
.hero__text {
  position: absolute; left: 58%; top: calc(100svh + 90px); max-width: 34ch;
  font-size: clamp(16px, 1.25vw, 20px); line-height: 1.5;
  opacity: 0; transition: opacity 0.9s var(--ease) 0.5s;
}
.hero:not(.is-video) .hero__text, .hero:not(.is-video) .hero__title { text-shadow: 0 0 14px #fff, 0 0 28px #fff, 0 0 40px #fff; }
.is-on .hero__title .split-line > span { transform: none; }
.is-on .hero__text { opacity: 1; }

/* ---------- Цифры: крупно, без карточек ---------- */
.nums { list-style: none; margin: clamp(48px, 5vw, 80px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid var(--line-strong); }
.nums__item { display: flex; flex-direction: column; gap: 14px; padding: 28px 24px 8px; border-left: 1px solid var(--line); }
.nums__item:first-child { border-left: 0; padding-left: 0; }
.nums__val { font-size: clamp(30px, 2.8vw, 46px); font-weight: 300; letter-spacing: -0.05em; line-height: 1; white-space: nowrap; }
.nums__label { font-size: 15px; color: var(--ink-2); max-width: 22ch; }

/* ---------- Общая шапка секции ---------- */
.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; margin-bottom: clamp(28px, 3vw, 44px); }
.head__title { max-width: 20ch; }
.head__text { max-width: 380px; }
.head__btns { display: flex; gap: 12px; }

/* ---------- About ---------- */
.about { display: grid; grid-template-columns: 1fr 1.4fr; gap: clamp(32px, 5vw, 80px); }
.about__title { max-width: 14ch; }
.about__text .lead { font-size: clamp(22px, 2.2vw, 32px); line-height: 1.3; letter-spacing: -0.02em; color: var(--ink); }
.about__text { display: flex; flex-direction: column; gap: 20px; align-items: flex-start; }

/* ---------- Services ---------- */
.svc { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--gap); }
.svc__card { padding: 24px; display: flex; flex-direction: column; gap: 14px; transition: background 0.4s, border-color 0.4s; }
.svc__card:hover { background: var(--white); border-color: var(--cyan); }
.svc__top { display: flex; justify-content: space-between; align-items: center; }
.svc__no { font-size: 13px; color: var(--ink-3); }
.svc__arr { width: 18px; color: var(--ink-3); transition: transform 0.4s var(--ease), color 0.3s; }
.svc__card:hover .svc__arr { transform: translate(3px, -3px); color: var(--navy); }
.svc__draw { width: 112px; margin: 8px 0; color: var(--navy); }
.svc__title { font-size: 19px; line-height: 1.3; font-weight: 600; letter-spacing: -0.01em; }
.svc__text { font-size: 14px; }

/* ---------- Grids ---------- */
.grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--gap); }

/* ---------- Partners ---------- */
.partners { padding: 24px 0 0; overflow: hidden; }
.partners__title { padding: 0 24px 16px; font-weight: 600; }

/* ---------- Team ---------- */
.team { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--gap); }
.team__m { margin: 0; padding: 10px; display: flex; flex-direction: column; gap: 12px; }
.team__m :deep(.ai) { border-radius: 0; }
.team__m :deep(img) { filter: grayscale(1); transition: filter 0.6s; }
.team__m:hover :deep(img) { filter: none; }
.team__m figcaption { display: flex; flex-direction: column; gap: 2px; padding: 0 6px 6px; }
.team__m strong { font-weight: 600; }
.team__m .muted { font-size: 13px; }

@media (max-width: 1000px) {
  .svc, .grid3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .team { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .nums { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .nums__item:nth-child(3) { border-left: 0; padding-left: 0; }
  .nums__item:nth-child(n + 3) { border-top: 1px solid var(--line); }
}
@media (max-width: 760px) {
  .about { grid-template-columns: 1fr; }
  .hero { height: 100svh; }
  .hero__title { top: auto; bottom: 150px; transform: none; }
  .hero__text { left: var(--gutter); right: var(--gutter); top: auto; bottom: 32px; }
  .hero__paper { background: linear-gradient(180deg, rgba(255,255,255,0) 40%, rgba(255,255,255,.9) 62%, rgba(255,255,255,.95) 100%); }
  .nums__val { font-size: 30px; }
  .svc, .grid3 { grid-template-columns: 1fr; }
}
</style>
