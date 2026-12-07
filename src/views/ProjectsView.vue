<template>
  <!-- Проекты по макету «Проекты»: заголовок со счётчиком, фильтры (регион, направление, финансирование, поиск),
       синяя линия, карточки в три колонки (фото → синяя черта → тёмная плашка с названием → параметры),
       «Показано N из M» и две тёмные карточки: заявка и вакансии -->
  <div class="prj">
    <section class="prj-top">
      <div class="container">
        <nav class="prj-crumbs" :aria-label="$t('prj.crumbs')">
          <router-link to="/">{{ $t('nav.home') }}</router-link>
          <span aria-hidden="true">/</span>
          <span>{{ $t('nav.projects') }}</span>
        </nav>
        <div class="prj-head">
          <h1 class="prj-title" v-reveal>{{ $t('nav.projects') }}</h1>
          <p class="prj-count">{{ pad(projects.length) }} {{ word(projects.length) }}</p>
        </div>

        <div class="prj-filters">
          <FilterSelect v-model="region" :label="$t('prj.f.region')" :all="$t('prj.all.region')" :options="regions" />
          <FilterSelect v-model="dir" :label="$t('prj.f.dir')" :all="$t('prj.all.dir')" :options="dirs" />
          <FilterSelect v-model="fund" :label="$t('prj.f.fund')" :all="$t('prj.all.fund')" :options="funds" />
          <label class="prj-search">
            <input v-model.trim="q" type="search" :placeholder="$t('prj.search')" :aria-label="$t('prj.search')" />
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.75" /><path d="M15.5 15.5 21 21" /></svg>
          </label>
        </div>
        <i class="prj-rule" aria-hidden="true" />
      </div>
    </section>

    <section class="prj-list">
      <div class="container">
        <TransitionGroup name="grid" tag="ul" class="prj-grid">
          <li v-for="p in visible" :key="p.slug" class="prj-item">
            <router-link :to="`/projects/${p.slug}`" class="pcard">
              <div class="pcard__media">
                <img :src="p.card || p.cover || p.image" :alt="p.title" loading="lazy" />
              </div>
              <div class="pcard__panel">
                <h2 class="pcard__title">{{ p.short || p.title }}</h2>
              </div>
              <div class="pcard__foot">
                <dl class="pcard__meta">
                  <div><dt>{{ $t('prj.f.region') }}</dt><dd>{{ p.facets.place }}</dd></div>
                  <div><dt>{{ $t('prj.f.dir') }}</dt><dd>{{ p.facets.dir }}</dd></div>
                  <div v-if="p.facets.works"><dt>{{ $t('prj.f.works') }}</dt><dd>{{ p.facets.works }}</dd></div>
                  <div v-else-if="p.facets.fund"><dt>{{ $t('prj.f.fund') }}</dt><dd>{{ p.facets.fund }}</dd></div>
                </dl>
                <span class="pcard__more">
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg>
                  {{ $t('prj.more') }}
                </span>
              </div>
            </router-link>
          </li>
        </TransitionGroup>

        <div v-if="!filtered.length" class="prj-empty">
          <p>{{ $t('prj.empty') }}</p>
          <button type="button" class="prj-reset" @click="reset">{{ $t('prj.reset') }}</button>
        </div>

        <!-- пагинация: сначала 6 проектов, остальные по кнопке -->
        <div v-if="filtered.length > limit" class="prj-morewrap">
          <button type="button" class="btn btn--outline prj-morebtn" @click="limit += PAGE">{{ $t('prj.more.btn') }}</button>
        </div>

        <p class="prj-shown">{{ $t('prj.shown').replace('{n}', visible.length).replace('{m}', projects.length) }}</p>
      </div>
    </section>

    <section class="prj-cta">
      <div class="container prj-cta__grid">
        <div class="prj-cta__card">
          <svg class="prj-cta__ico" viewBox="0 0 64 52" aria-hidden="true">
            <rect x="1" y="1" width="62" height="38" /><path d="M1 30 16 17l13 10 15-17 19 11M22 50h20" />
          </svg>
          <h2 class="prj-cta__title">{{ $t('prj.cta1.title') }}</h2>
          <p class="prj-cta__text">{{ $t('prj.cta1.text') }}</p>
          <button type="button" class="prj-cta__link" @click="openLead('Страница проектов')">
            {{ $t('prj.cta1.link') }}
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg>
          </button>
        </div>
        <div class="prj-cta__card">
          <svg class="prj-cta__ico" viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="13" r="12" /><path d="M1 51c0-13.8 11.2-25 25-25s25 11.2 25 25" />
          </svg>
          <h2 class="prj-cta__title">{{ $t('prj.cta2.title') }}</h2>
          <p class="prj-cta__text">{{ $t('prj.cta2.text') }}</p>
          <router-link to="/career" class="prj-cta__link">
            {{ $t('prj.cta2.link') }}
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import FilterSelect from '@/components/FilterSelect.vue'
import { projects as all } from '@/data/projects'
import { i18n } from '@/i18n'
import { openLead } from '@/composables/ui'

// порядок — как в макете, остальные проекты — следом
const ORDER = ['khorezm-sewerage', 'syrdarya-water-supply', 'nukus-sewerage', 'kashkadarya-wwtp-concept', 'yangiyer-supervision', 'afd-masterplan']
const rank = (p) => { const i = ORDER.indexOf(p.slug); return i === -1 ? ORDER.length : i }
const projects = [...all].sort((a, b) => rank(a) - rank(b))

const uniq = (arr) => [...new Set(arr.filter(Boolean))]
const regions = uniq(projects.flatMap((p) => p.facets.regions))
const dirs = uniq(projects.map((p) => p.facets.dir))
const funds = uniq(projects.map((p) => p.facets.fund))

const region = ref('')
const dir = ref('')
const fund = ref('')
const q = ref('')
const reset = () => { region.value = ''; dir.value = ''; fund.value = ''; q.value = '' }

const filtered = computed(() => {
  const s = q.value.toLowerCase()
  return projects.filter((p) =>
    (!region.value || p.facets.regions.includes(region.value)) &&
    (!dir.value || p.facets.dir === dir.value) &&
    (!fund.value || p.facets.fund === fund.value) &&
    (!s || `${p.short || ''} ${p.title}`.toLowerCase().includes(s)),
  )
})

const PAGE = 6
const limit = ref(PAGE)
const visible = computed(() => filtered.value.slice(0, limit.value))
// при смене фильтров снова показываем первые 6
watch([region, dir, fund, q], () => { limit.value = PAGE })

const pad = (n) => String(n).padStart(2, '0')
// «06 проектов» — с правильным окончанием
const word = (n) => {
  if (i18n.locale === 'en') return n === 1 ? 'project' : 'projects'
  if (i18n.locale === 'uz') return 'loyiha'
  const a = n % 10
  const b = n % 100
  if (a === 1 && b !== 11) return 'проект'
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'проекта'
  return 'проектов'
}
</script>

<style scoped>
.prj { --grey: #6b788c; --hair: #e3e5e9; color: var(--deep-2); }

/* ---------- верх: крошки, заголовок, фильтры ---------- */
.prj-top { padding-top: calc(var(--header-h) + clamp(24px, 3.2vw, 62px)); }
.prj-crumbs { display: flex; gap: 12px; font-size: clamp(13px, 0.8vw, 15px); color: var(--grey); }
.prj-crumbs a { transition: color 0.3s; }
.prj-crumbs a:hover { color: var(--deep-2); }
.prj-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; margin-top: clamp(16px, 1.6vw, 28px); }
.prj-title { font-family: var(--font-head); font-size: var(--h-size); font-weight: 500; line-height: 1.05; letter-spacing: -0.03em; }
.prj-count { padding-bottom: 0.3em; font-size: clamp(15px, 1vw, 19px); color: #8a96a8; white-space: nowrap; }

.prj-filters { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(10px, 1vw, 18px); margin-top: clamp(28px, 2.6vw, 48px); position: relative; z-index: 5; }
.prj-search { display: flex; align-items: center; gap: 12px; height: clamp(48px, 3.35vw, 64px); padding: 0 clamp(14px, 1.35vw, 26px) 0 clamp(16px, 1.25vw, 24px); background: #f2fafe; border: 1px solid transparent; transition: border-color 0.3s; }
.prj-search:focus-within { border-color: var(--blue); }
.prj-search input { flex: 1; min-width: 0; height: 100%; border: 0; background: none; outline: none; font: inherit; font-size: clamp(14px, 0.95vw, 18px); color: var(--deep-2); }
.prj-search input::placeholder { color: var(--grey); }
.prj-search input::-webkit-search-cancel-button { cursor: pointer; }
.prj-search svg { flex: none; width: 22px; height: 22px; fill: none; stroke: var(--deep-2); stroke-width: 1.5; }
.prj-rule { display: block; height: 2px; margin-top: clamp(24px, 2.1vw, 40px); background: var(--blue); transform-origin: 0 50%; animation: ruleIn 1.2s var(--ease) 0.3s both; }
@keyframes ruleIn { from { transform: scaleX(0); } }

/* ---------- карточки ---------- */
.prj-list { padding-top: clamp(40px, 3.8vw, 72px); }
.prj-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(40px, 3.8vw, 72px) clamp(16px, 1.95vw, 38px); }
.prj-item { min-width: 0; }
.pcard { display: flex; flex-direction: column; height: 100%; }
.pcard__media { aspect-ratio: 575 / 300; overflow: hidden; background: var(--surface); border-bottom: 3px solid var(--blue); }
.pcard__media img { width: 100%; height: 100%; object-fit: cover; transition: transform 1.2s cubic-bezier(0.14, 0.83, 0.4, 1); }
.pcard:hover .pcard__media img { transform: scale(1.05); }
.pcard__panel { min-height: clamp(112px, 7.7vw, 147px); padding: clamp(24px, 2.8vw, 54px) clamp(18px, 1.45vw, 28px) clamp(20px, 1.7vw, 32px); background: var(--deep); }
.pcard__title { font-family: var(--font-head); font-size: clamp(17px, 1.15vw, 22px); font-weight: 500; line-height: 1.36; letter-spacing: -0.01em; color: var(--white); }
.pcard__foot { flex: 1; display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; padding: clamp(18px, 1.55vw, 30px) 0 0 clamp(18px, 1.45vw, 28px); }
.pcard__meta { margin: 0; display: grid; gap: clamp(6px, 0.55vw, 11px); font-size: clamp(13px, 0.85vw, 16px); line-height: 1.3; }
.pcard__meta div { display: grid; grid-template-columns: 10.4em minmax(0, 1fr); } /* «Финансирование» ≈ 9em + отступ */
.pcard__meta dt { color: #8a96a8; }
.pcard__meta dd { margin: 0; }
.pcard__more { flex: none; display: inline-flex; align-items: center; gap: 8px; font-size: clamp(13px, 0.85vw, 16px); line-height: 1.3; color: var(--blue); white-space: nowrap; }
.pcard__more svg, .prj-cta__link svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.5; transition: transform 0.4s var(--ease); }
.pcard:hover .pcard__more svg, .prj-cta__link:hover svg { transform: translate(2px, -2px); }

.prj-empty { padding: clamp(32px, 4vw, 64px) 0; display: flex; align-items: center; gap: 24px; flex-wrap: wrap; color: var(--grey); }
.prj-reset { padding: 0 0 2px; border-bottom: 1px solid currentColor; color: var(--blue); }
.prj-morewrap { display: flex; justify-content: center; margin-top: clamp(40px, 3.8vw, 72px); }
.prj-shown { margin-top: clamp(48px, 4.3vw, 82px); padding-top: clamp(24px, 2.4vw, 46px); border-top: 1px solid var(--hair); font-size: clamp(13px, 0.8vw, 15px); color: #8a96a8; }

.grid-enter-active, .grid-leave-active { transition: opacity 0.4s, transform 0.5s var(--ease-out); }
.grid-enter-from, .grid-leave-to { opacity: 0; transform: translateY(30px); }
.grid-leave-active { position: absolute; visibility: hidden; }
.grid-move { transition: transform 0.6s var(--ease-out); }

/* ---------- заявка и вакансии ---------- */
.prj-cta { padding: clamp(64px, 6.8vw, 130px) 0 clamp(80px, 9vw, 180px); }
.prj-cta__grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(16px, 1.95vw, 38px); }
.prj-cta__card { position: relative; display: flex; flex-direction: column; align-items: flex-start; min-height: clamp(200px, 12.5vw, 240px); padding: clamp(28px, 2.1vw, 40px) clamp(24px, 2.1vw, 40px); background: var(--deep); border-bottom: 4px solid var(--blue); color: var(--white); }
.prj-cta__ico { position: absolute; top: clamp(24px, 1.6vw, 30px); right: clamp(24px, 1.8vw, 34px); width: 40px; height: auto; fill: none; stroke: #7fb2d6; stroke-width: 1.5; }
.prj-cta__title { padding-right: 64px; font-family: var(--font-head); font-size: clamp(22px, 1.6vw, 30px); font-weight: 500; line-height: 1.25; letter-spacing: -0.015em; }
.prj-cta__text { margin-top: clamp(8px, 0.6vw, 12px); font-size: clamp(14px, 0.9vw, 17px); line-height: 1.5; color: #c4cad4; }
.prj-cta__link { margin-top: auto; padding-top: 28px; display: inline-flex; align-items: center; gap: 10px; font-size: clamp(13px, 0.8vw, 15px); color: #7fb2d6; transition: color 0.3s; }
.prj-cta__link:hover { color: var(--white); }

@media (max-width: 1100px) {
  .prj-filters { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .prj-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 700px) {
  .prj-filters, .prj-grid, .prj-cta__grid { grid-template-columns: 1fr; }
  .prj-head { align-items: baseline; }
}
</style>
