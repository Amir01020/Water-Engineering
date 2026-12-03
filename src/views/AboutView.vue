<template>
  <div class="about-page">
    <!-- ============ Первый экран: слева светлая панель, справа фото (как lpas.com/about) ============ -->
    <section class="ab-hero">
      <div class="ab-hero__panel">
        <figure class="ab-hero__thumb" v-reveal="'fade'">
          <img src="/images/projects/yangiyer-supervision.jpg" alt="Инженеры на объекте" />
          <figcaption>{{ $t('about.caption') }}</figcaption>
        </figure>
        <p class="ab-hero__belief" v-reveal>{{ $t('about.belief') }}</p>
        <h1 class="ab-hero__title">
          <span class="split-line is-in"><span>{{ $t('about.title') }}</span></span>
        </h1>
        <button class="ab-hero__down" :aria-label="$t('about.label')" @click="toIntro">
          <svg viewBox="0 0 20 20"><path d="M10 4v12M5 11l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.3" /></svg>
        </button>
      </div>
      <div class="ab-hero__photo">
        <img src="/images/projects/kashkadarya.jpg" alt="Команда Water Engineering-Pro" />
      </div>
    </section>

    <!-- ============ О нас ============ -->
    <section id="intro" class="section ab-intro">
      <div class="container">
        <p class="ab-label">{{ $t('about.label') }}</p>
        <p class="ab-statement" v-reveal>{{ $t('about.statement') }}</p>

        <div class="ab-pics">
          <div class="ab-pics__a" v-reveal="'up'"><img src="/images/projects/nukus.jpg" alt="Насосная станция" loading="lazy" /></div>
          <div class="ab-pics__b" v-reveal="'up'"><img src="/images/projects/syrdarya.jpg" alt="Водопроводные сети" loading="lazy" /></div>
        </div>

        <p class="ab-body" v-reveal>{{ $t('about.body') }}</p>
      </div>
    </section>

    <!-- ============ Цифры ============ -->
    <section class="section--tight">
      <div class="container">
        <p class="ab-label">{{ $t('about.numbers') }}</p>
        <ul class="nums">
          <li v-for="(s, i) in stats" :key="s.key" class="nums__item" v-reveal :style="{ transitionDelay: `${i * 90}ms` }">
            <strong class="nums__val"><CountUp :value="s.value" :suffix="$t(s.unit)" /></strong>
            <span class="nums__label">{{ $t(s.key) }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ Команда ============ -->
    <section id="team" class="section ab-team">
      <div class="container">
        <p class="ab-label">{{ $t('about.team.label') }}</p>
        <h2 class="ab-team__title" v-reveal>{{ $t('about.team.title') }}</h2>

        <div class="ab-tabs" role="tablist">
          <button
            v-for="g in groups"
            :key="g.v"
            class="ab-tabs__btn"
            :class="{ 'is-on': group === g.v }"
            role="tab"
            :aria-selected="group === g.v"
            @click="group = g.v"
          >{{ $t(g.key) }}</button>
        </div>

        <TransitionGroup name="tm" tag="div" class="ab-grid">
          <figure v-for="(m, i) in shown" :key="m.name" class="ab-grid__m">
            <div class="ab-grid__img" :class="cut(i)">
              <img :src="m.photo" :alt="m.name" loading="lazy" />
            </div>
            <figcaption>
              <strong>{{ m.name }}</strong>
              <span>{{ m.role }}</span>
            </figcaption>
          </figure>
        </TransitionGroup>
      </div>
    </section>

    <!-- ============ Лицензия ============ -->
    <section class="section ab-lic">
      <div class="container ab-lic__in">
        <div>
          <p class="ab-label">{{ $t('about.license') }}</p>
          <dl class="ab-lic__dl" v-reveal>
            <dt>Юридическое наименование</dt><dd>{{ site.legalName }}</dd>
            <dt>Регистрация</dt><dd>{{ site.registration }}</dd>
            <dt>Лицензия</dt><dd>{{ site.license }}</dd>
            <dt>Выдана</dt><dd>{{ site.licenseIssuer }}</dd>
          </dl>
        </div>
        <div class="ab-lic__doc" v-reveal="'up'">
          <img src="/images/misc/license.png" alt="Лицензия Water Engineering-Pro" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- ============ Партнёры ============ -->
    <section class="section--tight">
      <div class="container">
        <p class="ab-label">{{ $t('about.partners') }}</p>
        <PartnersStrip />
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import PartnersStrip from '@/components/PartnersStrip.vue'
import CountUp from '@/components/CountUp.vue'
import { site, stats } from '@/data/site'
import { team } from '@/data/team'
import { getLenis } from '@/composables/ui'

const groups = [
  { v: 'all', key: 'about.team.all' },
  { v: 'lead', key: 'about.team.lead' },
  { v: 'eng', key: 'about.team.eng' },
  { v: 'exp', key: 'about.team.exp' },
]
const group = ref('all')
const shown = computed(() => (group.value === 'all' ? team : team.filter((m) => m.group === group.value)))

// срезанный угол у части фото — как отметка на чертеже
const cut = (i) => ['', 'cut-br', '', 'cut-tl', '', '', 'cut-br', ''][i % 8]

const toIntro = () => {
  const el = document.getElementById('intro')
  const l = getLenis()
  l ? l.scrollTo(el) : el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
/* ---------- Первый экран ---------- */
.ab-hero { display: grid; grid-template-columns: 1fr 1fr; height: 100svh; min-height: 620px; }
.ab-hero__panel {
  position: relative; background: var(--surface);
  display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: auto 1fr auto;
  padding: calc(var(--header-h) + 24px) var(--gutter) clamp(28px, 3vw, 44px);
}
.ab-hero__thumb { margin: 0; grid-column: 1; display: flex; flex-direction: column; gap: 14px; }
.ab-hero__thumb img { width: min(220px, 100%); aspect-ratio: 3 / 2; object-fit: cover; }
.ab-hero__thumb figcaption { font-size: 14px; color: var(--ink-2); max-width: 18ch; }
.ab-hero__belief { grid-column: 2; grid-row: 2; align-self: center; font-size: 16px; line-height: 1.5; max-width: 30ch; }
.ab-hero__title { grid-column: 1 / -1; grid-row: 3; font-size: clamp(56px, 7vw, 116px); font-weight: 400; letter-spacing: -0.05em; line-height: 0.95; }
.ab-hero__down {
  position: absolute; right: var(--gutter); bottom: clamp(32px, 3vw, 48px);
  width: 48px; height: 48px; border: 1px solid var(--ink); border-radius: 50%;
  display: grid; place-items: center; transition: background 0.3s, color 0.3s;
}
.ab-hero__down svg { width: 18px; }
.ab-hero__down:hover { background: var(--navy); color: var(--white); }
.ab-hero__photo { overflow: hidden; }
.ab-hero__photo img { width: 100%; height: 100%; object-fit: cover; animation: abZoom 2.4s var(--ease-out) both; }
@keyframes abZoom { from { transform: scale(1.12); } to { transform: none; } }

/* ---------- Подпись раздела с линией ---------- */
.ab-label { font-size: 14px; color: var(--ink-2); padding-bottom: 12px; border-bottom: 1px solid var(--line-strong); margin-bottom: clamp(24px, 3vw, 40px); }

/* ---------- О нас ---------- */
.ab-statement { font-size: clamp(26px, 2.8vw, 44px); line-height: 1.2; letter-spacing: -0.025em; max-width: 30ch; }
.ab-pics { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gap); margin: clamp(64px, 9vw, 140px) 0; }
.ab-pics img { width: 100%; height: 100%; object-fit: cover; }
.ab-pics__a { grid-column: 1 / 8; aspect-ratio: 16 / 9; margin-top: clamp(80px, 10vw, 160px); }
.ab-pics__b { grid-column: 8 / 13; grid-row: 1; aspect-ratio: 3 / 2; align-self: start; }
.ab-body { max-width: 62ch; margin-left: 33.33%; font-size: 17px; line-height: 1.6; color: var(--ink-2); }

/* ---------- Цифры ---------- */
.nums { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.nums__item { display: flex; flex-direction: column; gap: 14px; padding: 8px 24px 8px; border-left: 1px solid var(--line); }
.nums__item:first-child { border-left: 0; padding-left: 0; }
.nums__val { font-size: clamp(30px, 2.8vw, 46px); font-weight: 300; letter-spacing: -0.05em; line-height: 1; white-space: nowrap; }
.nums__label { font-size: 15px; color: var(--ink-2); max-width: 22ch; }

/* ---------- Команда ---------- */
.ab-team { background: var(--surface); }
.ab-team__title { font-size: clamp(26px, 2.6vw, 40px); font-weight: 400; letter-spacing: -0.025em; line-height: 1.2; margin-bottom: clamp(32px, 4vw, 56px); }
.ab-tabs { display: flex; gap: 28px; border-bottom: 1px solid var(--line); margin-bottom: clamp(32px, 4vw, 56px); }
.ab-tabs__btn { padding: 0 0 12px; font-size: 15px; color: var(--ink-2); transition: color 0.3s, box-shadow 0.3s; }
.ab-tabs__btn:hover { color: var(--ink); }
.ab-tabs__btn.is-on { color: var(--ink); box-shadow: inset 0 -1px 0 var(--navy); }
.ab-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: clamp(32px, 4vw, 56px) var(--gap); }
.ab-grid__m { margin: 0; display: flex; flex-direction: column; gap: 12px; }
.ab-grid__img { aspect-ratio: 4 / 5; overflow: hidden; background: var(--white); }
.ab-grid__img img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(1); transition: filter 0.6s, transform 1s var(--ease-out); }
.ab-grid__m:hover img { filter: none; transform: scale(1.03); }
.cut-br { clip-path: polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%); }
.cut-tl { clip-path: polygon(28px 0, 100% 0, 100% 100%, 0 100%, 0 28px); }
.ab-grid__m figcaption { display: flex; flex-direction: column; gap: 2px; }
.ab-grid__m strong { font-weight: 500; font-size: 15px; }
.ab-grid__m span { font-size: 13px; color: var(--ink-2); }
.tm-enter-active, .tm-leave-active { transition: opacity 0.4s, transform 0.5s var(--ease-out); }
.tm-enter-from, .tm-leave-to { opacity: 0; transform: translateY(20px); }
.tm-leave-active { position: absolute; visibility: hidden; }

/* ---------- Лицензия ---------- */
.ab-lic__in { display: grid; grid-template-columns: 1.4fr 1fr; gap: clamp(32px, 6vw, 100px); align-items: start; }
.ab-lic__dl { display: grid; grid-template-columns: 220px 1fr; gap: 16px 24px; margin: 0; }
.ab-lic__dl dt { color: var(--ink-2); font-size: 14px; }
.ab-lic__dl dd { margin: 0; }
.ab-lic__doc { border: 1px solid var(--line); padding: 20px; background: var(--surface); }
.ab-lic__doc img { max-height: 460px; margin: 0 auto; }

@media (max-width: 1080px) {
  .ab-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .nums { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 32px; }
  .nums__item:nth-child(3) { border-left: 0; padding-left: 0; }
}
@media (max-width: 760px) {
  .ab-hero { grid-template-columns: 1fr; height: auto; min-height: 0; }
  .ab-hero__panel { min-height: 82svh; grid-template-columns: 1fr; }
  .ab-hero__belief { grid-column: 1; }
  .ab-hero__photo { height: 60svh; }
  .ab-pics__a, .ab-pics__b { grid-column: 1 / -1; grid-row: auto; margin-top: 0; }
  .ab-body { margin-left: 0; }
  .ab-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ab-lic__in { grid-template-columns: 1fr; }
  .ab-lic__dl { grid-template-columns: 1fr; gap: 4px; }
  .ab-lic__dl dd { margin-bottom: 12px; }
  .nums__val { font-size: 30px; }
}
</style>
