<template>
  <div>
    <PageHero
      :title="$t('page.services')"
      :text="$t('page.services.text')"
      :crumbs="[{ label: 'Услуги' }]"
    />

    <section class="section">
      <div class="container">
        <div class="sgrid">
          <router-link v-for="(s, i) in services" :key="s.slug" :to="`/services/${s.slug}`" class="scard" v-reveal :style="{ transitionDelay: `${(i % 3) * 80}ms` }" data-cursor>
            <div class="scard__top">
              <span class="mono scard__no">{{ s.no }}</span>
              <svg class="scard__arr" viewBox="0 0 18 18"><path d="M3 15L15 3M6 3h9v9" fill="none" stroke="currentColor" stroke-width="1.4" /></svg>
            </div>
            <div class="scard__draw">
              <ServiceDrawing :type="s.drawing" :delay="(i % 3) * 120" />
            </div>
            <h2 class="scard__title">{{ s.title }}</h2>
            <p class="scard__text muted">{{ s.short }}</p>
          </router-link>
        </div>
      </div>
    </section>

    <section class="section dark">
      <div class="container why">
        <h2 class="h2 why__title" v-reveal>{{ $t('page.why') }}</h2>
        <ol class="why__list">
          <li v-for="a in advantages" :key="a.no" class="why__row" v-reveal>
            <span class="why__no">{{ a.no }}</span>
            <h3 class="why__h">{{ a.title }}</h3>
            <p class="muted">{{ a.text }}</p>
          </li>
        </ol>
      </div>
    </section>
  </div>
</template>

<script setup>
import PageHero from '@/components/PageHero.vue'
import ServiceDrawing from '@/components/ServiceDrawing.vue'
import { services } from '@/data/services'
import { advantages } from '@/data/site'
</script>

<style scoped>
.sgrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--gap); }
.scard { position: relative; display: flex; flex-direction: column; gap: 16px; padding: 28px; background: var(--surface); border: 1px solid var(--line); border-radius: 0; transition: background 0.4s, border-color 0.4s; }
.scard:hover { background: var(--white); border-color: var(--cyan); }
.scard__top { display: flex; justify-content: space-between; align-items: center; }
.scard__no { color: var(--teal); }
.scard__arr { width: 18px; transition: transform 0.5s var(--ease); }
.scard:hover .scard__arr { transform: rotate(45deg); }
.scard__draw { width: 120px; margin: 4px 0; color: var(--navy); }
.scard__title { font-size: 19px; line-height: 1.3; letter-spacing: -0.01em; font-weight: 600; }
.scard__text { font-size: 15px; }

.why { display: grid; grid-template-columns: 1fr 2fr; gap: clamp(32px, 5vw, 80px); }
.why__title { max-width: 10ch; }
.why__list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line-dark); }
.why__row { display: grid; grid-template-columns: 130px 1fr 1.2fr; gap: 24px; align-items: baseline; padding: 28px 0; border-bottom: 1px solid var(--line-dark); }
.why__no { color: var(--cyan); font-size: 15px; }
.why__h { font-size: 20px; font-weight: 600; letter-spacing: -0.01em; line-height: 1.3; }
.why__row p { font-size: 15px; }

@media (max-width: 1080px) { .sgrid { grid-template-columns: 1fr 1fr; } .why { grid-template-columns: 1fr; } }
@media (max-width: 640px) { .sgrid { grid-template-columns: 1fr; } .why__row { grid-template-columns: 1fr; gap: 8px; } .scard { padding: 24px; } }
</style>
