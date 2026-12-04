<template>
  <!-- Страница «О компании» по макету «О компании.pdf» -->
  <div class="about-page">
    <!-- путеводная линия: прорисовывается с прокруткой, как на главной -->
    <GuideLine :build="aboutGuide" />

    <!-- ============ Первый экран: заголовок, подводка и три фото ============ -->
    <section class="ab-top">
      <div class="container">
        <nav class="crumbs ab-top__crumbs">
          <router-link to="/">{{ $t('nav.home') }}</router-link>
          <span>/</span>
          <span>{{ $t('nav.about') }}</span>
        </nav>
        <div class="ab-top__head">
          <h1 class="ab-h ab-top__title" v-reveal>
            <span class="split-line"><span>{{ $t('ab.title1') }}</span></span>
            <span class="split-line"><span style="transition-delay: 90ms">{{ $t('ab.title2') }}</span></span>
          </h1>
          <p class="ab-top__lead" v-reveal>{{ $t('ab.lead') }}</p>
        </div>
        <div class="ab-top__pics">
          <figure v-for="(src, i) in topPics" :key="src" class="ab-top__pic" :style="{ '--i': i }">
            <img :src="src" alt="" />
          </figure>
        </div>
      </div>
    </section>

    <!-- ============ Кто мы + цифры ============ -->
    <section class="ab-who">
      <div class="container">
        <div class="ab-who__grid">
          <h2 class="ab-h ab-who__title" v-reveal>{{ $t('ab.who') }}</h2>
          <div>
            <p class="ab-who__lead" v-reveal>{{ $t('ab.who.lead1') }} <span>{{ $t('ab.who.lead2') }}</span></p>
            <div class="ab-who__cols" v-reveal>
              <p>{{ $t('ab.who.p1') }}</p>
              <p>{{ $t('ab.who.p2') }}</p>
            </div>
          </div>
        </div>

        <!-- шкала над цифрами: синяя заливка бежит слева направо по мере прокрутки -->
        <ul ref="st" class="ab-stats">
          <li v-for="(s, i) in stats" :key="s.key" class="ab-stats__item" :style="{ '--f': part(stP, i, stats.length) }">
            <strong class="ab-stats__val">
              <CountUp :value="s.value" /><span v-if="s.unit" class="ab-stats__unit" :class="{ 'is-word': s.word }">{{ s.word ? $t(s.unit) : s.unit }}</span>
            </strong>
            <span class="ab-stats__label">{{ $t(s.key) }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ Преимущества: 6 карточек, наведённая подсвечивается ============ -->
    <section class="ab-adv">
      <div class="container">
        <div class="ab-head">
          <h2 class="ab-h" v-reveal>{{ $t('ab.adv') }}</h2>
          <p class="ab-head__text ab-adv__text" v-reveal>{{ $t('ab.adv.text') }}</p>
        </div>
        <ul class="ab-adv__grid" v-reveal>
          <li
            v-for="n in 6"
            :key="n"
            class="ab-card"
            :class="{ 'is-on': card === n }"
            tabindex="0"
            @mouseenter="card = n"
            @focusin="card = n"
          >
            <div class="ab-card__top">
              <span class="ab-card__no">{{ pad(n) }}</span>
              <svg class="ab-card__arr" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 9h13M10 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
            </div>
            <AdvIcon :n="n" class="ab-card__ico" />
            <h3 class="ab-card__title">{{ $t(`ab.adv.${n}.t`) }}</h3>
            <p class="ab-card__text">{{ $t(`ab.adv.${n}.p`) }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ Команда: слайдер по 4 человека ============ -->
    <section class="ab-team">
      <div class="container">
        <div class="ab-team__head">
          <h2 class="ab-h" v-reveal>{{ $t('ab.team') }}</h2>
          <div class="ab-team__nav">
            <button class="ab-nav" :disabled="page === 0" :aria-label="$t('ab.team.prev')" @click="go(-1)">
              <svg viewBox="0 0 18 18"><path d="M16 9H3M8 4L3 9l5 5" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
            </button>
            <button class="ab-nav" :disabled="page >= pages - 1" :aria-label="$t('ab.team.next')" @click="go(1)">
              <svg viewBox="0 0 18 18"><path d="M2 9h13M10 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
            </button>
          </div>
        </div>
        <div class="ab-team__view" @pointerdown="onDown" @pointerup="onUp" @pointercancel="downX = null">
          <ul class="ab-team__track" :style="{ '--per': per, '--shift': shift }">
            <li v-for="m in team" :key="m.name" class="ab-person">
              <div class="ab-person__img"><img :src="m.photo" :alt="m.name" loading="lazy" draggable="false" /></div>
              <div class="ab-person__cap">
                <strong>{{ m.name }}</strong>
                <span>{{ m.role }}</span>
              </div>
            </li>
          </ul>
        </div>
        <div class="ab-team__bar"><i :style="{ width: `${((page + 1) / pages) * 100}%` }" /></div>
        <p class="ab-team__count">{{ pad(page + 1) }} / {{ pad(pages) }}</p>
      </div>
    </section>

    <!-- ============ Миссия: к ней по центру спускается линия ============ -->
    <section class="ab-mission">
      <div class="container">
        <p class="ab-mission__label" v-reveal>{{ $t('ab.mission') }}</p>
        <p class="ab-h ab-mission__text" v-reveal>{{ $t('ab.mission.1') }} <span>{{ $t('ab.mission.2') }}</span></p>
      </div>
    </section>

    <!-- ============ Путь развития: тёмный блок с лентой лет ============ -->
    <section class="ab-path dark">
      <div class="container">
        <div class="ab-path__head">
          <h2 class="ab-h ab-path__title" v-reveal>{{ $t('ab.path') }}</h2>
          <div>
            <p class="ab-path__lead" v-reveal>{{ $t('ab.path.lead') }}</p>
            <p class="ab-path__text" v-reveal>{{ $t('ab.path.text') }}</p>
          </div>
        </div>
        <!-- лента заполняется слева направо по мере прокрутки, отметки лет загораются, когда до них дошла заливка -->
        <ol ref="tl" class="ab-tl">
          <li
            v-for="(y, i) in years"
            :key="y.year"
            class="ab-tl__item"
            :class="{ 'is-lit': tlP > 0 && tlP * (years.length - 1) >= i - 0.001 }"
            :style="{ '--f': part(tlP, i, years.length - 1) }"
          >
            <div class="ab-tl__slot">
              <div class="ab-tl__pic" :style="{ aspectRatio: y.ratio }"><img :src="y.photo" alt="" loading="lazy" /></div>
            </div>
            <div class="ab-tl__mark"><i /></div>
            <strong class="ab-tl__year">{{ y.year }}</strong>
            <p class="ab-tl__text">{{ $t(`ab.tl.${y.year}`) }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============ Партнёры ============ -->
    <PartnersSection />

    <!-- ============ Лицензия и реквизиты ============ -->
    <section class="ab-lic">
      <div class="container ab-lic__in">
        <div>
          <h2 class="ab-lic__title" v-reveal>{{ $t('ab.lic') }}</h2>
          <dl class="ab-lic__dl" v-reveal>
            <div v-for="r in reqs" :key="r.k" class="ab-lic__row">
              <dt>{{ $t(r.k) }}</dt>
              <dd>{{ r.v }}</dd>
            </div>
          </dl>
        </div>
        <figure class="ab-lic__doc" v-reveal="'fade'">
          <img src="/images/about/license.jpg" :alt="`${$t('ab.lic.no')} ${site.license}`" loading="lazy" />
        </figure>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import GuideLine from '@/components/GuideLine.vue'
import PartnersSection from '@/components/PartnersSection.vue'
import CountUp from '@/components/CountUp.vue'
import AdvIcon from '@/components/about/AdvIcon.vue'
import { aboutGuide } from '@/components/about/aboutGuide'
import { site } from '@/data/site'
import { team } from '@/data/team'
import { services } from '@/data/services'

const pad = (n) => String(n).padStart(2, '0')
const topPics = ['/images/about/office.jpg', '/images/about/plant.jpg', '/images/about/trench.jpg']

const stats = [
  { value: 10, unit: '+', key: 'ab.st.years' },
  { value: services.length, key: 'ab.st.dirs' }, // направления = услуги сайта
  { value: 33, unit: 'ab.u.km', word: true, key: 'ab.st.km' },
  { value: 300, unit: 'ab.u.k', word: true, key: 'ab.st.people' },
]

const card = ref(1)

// ---------- слайдер команды ----------
const per = ref(4)
const page = ref(0)
const pages = computed(() => Math.max(1, Math.ceil(team.length / per.value)))
// последняя страница не оставляет пустых мест — показывает последних per человек
const shift = computed(() => Math.min(page.value * per.value, Math.max(0, team.length - per.value)))
const go = (d) => { page.value = Math.min(pages.value - 1, Math.max(0, page.value + d)) }
const fit = () => {
  const w = window.innerWidth
  per.value = w < 600 ? 1 : w < 1000 ? 2 : 4
  page.value = Math.min(page.value, pages.value - 1)
}
// свайп на телефоне
const downX = ref(null)
const onDown = (e) => { downX.value = e.clientX }
const onUp = (e) => {
  if (downX.value == null) return
  const dx = e.clientX - downX.value
  downX.value = null
  if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
}

// ---------- путь развития ----------
const years = [
  { year: 2020, photo: '/images/about/tl-2020.jpg', ratio: '344 / 300' },
  { year: 2021, photo: '/images/about/tl-2021.jpg', ratio: '344 / 219' },
  { year: 2023, photo: '/images/about/tl-2023.jpg', ratio: '344 / 339' },
  { year: 2024, photo: '/images/about/tl-2024.jpg', ratio: '344 / 260' },
  { year: 2025, photo: '/images/about/tl-2025.jpg', ratio: '344 / 339' },
]
const tl = ref(null)
const st = ref(null)
const tlP = ref(0) // заполнение ленты лет, 0…1
const stP = ref(0) // заполнение шкалы над цифрами, 0…1
// доля i-го участка шкалы из n при общем заполнении p
const part = (p, i, n) => Math.min(1, Math.max(0, p * n - i))
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
// шкала начинает заполняться, когда её линия на 85% высоты экрана, и заполнена к 35%
const progress = (el) => {
  if (!el) return 0
  if (still) return 1
  const vh = window.innerHeight
  const y = el.getBoundingClientRect().top
  return Math.min(1, Math.max(0, (vh * 0.85 - y) / (vh * 0.5)))
}
let raf
const onScroll = () => {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    tlP.value = progress(tl.value?.querySelector('.ab-tl__mark'))
    stP.value = progress(st.value)
  })
}

const reqs = [
  { k: 'ab.lic.name', v: site.legalName },
  { k: 'ab.lic.reg', v: site.registration },
  { k: 'ab.lic.no', v: site.license },
  { k: 'ab.lic.by', v: site.licenseIssuer },
]

onMounted(() => {
  fit()
  onScroll()
  window.addEventListener('resize', fit)
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', fit)
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(raf)
})
</script>

<style scoped>
.about-page {
  position: relative;
  --grey: #6b788c;
  --hair: #e3e5e9;
  --sp: clamp(80px, 8.4vw, 160px); /* отступ между секциями */
}
.ab-h { font-family: var(--font-head); font-size: var(--h-size); font-weight: 500; letter-spacing: -0.03em; line-height: 1.08; color: var(--deep-2); }

/* ---------- Первый экран ---------- */
.ab-top { padding: calc(var(--header-h) + clamp(40px, 5.6vw, 108px)) 0 clamp(64px, 6.4vw, 122px); }
.ab-top__crumbs { color: var(--grey); font-size: clamp(14px, 0.9vw, 17px); }
.ab-top__head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; margin-top: clamp(20px, 1.6vw, 30px); }
.ab-top__lead { max-width: 23em; margin-bottom: 0.3em; font-size: clamp(15px, 1.05vw, 20px); line-height: 1.5; color: var(--grey); }
.ab-top__pics { display: grid; grid-template-columns: minmax(0, 880fr) minmax(0, 512fr) minmax(0, 360fr); gap: clamp(10px, 1.25vw, 24px); margin-top: clamp(32px, 3.1vw, 60px); }
.ab-top__pic { margin: 0; height: clamp(320px, 29vw, 558px); overflow: hidden; background: var(--surface); animation: picIn 1.5s var(--ease) both; animation-delay: calc(0.35s + var(--i) * 0.14s); }
.ab-top__pic img { width: 100%; height: 100%; object-fit: cover; animation: picZoom 2.2s var(--ease-out) both; animation-delay: calc(0.35s + var(--i) * 0.14s); }
@keyframes picIn { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0); } }
@keyframes picZoom { from { transform: scale(1.12); } }

/* ---------- Кто мы ---------- */
.ab-who__grid { display: grid; grid-template-columns: minmax(0, 705fr) minmax(0, 1095fr); border-top: 1px solid var(--hair); padding-top: clamp(56px, 5.3vw, 102px); }
.ab-who__lead { font-size: clamp(20px, 1.8vw, 34px); line-height: 1.5; letter-spacing: -0.015em; color: var(--deep-2); }
.ab-who__lead span { color: #438bb6; }
.ab-who__cols { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 5.2vw, 100px); margin-top: clamp(28px, 2.7vw, 52px); }
.ab-who__cols p { font-size: clamp(15px, 1vw, 19px); line-height: 1.63; color: var(--grey); }

.ab-stats { list-style: none; margin: clamp(56px, 7vw, 134px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(16px, 2.1vw, 40px); }
.ab-stats__item { position: relative; display: flex; flex-direction: column; gap: clamp(8px, 0.6vw, 12px); padding-top: clamp(22px, 1.8vw, 34px); }
/* верхняя линия каждой цифры: серая подложка и синяя заливка (--f — доля, зависит от прокрутки) */
.ab-stats__item::before, .ab-stats__item::after { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 1px; background: var(--hair); }
.ab-stats__item::after { height: 2px; top: -0.5px; background: var(--blue); transform: scaleX(var(--f, 0)); transform-origin: 0 50%; transition: transform 0.15s linear; }
.ab-stats__val { font-size: clamp(36px, 3.4vw, 64px); font-weight: 400; letter-spacing: -0.03em; line-height: 1; color: var(--deep-2); white-space: nowrap; }
.ab-stats__unit { color: var(--blue); }
.ab-stats__unit.is-word { margin-left: 0.22em; font-size: 0.45em; font-weight: 500; letter-spacing: 0; }
.ab-stats__label { white-space: pre-line; font-size: clamp(14px, 0.9vw, 17px); line-height: 1.47; color: var(--grey); }

/* ---------- Шапка секции: заголовок слева, пояснение справа ---------- */
.ab-head { display: flex; justify-content: space-between; align-items: center; gap: 32px; margin-bottom: clamp(36px, 3.7vw, 70px); }
.ab-head__text { max-width: 24em; font-size: clamp(15px, 1vw, 19px); line-height: 1.58; color: var(--grey); }

/* ---------- Преимущества ---------- */
.ab-adv { padding: var(--sp) 0 0; }
.ab-adv__grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.25vw, 24px); }
.ab-card {
  --card-bg: #f4f8fb;
  position: relative; display: flex; flex-direction: column; min-height: clamp(300px, 22.3vw, 428px);
  padding: clamp(22px, 1.9vw, 36px); background: var(--card-bg); border: 1px solid #e2e7ed; outline: none;
  transition: background-color 0.4s, border-color 0.4s;
}
.ab-card.is-on { --card-bg: #fff; border-color: var(--blue); }
.ab-card__top { display: flex; justify-content: space-between; align-items: center; }
.ab-card__no { font-size: clamp(14px, 0.9vw, 17px); color: var(--deep-2); }
/* у подсвеченной стрелка смотрит вправо, у остальных — по диагонали вверх */
.ab-card__arr { width: clamp(16px, 1.05vw, 20px); color: var(--deep-2); transform: rotate(-45deg); transition: transform 0.45s var(--ease); }
.ab-card.is-on .ab-card__arr { transform: none; }
.ab-card__ico { margin-top: clamp(20px, 1.7vw, 32px); }
.ab-card__title { margin-top: clamp(24px, 2.4vw, 44px); font-size: clamp(19px, 1.45vw, 28px); font-weight: 500; line-height: 1.25; letter-spacing: -0.01em; color: var(--deep-2); }
.ab-card__text { margin-top: clamp(8px, 0.6vw, 12px); font-size: clamp(14px, 0.95vw, 18px); line-height: 1.6; color: var(--grey); max-width: 30em; }

/* ---------- Команда ---------- */
.ab-team { padding: var(--sp) 0 0; }
.ab-team__head { display: flex; justify-content: space-between; align-items: center; gap: 24px; margin-bottom: clamp(32px, 3.2vw, 62px); }
.ab-team__nav { display: flex; gap: 12px; }
.ab-nav { width: clamp(48px, 3.3vw, 64px); height: clamp(48px, 3.3vw, 64px); display: grid; place-items: center;
  background: var(--deep-2); color: var(--white); border: 1px solid var(--deep-2); transition: background 0.3s, color 0.3s, border-color 0.3s; }
.ab-nav svg { width: 18px; }
.ab-nav:not(:disabled):hover { background: var(--blue); border-color: var(--blue); }
.ab-nav:disabled { background: var(--white); color: var(--deep-2); border-color: #d1d4db; cursor: default; }
.ab-team__view { overflow: hidden; touch-action: pan-y; }
.ab-team__track { --g: clamp(12px, 1.25vw, 24px); list-style: none; margin: 0; padding: 0; display: flex; gap: var(--g);
  transform: translateX(calc(var(--shift) * (100% + var(--g)) / var(--per) * -1)); transition: transform 0.9s var(--ease); }
.ab-person { flex: 0 0 calc((100% - (var(--per) - 1) * var(--g)) / var(--per)); display: flex; flex-direction: column; user-select: none; }
.ab-person__img { aspect-ratio: 9 / 10; overflow: hidden; background: var(--surface); }
.ab-person__img img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 25%; transition: transform 1s var(--ease-out); }
.ab-person:hover .ab-person__img img { transform: scale(1.04); }
.ab-person__cap { flex: 1; display: flex; flex-direction: column; gap: 4px; padding: clamp(14px, 1.1vw, 22px) clamp(16px, 1.5vw, 28px) clamp(16px, 1.3vw, 26px); border: 1px solid #edeef0; border-top: 0; }
.ab-person__cap strong { font-size: clamp(17px, 1.3vw, 24px); font-weight: 500; line-height: 1.3; color: var(--deep-2); }
.ab-person__cap span { font-size: clamp(13px, 0.85vw, 16px); line-height: 1.45; color: var(--grey); }
.ab-team__bar { position: relative; height: 1px; margin-top: clamp(28px, 2.6vw, 50px); background: var(--hair); }
.ab-team__bar i { position: absolute; left: 0; top: -0.5px; height: 2px; background: var(--blue); transition: width 0.9s var(--ease); }
.ab-team__count { margin-top: clamp(10px, 0.8vw, 14px); text-align: right; font-size: clamp(15px, 1.15vw, 22px); color: var(--deep-2); font-variant-numeric: tabular-nums; }

/* ---------- Миссия ---------- */
.ab-mission { padding: clamp(140px, 13vw, 250px) 0 clamp(72px, 7vw, 135px); text-align: center; }
.ab-mission__label { font-size: clamp(13px, 0.9vw, 17px); font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: var(--blue); }
.ab-mission__text { max-width: 21em; margin: clamp(18px, 1.6vw, 30px) auto 0; line-height: 1.16; }
.ab-mission__text span { display: block; color: #59c4d1; }

/* ---------- Путь развития ---------- */
.ab-path.dark { background: var(--deep); padding: clamp(64px, 4.3vw, 82px) 0 clamp(64px, 6vw, 117px); }
.ab-path__head { display: grid; grid-template-columns: minmax(0, 52fr) minmax(0, 48fr); gap: 32px; }
.ab-path__title { color: var(--white); max-width: 7em; }
.ab-path__lead { font-size: clamp(18px, 1.5vw, 29px); line-height: 1.42; color: var(--white); }
.ab-path__text { margin-top: clamp(16px, 1.3vw, 25px); max-width: 36em; font-size: clamp(14px, 0.9vw, 17px); line-height: 1.6; color: #74a3c7; }

.ab-tl { --g: clamp(10px, 1.05vw, 20px); list-style: none; margin: clamp(56px, 5.3vw, 100px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0 var(--g); }
.ab-tl__item { display: flex; flex-direction: column; min-width: 0; }
/* все фото стоят на одной линии снизу, высота у каждого своя */
.ab-tl__slot { aspect-ratio: 344 / 339; display: flex; align-items: flex-end; }
.ab-tl__pic { width: 100%; overflow: hidden; }
.ab-tl__pic img { width: 100%; height: 100%; object-fit: cover; }
.ab-tl__mark { position: relative; height: 11px; margin: clamp(28px, 2.5vw, 48px) 0 clamp(14px, 1.2vw, 22px); }
/* отрезок ленты до следующего года: тусклая подложка и светлая заливка, которая бежит по очереди */
.ab-tl__mark::before, .ab-tl__mark::after { content: ''; position: absolute; left: 0; right: calc(var(--g) * -1); top: 5px; height: 1px; background: #3d495f; }
.ab-tl__mark::after { background: #7fb2d6; transform: scaleX(var(--f, 0)); transform-origin: 0 50%; transition: transform 0.15s linear; }
.ab-tl__item:last-child .ab-tl__mark::before { right: 0; }
.ab-tl__item:last-child .ab-tl__mark::after { display: none; }
.ab-tl__mark i { position: absolute; left: 0; top: 1px; width: 9px; height: 9px; background: #3d495f; transition: background-color 0.3s; }
.ab-tl__item:last-child .ab-tl__mark i { top: 0; width: 11px; height: 11px; }
.ab-tl__item.is-lit .ab-tl__mark i { background: #7fb2d6; }
.ab-tl__item.is-lit:last-child .ab-tl__mark i { background: var(--blue); }
.ab-tl__year { font-size: clamp(26px, 2.3vw, 44px); font-weight: 500; line-height: 1.1; letter-spacing: -0.02em; color: var(--white); transition: color 0.4s; }
.ab-tl__item.is-lit:last-child .ab-tl__year { color: #7fb2d6; }
.ab-tl__text { margin-top: clamp(10px, 0.8vw, 14px); max-width: 17em; font-size: clamp(13px, 0.9vw, 17px); line-height: 1.55; color: #b8bcc5; }

/* ---------- Лицензия ---------- */
.ab-lic { padding: clamp(64px, 5.8vw, 110px) 0 clamp(64px, 6.25vw, 120px); }
.ab-lic__in { display: grid; grid-template-columns: minmax(0, 1200fr) minmax(0, 600fr); align-items: start; gap: 32px; }
.ab-lic__title { font-size: clamp(26px, 2.2vw, 36px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.15; color: var(--deep-2); }
.ab-lic__dl { margin: clamp(22px, 1.8vw, 34px) 0 0; border-top: 1px solid #d1d4db; }
.ab-lic__row { display: grid; grid-template-columns: minmax(0, 420fr) minmax(0, 780fr); align-items: center; gap: 16px; min-height: clamp(56px, 3.75vw, 72px); border-bottom: 1px solid var(--hair); }
.ab-lic__row dt { font-size: clamp(14px, 0.9vw, 17px); color: var(--grey); }
.ab-lic__row dd { margin: 0; font-size: clamp(15px, 1.05vw, 20px); color: var(--deep-2); }
.ab-lic__doc { justify-self: end; width: min(100%, 300px); margin: 0; box-shadow: 0 2px 10px rgba(19, 33, 61, 0.08); transition: transform 0.6s var(--ease-out), box-shadow 0.6s; }
.ab-lic__doc:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(19, 33, 61, 0.14); }
.ab-lic__doc img { width: 100%; }

/* ---------- Планшет ---------- */
@media (max-width: 1000px) {
  .ab-top__head { flex-direction: column; align-items: flex-start; gap: 20px; }
  .ab-top__pics { grid-template-columns: 1fr 1fr; }
  .ab-top__pic:first-child { grid-column: 1 / -1; }
  .ab-top__pic { height: clamp(220px, 42vw, 420px); }
  .ab-who__grid { grid-template-columns: 1fr; row-gap: 28px; }
  .ab-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 40px; }
  .ab-adv__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ab-head { flex-direction: column; align-items: flex-start; gap: 16px; }
  .ab-path__head { grid-template-columns: 1fr; gap: 24px; }
  /* лента лет листается вбок */
  .ab-tl { display: flex; gap: 0; overflow-x: auto; scroll-snap-type: x mandatory; margin-right: calc(var(--gutter) * -1); padding-right: var(--gutter); scrollbar-width: none; }
  .ab-tl::-webkit-scrollbar { display: none; }
  .ab-tl__item { flex: 0 0 min(62vw, 300px); margin-right: var(--g); scroll-snap-align: start; }
  .ab-lic__in { grid-template-columns: 1fr; }
  .ab-lic__doc { justify-self: start; }
}
/* ---------- Телефон ---------- */
@media (max-width: 600px) {
  .ab-who__cols { grid-template-columns: 1fr; gap: 16px; }
  .ab-adv__grid { grid-template-columns: 1fr; }
  .ab-card { min-height: 0; }
  .ab-lic__row { grid-template-columns: 1fr; gap: 4px; padding: 12px 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ab-top__pic, .ab-top__pic img { animation: none; }
}
</style>
