<template>
  <!-- Страница «Карьера» по макету «Карьера.pdf».
       По просьбе клиента блок «Как мы нанимаем» стоит выше «Открытых вакансий». -->
  <div class="car">
    <!-- ============ Первый экран: фото команды, заголовок и подводка ============ -->
    <section class="car-hero dark">
      <div class="car-hero__bg" aria-hidden="true">
        <img src="/images/career/hero.jpg" alt="" />
      </div>
      <div class="container car-hero__in">
        <nav class="crumbs car-hero__crumbs">
          <router-link to="/">{{ $t('nav.home') }}</router-link>
          <span aria-hidden="true">/</span>
          <span>{{ $t('nav.career') }}</span>
        </nav>
        <div class="car-hero__foot">
          <h1 class="car-hero__title">
            <span class="split-line is-in"><span>{{ $t('nav.career') }}</span></span>
          </h1>
          <i class="car-hero__rule" aria-hidden="true" />
          <p class="car-hero__text">Ищем инженеров, которым важно, как&nbsp;их решение будет работать через 20 лет.</p>
        </div>
      </div>
    </section>

    <!-- ============ Почему с нами интересно работать ============ -->
    <section class="car-why">
      <div class="container">
        <div class="car-head">
          <h2 class="car-h" v-reveal>
            <span class="split-line"><span>Почему с нами</span></span>
            <span class="split-line"><span class="car-h__accent" style="transition-delay: 90ms">интересно работать</span></span>
          </h2>
          <p class="car-head__text" v-reveal>В Water Engineering-Pro сотрудники участвуют в проектах водоснабжения, канализации и очистки сточных вод на разных этапах: от подготовки ТЭО и проектирования до надзора за строительством. Они работают вместе с местными и международными экспертами разных специальностей, перенимают их опыт и развивают практические навыки как в проектной работе, так и на строительных объектах.</p>
        </div>
        <ul class="car-perks" v-reveal="'perks'">
          <li
            v-for="(p, i) in perks"
            :key="p.title"
            class="car-perk"
            :class="{ 'is-on': perk === i }"
            :style="{ '--i': i }"
            tabindex="0"
            @mouseenter="perk = i"
            @focusin="perk = i"
          >
            <span class="car-perk__no">{{ pad(i + 1) }}</span>
            <h3 class="car-perk__title">{{ p.title }}</h3>
            <p class="car-perk__text">{{ p.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ Как мы нанимаем (выше вакансий — правка клиента) ============ -->
    <section class="car-hire">
      <div class="container">
        <h2 class="car-h car-hire__title" v-reveal>Как мы нанимаем</h2>
        <!-- шкала заполняется по мере прокрутки; точка шага загорается, когда заливка до неё дошла -->
        <ol ref="stepsEl" class="car-steps" :style="{ '--p': hireP }">
          <li
            v-for="(s, i) in hiring"
            :key="s.title"
            class="car-step"
            :class="{ 'is-lit': lit[i] }"
            :style="{ '--i': i, '--f': stepF[i] || 0 }"
          >
            <i class="car-step__dot" aria-hidden="true" />
            <span class="car-step__no">{{ pad(i + 1) }}</span>
            <h3 class="car-step__title">{{ s.title }}</h3>
            <p class="car-step__text">{{ s.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============ Открытые вакансии: фильтр и таблица ============ -->
    <section id="vacancies" class="car-vac">
      <div class="container">
        <h2 class="car-h" v-reveal>Открытые вакансии</h2>

        <div class="car-chips" role="group" aria-label="Направление">
          <button
            v-for="c in cats"
            :key="c.v"
            type="button"
            class="car-chip"
            :class="{ 'is-on': cat === c.v }"
            :aria-pressed="cat === c.v"
            @click="cat = c.v"
          >{{ c.l }}</button>
        </div>

        <div class="car-table">
          <div class="car-row car-row--head" aria-hidden="true">
            <span>Вакансия</span><span>Отдел</span><span>Формат</span><span>Город</span><span />
          </div>

          <!-- строка ведёт на страницу вакансии с описанием и формой отклика -->
          <TransitionGroup name="vlist" tag="ul" class="car-list">
            <li v-for="v in filtered" :key="v.id" class="car-item">
              <VacancyRow :v="v" />
            </li>
          </TransitionGroup>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { vacancies, vacancyCats, perks, hiring } from '@/data/vacancies'
import VacancyRow from '@/components/VacancyRow.vue'

const pad = (n) => String(n).padStart(2, '0')

const perk = ref(0)

// ---------- «Как мы нанимаем»: заполнение шкалы при прокрутке ----------
// Начинает заполняться, когда линия на 85% высоты экрана, и заполнена к 35% (как шкалы на «О компании»).
// На компьютере линия общая (--p); на планшете и телефоне у каждого шага своя (--f).
const stepsEl = ref(null)
const hireP = ref(0)
const stepF = ref([])
const lit = ref([])
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const fill = (top) => {
  if (still) return 1
  const vh = window.innerHeight
  return Math.min(1, Math.max(0, (vh * 0.85 - top) / (vh * 0.5)))
}
const updateHire = () => {
  const ol = stepsEl.value
  if (!ol) return
  const items = [...ol.children]
  const box = ol.getBoundingClientRect()
  const shared = getComputedStyle(ol, '::before').display !== 'none' // общая линия видна только на широком экране
  if (shared) {
    const p = fill(box.top)
    hireP.value = p
    stepF.value = []
    // точка i загорается, когда заливка дошла до её левого края
    lit.value = items.map((li) => p > 0 && p * box.width >= li.getBoundingClientRect().left - box.left - 0.5)
  } else {
    hireP.value = 0
    stepF.value = items.map((li) => fill(li.getBoundingClientRect().top))
    lit.value = stepF.value.map((f) => f > 0)
  }
}
let raf
const onHireScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(updateHire) }
onMounted(() => {
  updateHire()
  window.addEventListener('scroll', onHireScroll, { passive: true })
  window.addEventListener('resize', onHireScroll)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onHireScroll)
  window.removeEventListener('resize', onHireScroll)
  cancelAnimationFrame(raf)
})

// ---------- фильтр вакансий ----------
const cats = [{ v: '', l: 'Все' }, ...vacancyCats.map((c) => ({ v: c, l: c }))]
const cat = ref('')
const filtered = computed(() => (cat.value ? vacancies.filter((v) => v.cat === cat.value) : vacancies))
</script>

<style scoped>
.car {
  --grey: #6b788c;
  --hair: #e3e5e9;
  --accent: #438bb6;
  --sp: clamp(80px, 8.4vw, 160px);
}
.car-h { font-family: var(--font-head); font-size: var(--h-size); font-weight: 500; letter-spacing: -0.03em; line-height: 1.08; color: var(--deep-2); }
.car-h__accent { color: var(--accent); }

/* ---------- Первый экран ---------- */
.car-hero.dark { position: relative; background: var(--deep); padding-bottom: clamp(28px, 2.8vw, 53px); overflow: hidden; }
.car-hero__bg { position: absolute; inset: 0 0 clamp(28px, 2.8vw, 53px); overflow: hidden; }
.car-hero__bg img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; animation: heroZoom 2.4s var(--ease-out) both; }
.car-hero__bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(19, 33, 61, 0.55) 0%, rgba(19, 33, 61, 0.42) 45%, rgba(19, 33, 61, 0.82) 100%); }
@keyframes heroZoom { from { transform: scale(1.1); } }
.car-hero__in { position: relative; display: flex; flex-direction: column; justify-content: space-between; min-height: clamp(520px, 45.8vw, 880px); padding-top: calc(var(--header-h) + clamp(80px, 12vw, 230px)); padding-bottom: clamp(32px, 2.8vw, 54px); }
.car-hero__crumbs { color: rgba(255, 255, 255, 0.72); font-size: clamp(12px, 0.75vw, 15px); }
.car-hero__crumbs a:hover { color: var(--white); }
.car-hero__foot { display: grid; grid-template-columns: 1fr auto; margin-top: clamp(48px, 6vw, 120px); }
.car-hero__title { grid-column: 1 / -1; font-size: clamp(52px, 6.1vw, 118px); font-weight: 500; letter-spacing: -0.04em; line-height: 1; color: var(--white); padding-bottom: clamp(8px, 0.6vw, 12px); }
.car-hero__title .split-line > span { animation: titleUp 1.1s var(--ease-out) 0.3s both; transform: none; }
@keyframes titleUp { from { transform: translateY(105%); } }
.car-hero__rule { grid-column: 1 / -1; height: 1px; background: rgba(255, 255, 255, 0.3); transform-origin: left; animation: ruleIn 1.4s var(--ease) 0.5s both; }
@keyframes ruleIn { from { transform: scaleX(0); } }
.car-hero__text { grid-column: 2; max-width: 22em; margin-top: clamp(14px, 1.2vw, 22px); font-size: clamp(16px, 1.25vw, 24px); line-height: 1.45; color: var(--white); }

/* ---------- Почему с нами ---------- */
.car-why { padding: var(--sp) 0 0; }
.car-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 40px; margin-bottom: clamp(48px, 5.3vw, 102px); }
.car-head__text { max-width: 25em; margin-top: 0.4em; font-size: clamp(15px, 1.05vw, 20px); line-height: 1.6; color: var(--grey); }
.car-perks { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid var(--hair); border-bottom: 1px solid var(--hair); }
.car-perk { display: flex; flex-direction: column; min-height: clamp(240px, 18.8vw, 360px); padding: clamp(24px, 2.2vw, 42px) clamp(20px, 1.8vw, 36px) clamp(24px, 1.6vw, 30px); border-left: 1px solid var(--hair); outline: none; cursor: default; }
.car-perk:first-child { padding-left: 0; border-left: 0; }
.car-perk__no { font-size: clamp(44px, 4.3vw, 82px); font-weight: 400; letter-spacing: -0.04em; line-height: 1; color: #c5ced9; transition: color 0.45s; }
.car-perk.is-on .car-perk__no { color: var(--blue); }
.car-perk__title { margin-top: auto; padding-top: 32px; font-size: clamp(17px, 1.3vw, 25px); font-weight: 500; letter-spacing: -0.01em; line-height: 1.3; color: var(--deep-2); }
.car-perk__text { margin-top: clamp(10px, 0.9vw, 16px); max-width: 21em; min-height: 3.2em; font-size: clamp(13px, 0.9vw, 17px); line-height: 1.55; color: var(--grey); }
/* карточки появляются по очереди */
.car-perks.rv .car-perk { opacity: 0; transform: translateY(30px); transition: opacity 0.9s var(--ease-out), transform 1s var(--ease-out); transition-delay: calc(var(--i) * 90ms); }
.car-perks.is-in .car-perk { opacity: 1; transform: none; }

/* ---------- Как мы нанимаем ---------- */
.car-hire { padding: var(--sp) 0; }
.car-hire__title { margin-bottom: clamp(44px, 5vw, 96px); }
.car-steps { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0 clamp(20px, 2vw, 40px); }
/* общая линия: серая подложка и синяя заливка, длина которой зависит от прокрутки (--p) */
.car-steps::before, .car-steps::after { content: ''; position: absolute; left: 0; right: 0; top: 3px; height: 1px; background: #dfe4ea; }
.car-steps::after { top: 2.5px; height: 2px; background: var(--blue); transform: scaleX(var(--p, 0)); transform-origin: 0 50%; transition: transform 0.15s linear; }
.car-step { position: relative; display: flex; flex-direction: column; }
/* точка: серая, пока заливка не дошла, затем синяя с кольцом-«пингом» */
.car-step__dot { position: relative; z-index: 1; width: 7px; height: 7px; border-radius: 50%; background: #c5ced9; transition: background-color 0.3s, transform 0.5s var(--ease-out); }
.car-step__dot::after { content: ''; position: absolute; left: -5px; top: -5px; width: 17px; height: 17px; border-radius: 50%; border: 1px solid var(--blue); opacity: 0; }
.car-step.is-lit .car-step__dot { background: var(--blue); transform: scale(1.15); }
.car-step.is-lit .car-step__dot::after { animation: dotPing 1.4s var(--ease-out) both; }
@keyframes dotPing { 0% { opacity: 0.8; transform: scale(0.4); } 100% { opacity: 0; transform: scale(1.6); } }
/* текст шага появляется вместе с его точкой */
.car-step__no, .car-step__title, .car-step__text { opacity: 0; transform: translateY(16px); transition: opacity 0.8s var(--ease-out), transform 0.9s var(--ease-out); }
.car-step__title { transition-delay: 0.08s; }
.car-step__text { transition-delay: 0.16s; }
.car-step.is-lit .car-step__no, .car-step.is-lit .car-step__title, .car-step.is-lit .car-step__text { opacity: 1; transform: none; }
.car-step__no { margin-top: clamp(26px, 2.3vw, 44px); font-size: clamp(12px, 0.75vw, 15px); font-weight: 500; color: var(--blue); }
.car-step__title { margin-top: clamp(12px, 1.1vw, 20px); font-size: clamp(18px, 1.35vw, 26px); font-weight: 500; letter-spacing: -0.01em; line-height: 1.25; color: var(--deep-2); }
.car-step__text { margin-top: clamp(8px, 0.7vw, 12px); max-width: 21em; font-size: clamp(13px, 0.9vw, 17px); line-height: 1.55; color: var(--grey); }

/* ---------- Открытые вакансии ---------- */
.car-vac { padding: clamp(72px, 7.3vw, 140px) 0 clamp(72px, 7.3vw, 140px); background: #f3f3f4; }
.car-chips { display: flex; flex-wrap: wrap; gap: clamp(10px, 1.2vw, 22px); margin-top: clamp(28px, 2.6vw, 50px); }
.car-chip { height: clamp(36px, 2.4vw, 46px); padding: 0 clamp(14px, 1.1vw, 21px); border: 1px solid #c9ced6; background: #f7f7f8; font-size: clamp(13px, 0.85vw, 16px); font-weight: 500; color: var(--deep-2); box-shadow: 0 1px 2px rgba(19, 33, 61, 0.06); transition: background 0.3s, color 0.3s, border-color 0.3s; }
.car-chip:hover { border-color: var(--deep-2); }
.car-chip.is-on { background: var(--deep-2); border-color: var(--deep-2); color: var(--white); }

.car-table { margin-top: clamp(32px, 2.9vw, 56px); }
.car-list { list-style: none; margin: 0; padding: 0; position: relative; }
.car-row--head { display: grid; grid-template-columns: var(--vrow-cols); gap: 0 16px; padding-bottom: clamp(14px, 1.3vw, 24px); font-size: clamp(11px, 0.7vw, 13px); font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: var(--grey); }
.car-item { position: relative; border-bottom: 1px solid #d9dce1; }
.car-list > .car-item:first-child { border-top: 1px solid #d9dce1; }

/* смена фильтра */
.vlist-enter-active, .vlist-leave-active { transition: opacity 0.4s, transform 0.5s var(--ease-out); }
.vlist-enter-from, .vlist-leave-to { opacity: 0; transform: translateY(12px); }
.vlist-leave-active { position: absolute; left: 0; right: 0; }
.vlist-move { transition: transform 0.5s var(--ease); }

/* ---------- Планшет ---------- */
@media (max-width: 1000px) {
  .car-head { flex-direction: column; gap: 20px; }
  .car-perks { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .car-perk:nth-child(3) { padding-left: 0; border-left: 0; }
  .car-perk:nth-child(n + 3) { border-top: 1px solid var(--hair); }
  .car-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 48px; }
  .car-steps::before, .car-steps::after { display: none; }
  /* у каждого шага своя линия сверху, заливка — по его положению (--f) */
  .car-step::before, .car-step::after { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 1px; background: #dfe4ea; }
  .car-step::after { top: -0.5px; height: 2px; background: var(--blue); transform: scaleX(var(--f, 0)); transform-origin: 0 50%; transition: transform 0.15s linear; }
  .car-step__dot { margin-top: -3px; }
}
/* ---------- Телефон ---------- */
@media (max-width: 700px) {
  .car-hero__foot { grid-template-columns: 1fr; }
  .car-hero__text { grid-column: 1; }
  .car-perks { grid-template-columns: 1fr; }
  .car-perk, .car-perk:nth-child(3) { min-height: 0; padding: 24px 0; border-left: 0; }
  .car-perk + .car-perk { border-top: 1px solid var(--hair); }
  .car-perk__title { padding-top: 20px; }
  .car-perk__text { min-height: 0; }
  .car-steps { grid-template-columns: 1fr; row-gap: 36px; }
  .car-row--head { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .car-hero__bg img, .car-hero__title .split-line > span, .car-hero__rule { animation: none; }
}
</style>
