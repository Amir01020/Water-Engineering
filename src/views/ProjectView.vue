<template>
  <!-- Кейс проекта по макету «Проект · Кейс»: крошки и заголовок, широкое фото, «О проекте»,
       строка параметров с вертикальными разделителями, «Что мы сделали» (сетка этапов, активный подсвечен синим),
       «Другие проекты» на светлом фоне и две тёмные карточки: заявка и вакансии -->
  <div v-if="project" :key="project.slug" class="cs">
    <section class="cs-top">
      <div class="container">
        <nav class="cs-crumbs" :aria-label="$t('prj.crumbs')">
          <router-link to="/">{{ $t('nav.home') }}</router-link>
          <span aria-hidden="true">/</span>
          <router-link to="/projects">{{ $t('nav.projects') }}</router-link>
          <span aria-hidden="true">/</span>
          <span>{{ project.region }}</span>
        </nav>
        <h1 class="cs-title" v-reveal>
          <span class="split-line"><span>{{ project.short || project.title }}</span></span>
        </h1>
        <figure class="cs-hero">
          <img :src="project.card || project.cover || project.image" :alt="project.title" fetchpriority="high" />
        </figure>
      </div>
    </section>

    <!-- О проекте + параметры -->
    <section class="cs-about">
      <div class="container">
        <div class="cs-about__grid">
          <h2 class="cs-h" v-reveal>{{ L.about }}</h2>
          <div>
            <p class="cs-about__lead" v-reveal>{{ aboutLead }}</p>
            <div v-if="aboutText.length" class="cs-about__text" v-reveal>
              <p v-for="(t, i) in aboutText" :key="i">{{ t }}</p>
            </div>
            <div v-if="project.breakdown" class="cs-bd" v-reveal>
              <div v-for="b in project.breakdown" :key="b.city" class="cs-bd__item">
                <h3>{{ b.city }}</h3>
                <ul><li v-for="it in b.items" :key="it">{{ it }}</li></ul>
              </div>
            </div>
          </div>
        </div>

        <dl class="cs-spec" :style="{ '--n': spec.length }" v-reveal="'fade'">
          <div v-for="s in spec" :key="s.k" class="cs-spec__item">
            <dt>{{ s.k }}</dt>
            <dd>{{ s.v }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Что мы сделали -->
    <section v-if="project.steps?.length" class="cs-work">
      <div class="container cs-work__grid">
        <div class="cs-work__head">
          <h2 class="cs-h cs-work__title" v-reveal>
            <span class="split-line"><span>{{ L.work1 }}</span></span>
            <span class="split-line"><span style="transition-delay: 90ms">{{ L.work2 }}</span></span>
          </h2>
          <p v-if="project.stepsText" class="cs-work__text" v-reveal>{{ project.stepsText }}</p>
        </div>
        <ol class="cs-steps" :class="{ 'cs-steps--2': cols === 2 }" :style="{ '--cols': cols }" v-reveal="'fade'" @mouseleave="step = 0">
          <li
            v-for="(s, i) in project.steps"
            :key="s.t"
            class="cs-step"
            :class="{ 'is-on': step === i }"
            tabindex="0"
            @mouseenter="step = i"
            @focusin="step = i"
          >
            <span class="cs-step__no">{{ pad(i + 1) }}</span>
            <h3 class="cs-step__title">{{ s.t }}</h3>
            <p class="cs-step__text">{{ s.p }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Другие проекты -->
    <section class="cs-more">
      <div class="container">
        <div class="cs-more__head">
          <h2 class="cs-h" v-reveal>{{ L.more }}</h2>
          <router-link to="/projects" class="cs-all">
            <span>{{ $t('h.prj.all') }}</span>
            <i aria-hidden="true"><svg viewBox="0 0 18 18"><path d="M2 9h13M10 4l5 5-5 5" /></svg></i>
          </router-link>
        </div>
        <ul class="cs-more__grid">
          <li v-for="p in related" :key="p.slug" v-reveal="'fade'">
            <router-link :to="`/projects/${p.slug}`" class="cs-card">
              <div class="cs-card__media"><img :src="p.cover || p.image" :alt="p.title" loading="lazy" /></div>
              <div class="cs-card__body">
                <p class="cs-card__tags"><span v-for="t in cardTags(p)" :key="t">{{ t }}</span></p>
                <div class="cs-card__row">
                  <h3 class="cs-card__title">{{ p.short || p.title }}</h3>
                  <svg class="cs-card__arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg>
                </div>
              </div>
            </router-link>
          </li>
        </ul>
      </div>
    </section>

    <!-- заявка и вакансии -->
    <section class="cs-cta">
      <div class="container cs-cta__grid">
        <div class="cs-cta__card">
          <svg class="cs-cta__ico" viewBox="0 0 64 52" aria-hidden="true">
            <rect x="1" y="1" width="62" height="38" /><path d="M1 30 16 17l13 10 15-17 19 11M22 50h20" />
          </svg>
          <h2 class="cs-cta__title">{{ $t('prj.cta1.title') }}</h2>
          <p class="cs-cta__text">{{ $t('prj.cta1.text') }}</p>
          <button type="button" class="cs-cta__link" @click="openLead(`Проект: ${project.title}`)">
            {{ $t('prj.cta1.link') }}
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg>
          </button>
        </div>
        <div class="cs-cta__card">
          <svg class="cs-cta__ico" viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="13" r="12" /><path d="M1 51c0-13.8 11.2-25 25-25s25 11.2 25 25" />
          </svg>
          <h2 class="cs-cta__title">{{ $t('prj.cta2.title') }}</h2>
          <p class="cs-cta__text">{{ $t('prj.cta2.text') }}</p>
          <router-link to="/career" class="cs-cta__link">
            {{ $t('prj.cta2.link') }}
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg>
          </router-link>
        </div>
      </div>
    </section>
  </div>
  <NotFoundView v-else />
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import NotFoundView from './NotFoundView.vue'
import { projects, getProject } from '@/data/projects'
import { i18n, t } from '@/i18n'
import { openLead } from '@/composables/ui'

// подписи, которых нет в общем словаре
const LABELS = {
  about: { ru: 'О проекте', uz: 'Loyiha haqida', en: 'About the project' },
  cities: { ru: 'Города', uz: 'Shaharlar', en: 'Cities' },
  period: { ru: 'Сроки', uz: 'Muddatlar', en: 'Timeline' },
  work1: { ru: 'Что мы', uz: 'Biz nima', en: 'What we' },
  work2: { ru: 'сделали', uz: 'qildik', en: 'did' },
  more: { ru: 'Другие проекты', uz: 'Boshqa loyihalar', en: 'Other projects' },
}
const L = computed(() => Object.fromEntries(Object.entries(LABELS).map(([k, v]) => [k, v[i18n.locale] || v.ru])))

const route = useRoute()
const project = computed(() => getProject(route.params.slug))

const aboutLead = computed(() => project.value.about?.lead || project.value.lead)
const aboutText = computed(() => project.value.about?.text || project.value.text || [])

// строка параметров: пустые поля не показываем
const spec = computed(() => {
  const p = project.value
  return [
    { k: t('prj.f.region'), v: p.region },
    { k: L.value.cities, v: p.cities },
    { k: t('prj.f.dir'), v: p.categories?.join(', ') },
    { k: t('prj.f.fund'), v: p.facets?.fund || p.funder },
    { k: L.value.period, v: p.period },
  ].filter((s) => s.v)
})

// этапы: по три в ряд, четыре и два — по два
const cols = computed(() => {
  const n = project.value.steps?.length || 0
  return n === 4 || n === 2 ? 2 : 3
})
const step = ref(0)
watch(() => route.params.slug, () => { step.value = 0 })

// «Другие проекты»: заданные в данных, иначе три следующих по списку
const related = computed(() => {
  const p = project.value
  if (p.related?.length) return p.related.map(getProject).filter(Boolean)
  const i = projects.findIndex((x) => x.slug === p.slug)
  return [1, 2, 3].map((d) => projects[(i + d) % projects.length])
})
const cardTags = (p) => (p.tags?.length ? p.tags.slice(0, 2) : [p.facets?.place, p.facets?.dir].filter(Boolean))

const pad = (n) => String(n).padStart(2, '0')
</script>

<style scoped>
.cs { --grey: #6b788c; --hair: #e3e5e9; color: var(--deep-2); }
.cs-h { font-family: var(--font-head); font-size: var(--h-size); font-weight: 500; letter-spacing: -0.03em; line-height: 1.08; color: var(--deep-2); }

/* ---------- верх: крошки, заголовок, фото ---------- */
.cs-top { padding-top: calc(var(--header-h) + clamp(24px, 3.2vw, 62px)); }
.cs-crumbs { display: flex; flex-wrap: wrap; gap: 6px 12px; font-size: clamp(12px, 0.75vw, 14px); color: var(--grey); }
.cs-crumbs a { transition: color 0.3s; }
.cs-crumbs a:hover { color: var(--deep-2); }
.cs-title { max-width: 19em; margin-top: clamp(14px, 1.2vw, 22px); font-family: var(--font-head); font-size: clamp(32px, 3.9vw, 72px); font-weight: 500; line-height: 1.1; letter-spacing: -0.03em; color: var(--deep-2); }
.cs-hero { margin: clamp(28px, 2.9vw, 56px) 0 0; aspect-ratio: 1350 / 540; overflow: hidden; background: var(--surface); animation: csPicIn 1.5s var(--ease) 0.25s both; }
.cs-hero img { width: 100%; height: 100%; object-fit: cover; animation: csPicZoom 2.2s var(--ease-out) 0.25s both; }
@keyframes csPicIn { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0); } }
@keyframes csPicZoom { from { transform: scale(1.12); } }

/* ---------- О проекте ---------- */
.cs-about { padding-top: clamp(56px, 6.9vw, 132px); }
.cs-about__grid { display: grid; grid-template-columns: minmax(0, 529fr) minmax(0, 821fr); gap: 32px 0; }
.cs-about__lead { font-size: clamp(18px, 1.55vw, 30px); line-height: 1.45; letter-spacing: -0.01em; color: var(--deep-2); }
.cs-about__text { max-width: 41em; margin-top: clamp(20px, 1.9vw, 36px); display: grid; gap: 12px; }
.cs-about__text p { font-size: clamp(14px, 1vw, 19px); line-height: 1.7; color: var(--grey); }
.cs-bd { margin-top: clamp(28px, 2.4vw, 44px); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.cs-bd__item h3 { font-size: clamp(16px, 1.15vw, 22px); font-weight: 500; color: var(--deep-2); }
.cs-bd__item ul { margin: 10px 0 0; padding: 0; list-style: none; display: grid; gap: 4px; font-size: clamp(13px, 0.9vw, 17px); line-height: 1.5; color: var(--grey); }

/* строка параметров: линия сверху и снизу, между колонками — вертикальные разделители */
.cs-spec { margin: clamp(56px, 5.4vw, 104px) 0 0; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); border-top: 1px solid var(--hair); border-bottom: 1px solid var(--hair); }
.cs-spec__item { padding: clamp(18px, 1.5vw, 28px) clamp(12px, 1.4vw, 26px) clamp(22px, 1.6vw, 30px); }
.cs-spec__item:first-child { padding-left: 0; }
.cs-spec__item + .cs-spec__item { border-left: 1px solid var(--hair); }
.cs-spec dt { font-size: clamp(12px, 0.75vw, 14px); line-height: 1.3; color: var(--grey); }
.cs-spec dd { margin: clamp(8px, 0.8vw, 16px) 0 0; font-family: var(--font-head); font-size: clamp(15px, 1.15vw, 22px); line-height: 1.4; color: var(--deep-2); }

/* ---------- Что мы сделали ---------- */
.cs-work { padding: clamp(80px, 9.4vw, 180px) 0 clamp(64px, 6.3vw, 120px); }
.cs-work__grid { display: grid; grid-template-columns: minmax(0, 480fr) minmax(0, 870fr); gap: 32px 0; align-items: start; }
.cs-work__head { padding-right: 32px; }
.cs-work__title { margin-top: -0.12em; }
.cs-work__text { max-width: 24em; margin-top: clamp(20px, 1.9vw, 36px); font-size: clamp(14px, 1vw, 19px); line-height: 1.55; color: var(--grey); }

.cs-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); border-top: 1px solid var(--hair); }
.cs-step { position: relative; display: flex; flex-direction: column; min-height: clamp(240px, 19.8vw, 380px); padding: clamp(22px, 1.9vw, 36px) clamp(18px, 1.9vw, 36px) clamp(26px, 2.2vw, 42px); border-bottom: 1px solid var(--hair); outline: none; }
.cs-step:not(:nth-child(3n + 1)) { border-left: 1px solid var(--hair); }
.cs-steps--2 .cs-step { border-left: 0; }
.cs-steps--2 .cs-step:nth-child(2n) { border-left: 1px solid var(--hair); }
/* синяя черта сверху активного этапа */
.cs-step::before { content: ''; position: absolute; left: 0; right: 0; top: -1px; height: 2px; background: var(--blue); transform: scaleX(0); transform-origin: 0 50%; transition: transform 0.6s var(--ease); }
.cs-step.is-on::before { transform: scaleX(1); }
.cs-step__no { font-family: var(--font-head); font-size: clamp(40px, 3.35vw, 64px); font-weight: 300; line-height: 1; letter-spacing: -0.02em; color: #dee1e5; transition: color 0.4s; }
.cs-step.is-on .cs-step__no { color: var(--blue); }
.cs-step__title { margin-top: auto; padding-top: 32px; font-size: clamp(17px, 1.2vw, 23px); font-weight: 500; line-height: 1.3; letter-spacing: -0.01em; color: var(--deep-2); }
.cs-step__text { margin-top: clamp(8px, 0.8vw, 14px); font-size: clamp(13px, 0.8vw, 15px); line-height: 1.65; color: var(--grey); }

/* ---------- Другие проекты ---------- */
.cs-more { padding: clamp(56px, 6.3vw, 120px) 0 clamp(56px, 6.3vw, 120px); background: #f4f8fb; }
.cs-more__head { display: flex; justify-content: space-between; align-items: center; gap: 24px; margin-bottom: clamp(28px, 3.5vw, 66px); }
.cs-all { display: inline-flex; align-items: center; gap: clamp(12px, 1vw, 20px); font-size: clamp(15px, 1.15vw, 22px); color: var(--deep-2); white-space: nowrap; }
.cs-all span { padding-bottom: 4px; border-bottom: 1px solid currentColor; }
.cs-all i { display: grid; place-items: center; width: clamp(40px, 2.9vw, 56px); height: clamp(40px, 2.9vw, 56px); border-radius: 50%; background: #e6eaf0; transition: background 0.3s, color 0.3s; }
.cs-all svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.6; transition: transform 0.4s var(--ease); }
.cs-all:hover i { background: var(--deep-2); color: var(--white); }
.cs-all:hover svg { transform: translateX(3px); }

.cs-more__grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 1.25vw, 24px); }
.cs-more__grid li { min-width: 0; }
.cs-card { display: flex; flex-direction: column; height: 100%; background: var(--white); box-shadow: 0 1px 3px rgba(19, 33, 61, 0.06); }
.cs-card__media { aspect-ratio: 584 / 360; overflow: hidden; background: var(--surface); }
.cs-card__media img { width: 100%; height: 100%; object-fit: cover; transition: transform 1.2s cubic-bezier(0.14, 0.83, 0.4, 1); }
.cs-card:hover .cs-card__media img { transform: scale(1.05); }
.cs-card__body { flex: 1; padding: clamp(18px, 1.45vw, 28px) clamp(18px, 1.45vw, 28px) clamp(20px, 1.6vw, 30px); }
.cs-card__tags { font-family: var(--font-head); font-size: clamp(10px, 0.7vw, 13px); line-height: 1.4; letter-spacing: 0.02em; text-transform: uppercase; color: var(--blue); }
.cs-card__tags span + span::before { content: '·'; margin: 0 7px; }
.cs-card__row { display: flex; justify-content: space-between; align-items: flex-start; gap: 20px; margin-top: clamp(10px, 0.8vw, 14px); }
.cs-card__title { font-size: clamp(16px, 1.2vw, 23px); font-weight: 500; line-height: 1.35; letter-spacing: -0.01em; color: var(--deep-2); transition: color 0.3s; }
.cs-card:hover .cs-card__title { color: var(--blue); }
.cs-card__arr { flex: none; width: 14px; height: 14px; margin-top: 0.35em; fill: none; stroke: var(--deep-2); stroke-width: 1.5; transition: transform 0.4s var(--ease), stroke 0.3s; }
.cs-card:hover .cs-card__arr { stroke: var(--blue); transform: translate(2px, -2px); }

/* ---------- заявка и вакансии (как на странице проектов) ---------- */
.cs-cta { padding-bottom: clamp(64px, 6.3vw, 120px); }
.cs-cta__grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(16px, 1.95vw, 38px); }
.cs-cta__card { position: relative; display: flex; flex-direction: column; align-items: flex-start; min-height: clamp(180px, 12.3vw, 236px); padding: clamp(28px, 2.1vw, 40px) clamp(24px, 2.1vw, 40px); background: var(--deep); border-bottom: 4px solid var(--blue); color: var(--white); }
.cs-cta__ico { position: absolute; top: clamp(24px, 1.6vw, 30px); right: clamp(24px, 1.8vw, 34px); width: 40px; height: auto; fill: none; stroke: #7fb2d6; stroke-width: 1.5; }
.cs-cta__title { padding-right: 64px; font-family: var(--font-head); font-size: clamp(22px, 1.6vw, 30px); font-weight: 500; line-height: 1.25; letter-spacing: -0.015em; }
.cs-cta__text { margin-top: clamp(8px, 0.6vw, 12px); font-size: clamp(14px, 0.9vw, 17px); line-height: 1.5; color: #c4cad4; }
.cs-cta__link { margin-top: auto; padding-top: 28px; display: inline-flex; align-items: center; gap: 10px; font-size: clamp(13px, 0.8vw, 15px); color: #7fb2d6; transition: color 0.3s; }
.cs-cta__link:hover { color: var(--white); }
.cs-cta__link svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.5; transition: transform 0.4s var(--ease); }
.cs-cta__link:hover svg { transform: translate(2px, -2px); }

/* ---------- адаптив ---------- */
@media (max-width: 1100px) {
  .cs-work__grid { grid-template-columns: 1fr; }
  .cs-work__head { padding-right: 0; }
  .cs-spec { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .cs-spec__item:nth-child(n + 4) { border-top: 1px solid var(--hair); }
  .cs-spec__item:nth-child(4) { padding-left: 0; border-left: 0; }
}
@media (max-width: 900px) {
  .cs-about__grid { grid-template-columns: 1fr; }
  .cs-hero { aspect-ratio: 16 / 9; }
  .cs-more__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cs-bd { grid-template-columns: 1fr; gap: 16px; }
}
@media (max-width: 700px) {
  .cs-hero { aspect-ratio: 4 / 3; }
  .cs-spec { grid-template-columns: 1fr 1fr; }
  .cs-spec__item { padding-left: 0 !important; padding-right: 12px; border-left: 0 !important; border-top: 0 !important; }
  .cs-spec__item:nth-child(2n) { padding-left: 16px !important; border-left: 1px solid var(--hair) !important; }
  .cs-spec__item:nth-child(n + 3) { border-top: 1px solid var(--hair) !important; }
  .cs-steps, .cs-steps--2 { grid-template-columns: 1fr; }
  .cs-step, .cs-steps--2 .cs-step:nth-child(2n) { min-height: 0; border-left: 0; padding-left: 0; padding-right: 0; }
  .cs-step__title { padding-top: 24px; }
  .cs-more__grid, .cs-cta__grid { grid-template-columns: 1fr; }
  .cs-more__head { align-items: flex-end; }
}
</style>
