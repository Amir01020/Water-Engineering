<template>
  <div>
    <PageHero
      :title="$t('page.contacts')"
      :text="$t('page.contacts.text')"
      :crumbs="[{ label: 'Контакты' }]"
    />

    <section class="section">
      <div class="container ct">
        <div class="ct__info">
          <div class="ct__block" v-reveal>
            <p class="mono ct__k">Телефон</p>
            <a :href="site.phoneHref" class="ct__big">{{ site.phone }}</a>
          </div>
          <div class="ct__block" v-reveal>
            <p class="mono ct__k">E-mail</p>
            <a :href="`mailto:${site.email}`" class="ct__v">{{ site.email }}</a>
          </div>
          <div class="ct__block" v-reveal>
            <p class="mono ct__k">Адрес</p>
            <p class="ct__v">{{ site.address }}</p>
            <p class="muted">{{ site.landmark }}</p>
            <a :href="site.mapUrl" target="_blank" rel="noopener" class="link-line ct__route">Построить маршрут</a>
          </div>
          <div class="ct__block" v-reveal>
            <p class="mono ct__k">Режим работы</p>
            <p class="ct__v">{{ site.hours }}</p>
          </div>
          <div class="ct__block" v-reveal>
            <p class="mono ct__k">Соцсети</p>
            <div class="ct__soc"><a v-for="s in site.socials" :key="s.name" :href="s.href" target="_blank" rel="noopener" class="tag">{{ s.name }}</a></div>
          </div>
        </div>

        <div class="ct__form">
          <p class="sec-no">Заявка</p>
          <h2 class="h3 ct__title">Опишите задачу — подготовим предложение</h2>
          <LeadForm source="Страница контактов" />
        </div>
      </div>
    </section>

    <!-- схема проезда в стиле генплана -->
    <section class="map dark">
      <svg class="map__svg" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" v-draw="{ duration: 1800, stagger: 50 }" aria-hidden="true">
        <path d="M0 260H1200" class="road" />
        <path d="M0 300H1200" class="road" />
        <path d="M520 0V500" class="road" />
        <path d="M560 0V500" class="road" />
        <path d="M0 120C200 140 360 90 520 110" class="street" />
        <path d="M560 380C760 360 940 420 1200 400" class="street" />
        <path d="M820 0V260M820 300V500" class="street" />
        <path d="M260 300V500M260 0V260" class="street" />
        <rect x="600" y="160" width="160" height="80" class="bld" />
        <rect x="610" y="320" width="90" height="120" class="bld" />
        <rect x="340" y="150" width="140" height="90" class="bld" />
        <rect x="320" y="330" width="160" height="110" class="bld" />
        <rect x="880" y="150" width="200" height="90" class="bld" />
        <rect x="120" y="160" width="100" height="80" class="bld" />
        <circle cx="680" cy="200" r="26" class="pin" />
        <circle cx="680" cy="200" r="6" class="pin" />
        <path d="M680 174V120H820" class="leader" />
      </svg>
      <div class="map__label">
        <span class="mono">Water Engineering-Pro</span>
        <strong>{{ site.address }}</strong>
      </div>
      <a :href="site.mapUrl" target="_blank" rel="noopener" class="btn btn--cyan map__btn">Открыть в Яндекс Картах</a>
    </section>
  </div>
</template>

<script setup>
import PageHero from '@/components/PageHero.vue'
import LeadForm from '@/components/LeadForm.vue'
import { site } from '@/data/site'
</script>

<style scoped>
.ct { display: grid; grid-template-columns: 1fr 1.4fr; gap: clamp(40px, 7vw, 120px); }
.ct__info { display: flex; flex-direction: column; }
.ct__block { padding: 20px 24px; margin-bottom: 8px; background: var(--surface); border: 1px solid var(--line); border-radius: 0; display: flex; flex-direction: column; gap: 6px; align-items: flex-start; }
.ct__k { color: var(--ink-3); margin-bottom: 2px; }
.ct__big { font-size: clamp(24px, 2.4vw, 34px); font-weight: 500; letter-spacing: -0.03em; }
.ct__v { font-size: 20px; }
.ct__route { margin-top: 10px; }
.ct__soc { display: flex; gap: 8px; }
.ct__form { display: flex; flex-direction: column; gap: 20px; padding: clamp(28px, 4vw, 48px); background: var(--surface); border: 1px solid var(--line); border-radius: 0; align-self: start; }
.ct__title { margin-bottom: 8px; }

.map { position: relative; height: clamp(340px, 40vw, 500px); overflow: hidden; margin-bottom: var(--gap) !important; }
.map__svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.map__svg * { fill: none; vector-effect: non-scaling-stroke; }
.map__svg .road { stroke: rgba(247,248,250,.45); stroke-width: 1.4; }
.map__svg .street { stroke: rgba(247,248,250,.22); stroke-width: 1; }
.map__svg .bld { stroke: rgba(247,248,250,.35); stroke-width: 1; }
.map__svg .pin { stroke: var(--cyan); stroke-width: 2; }
.map__svg .leader { stroke: var(--cyan); stroke-width: 1; }
.map__label { position: absolute; left: calc(56.6% + 120px); top: calc(24% - 24px); background: var(--navy); border: 1px solid var(--cyan); border-radius: 0; padding: 14px 18px; display: flex; flex-direction: column; gap: 6px; color: var(--paper); }
.map__label .mono { color: var(--cyan); font-size: 13px; }
.map__label strong { font-weight: 500; }
.map__coords { opacity: .7; }
.map__btn { position: absolute; left: var(--gutter); bottom: var(--gutter); }
@media (max-width: 900px) {
  .ct { grid-template-columns: 1fr; }
  .map__label { left: var(--gutter); top: var(--gutter); }
}
</style>
