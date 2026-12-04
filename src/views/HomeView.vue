<template>
  <div class="home">
    <!-- путеводная линия через всю страницу (как на behaveglobal.com) -->
    <GuideLine :build="homeGuide" anchor=".nums" :intro="textOn" :hero-dark="heroState === 'video'" />
    <!-- ============ HERO (как harkcap: заголовок внизу экрана, описание ниже — при прокрутке) ============ -->
    <section class="hero" :class="{ 'is-video': heroState === 'video' }">
      <div class="hero__bg">
        <HeroSketch :start="ui.intro || ui.loaded" @state="onHeroState" @revealed="textOn = true" />
        <div class="hero__paper" aria-hidden="true" />
        <div class="hero__shade" aria-hidden="true" />
      </div>
      <!-- сетка чертежа по макету: 12 колонок, линия под шапкой и метки «+» по углам; прорисовывается при входе -->
      <div class="hero__grid" :class="{ 'is-on': ui.intro || ui.loaded }" aria-hidden="true">
        <i v-for="c in 11" :key="c" class="hero__col" :style="{ '--c': c }" />
        <i class="hero__row" />
        <i class="hero__cross hero__cross--tl" /><i class="hero__cross hero__cross--tr" />
        <i class="hero__cross hero__cross--bl" /><i class="hero__cross hero__cross--br" />
      </div>
      <div class="container hero__inner" :class="{ 'is-on': textOn }">
        <h1 class="hero__title">
          <span class="split-line"><span>{{ $t('hero.title1') }}</span></span>
          <span class="split-line"><span>{{ $t('hero.title2') }}</span></span>
        </h1>
      </div>
      <!-- описание стоит по сетке первого экрана: сразу правее 7-й линии колонок, чтобы линия не резала текст -->
      <div class="hero__aside" :class="{ 'is-on': textOn }">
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
        <!-- сетка прорисовывается, только когда её коснулась линия, — из точки касания -->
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
    <PartnersSection />

    <!-- ============ Блог ============ -->
    <section class="section home-blog">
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
import GuideLine from '@/components/GuideLine.vue'
import { homeGuide } from '@/components/home/homeGuide'
import HomeServices from '@/components/home/HomeServices.vue'
import HomeProjects from '@/components/home/HomeProjects.vue'
import HomeWhy from '@/components/home/HomeWhy.vue'
import HomeTeam from '@/components/home/HomeTeam.vue'
import PartnersSection from '@/components/PartnersSection.vue'
import CountUp from '@/components/CountUp.vue'
import PostCard from '@/components/PostCard.vue'
import { posts } from '@/data/blog'
import { stats } from '@/data/site'
import { ref, nextTick } from 'vue'
import { ui } from '@/composables/ui'

const heroState = ref(ui.heroSeen ? 'video' : 'drawing')
const textOn = ref(false)
const onHeroState = (v) => {
  heroState.value = v
  // шапка пересчитывает цвет логотипа под новым фоном
  nextTick(() => window.dispatchEvent(new Event('scroll')))
}
</script>

<style scoped>
.home { position: relative; }

/* ---------- Hero: фон на весь экран, заголовок внизу слева ---------- */
.hero { position: relative; height: calc(100svh + 320px); color: var(--navy); transition: color 1.2s var(--ease); }
.hero.is-video { color: var(--white); }
/* параллакс: видео закреплено на фоне, страница уезжает поверх него.
   Фон — fixed, а clip-path секции показывает его только в её границах */
.hero { clip-path: inset(0); }
.hero__bg { position: fixed; top: 0; left: 0; width: 100%; height: 100svh; overflow: hidden; }
.hero__shade { position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity 1.4s var(--ease);
  background: linear-gradient(180deg, rgba(28,42,52,.35) 0%, rgba(28,42,52,0) 28%, rgba(28,42,52,.1) 50%, rgba(28,42,52,.6) 100%); }
.hero.is-video .hero__shade { opacity: 1; }
.hero__paper { position: absolute; inset: 0; pointer-events: none; transition: opacity 1.2s var(--ease);
  background: radial-gradient(ellipse 60% 55% at 0% 100%, rgba(255,255,255,.96) 0%, rgba(255,255,255,.85) 45%, rgba(255,255,255,0) 100%); }
.hero.is-video .hero__paper { opacity: 0; }
.hero__inner { position: absolute; inset: 0; left: 0; right: 0; margin: 0 auto; }
.hero__aside { position: absolute; inset: 0; pointer-events: none; }
.hero__aside .hero__text { pointer-events: auto; }

/* сетка чертежа: колонки опускаются сверху по очереди, линия под шапкой бежит слева, затем проявляются метки */
.hero__grid { --lc: rgba(26, 43, 76, 0.07); --mk: rgba(26, 43, 76, 0.55);
  --edge: max(var(--gutter), calc((100% - var(--maxw)) / 2 + var(--gutter)));
  position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.hero.is-video .hero__grid { --lc: rgba(255, 255, 255, 0.11); --mk: rgba(255, 255, 255, 0.7); }
.hero__col, .hero__row { position: absolute; background: var(--lc); transition: transform 1.6s var(--ease), background-color 1.2s; }
.hero__col { top: 0; bottom: 0; left: calc(var(--c) * 100% / 12); width: 1px; transform: scaleY(0); transform-origin: 50% 0; transition-delay: calc(var(--c) * 0.05s), 0s; }
.hero__row { left: 0; right: 0; top: var(--header-h); height: 1px; transform: scaleX(0); transform-origin: 0 50%; }
.hero__grid.is-on .hero__col, .hero__grid.is-on .hero__row { transform: none; }
.hero__cross { position: absolute; width: 14px; height: 14px; margin: -7px 0 0 -7px; opacity: 0; transition: opacity 0.8s 1.2s; }
.hero__cross::before, .hero__cross::after { content: ''; position: absolute; background: var(--mk); transition: background-color 1.2s; }
.hero__cross::before { left: 6.5px; top: 0; width: 1px; height: 14px; }
.hero__cross::after { left: 0; top: 6.5px; width: 14px; height: 1px; }
.hero__grid.is-on .hero__cross { opacity: 1; }
.hero__cross--tl, .hero__cross--bl { left: calc(var(--edge) - 14px); }
.hero__cross--tr, .hero__cross--br { left: calc(100% - var(--edge) + 14px); }
.hero__cross--tl, .hero__cross--tr { top: calc(var(--header-h) + 28px); }
.hero__cross--bl, .hero__cross--br { top: calc(100svh - 22px); }
.hero__title {
  position: absolute; left: var(--gutter); top: calc(100svh - clamp(32px, 4vw, 56px)); transform: translateY(-100%);
  font-size: clamp(36px, 4.6vw, 60px); font-weight: 400; line-height: 1.05; letter-spacing: -0.03em; /* 60px на десктопе */
}
.hero__title .split-line > span { transform: translateY(105%); transition: transform 1.1s var(--ease-out); }
.hero__title .split-line:nth-child(2) > span { transition-delay: 0.12s; }
.hero__text {
  position: absolute; left: calc(700% / 12 + clamp(20px, 2vw, 32px)); top: calc(100svh + 90px); max-width: 34ch;
  font-size: clamp(16px, 1.25vw, 20px); line-height: 1.5;
  opacity: 0; transition: opacity 0.9s var(--ease) 0.5s;
}
.hero:not(.is-video) .hero__text, .hero:not(.is-video) .hero__title { text-shadow: 0 0 14px #fff, 0 0 28px #fff, 0 0 40px #fff; }
.is-on .hero__title .split-line > span { transform: none; }
.is-on .hero__text { opacity: 1; }

/* ---------- Цифры: крупно, без карточек ---------- */
.nums { position: relative; list-style: none; margin: clamp(48px, 5vw, 80px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.nums__item { position: relative; display: flex; flex-direction: column; gap: 14px; padding: 28px 24px 8px; }
.nums__item:first-child { padding-left: 0; }
/* линии сетки. Пока линия не коснулась (.ln-wait), их нет; после касания (.is-drawn) верхняя расходится
   из точки касания (--ox), разделители опускаются, когда до них дошла верхняя (--d) */
.nums::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 1px; background: var(--line-strong);
  transform-origin: var(--ox, 50%) 50%; transition: transform 1.1s var(--ease); }
.nums.ln-wait::before { transform: scaleX(0); }
.nums.ln-wait.is-drawn::before { transform: scaleX(1); }
.nums__item::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 1px; background: var(--line);
  transform-origin: 50% 0; transition: transform 0.7s var(--ease); }
.nums.ln-wait .nums__item::before { transform: scaleY(0); }
.nums.ln-wait.is-drawn .nums__item::before { transform: scaleY(1); transition-delay: var(--d, 0s); }
.nums__item:first-child::before { display: none; }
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
  .nums__item:nth-child(3) { padding-left: 0; }
  .nums__item:nth-child(3)::before { display: none; }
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
