<template>
  <!-- Проекты: три колонки со сдвигом, номер в белом квадрате, мета и заголовок со стрелкой -->
  <section class="hp section">
    <div class="container">
      <div class="hp-head">
        <h2 class="hp-title" v-reveal>{{ $t('home.projects') }}</h2>
        <router-link to="/projects" class="hp-all">
          {{ $t('h.prj.all') }} ({{ String(projects.length).padStart(2, '0') }})
          <svg viewBox="0 0 18 18"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.4" /></svg>
        </router-link>
      </div>

      <div class="hp-cols">
        <div v-for="(col, c) in cols" :key="c" class="hp-col" :class="`hp-col--${c}`">
          <router-link v-for="p in col" :key="p.slug" :to="`/projects/${p.slug}`" class="pj" :style="{ order: p.idx }" v-reveal="'fade'">
            <div class="pj__media">
              <img :src="p.image" :alt="p.title" loading="lazy" />
              <span class="pj__no">{{ p.idx }}</span>
            </div>
            <p class="pj__meta">{{ shortRegion(p.region) }} <i>·</i> {{ p.categories[0] }}</p>
            <div class="pj__row">
              <h3 class="pj__title">{{ p.title }}</h3>
              <svg class="pj__arr" viewBox="0 0 18 18"><path d="M5 13L13 5M6 5h7v7" fill="none" stroke="currentColor" stroke-width="1.3" /></svg>
            </div>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { projects } from '@/data/projects'

const list = projects.slice(0, 6).map((p, i) => ({ ...p, idx: String(i + 1).padStart(2, '0') }))
// раскладка как в макете: 01,04 | 02,05 | 03,06
const cols = computed(() => [0, 1, 2].map((c) => list.filter((_, i) => i % 3 === c)))
const shortRegion = (r) => r.replace(' область', ' обл.').replace('Республика ', '').replace(' области', '')
</script>

<style scoped>
.hp-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; padding-bottom: clamp(28px, 3vw, 44px); border-bottom: 1px solid var(--line); margin-bottom: clamp(40px, 4vw, 56px); }
.hp-title { font-size: clamp(40px, 5vw, 80px); font-weight: 400; letter-spacing: -0.04em; line-height: 1; }
.hp-all { white-space: nowrap; display: inline-flex; align-items: center; gap: 12px; font-size: 15px; font-weight: 500; }
.hp-all svg { width: 16px; transition: transform 0.4s var(--ease); }
.hp-all:hover svg { transform: translateX(4px); }

.hp-cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(20px, 2.4vw, 36px); align-items: start; }
.hp-col { display: flex; flex-direction: column; gap: clamp(40px, 4vw, 64px); }
.hp-col--1 { margin-top: clamp(80px, 9vw, 140px); }
.hp-col--2 { margin-top: clamp(40px, 4.5vw, 70px); }

.pj { display: flex; flex-direction: column; }
.pj__media { position: relative; aspect-ratio: 13 / 10; overflow: hidden; background: var(--surface); }
.pj__media img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.04); transition: transform 1.2s var(--ease-out), filter 0.6s; filter: saturate(0.85); }
.pj:hover .pj__media img { transform: scale(1.09); filter: none; }
.pj__no { position: absolute; left: 0; top: 0; width: 46px; height: 46px; display: grid; place-items: center; background: var(--white); font-size: 13px; }
.pj__meta {
  margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--line);
  font-size: 11.5px; letter-spacing: 0.06em; text-transform: uppercase; color: #2a8c99;
}
.pj__meta i { font-style: normal; margin: 0 6px; color: var(--ink-3); }
.pj__row { margin-top: 10px; display: flex; justify-content: space-between; gap: 16px; }
.pj__title { font-size: clamp(17px, 1.3vw, 20px); font-weight: 500; line-height: 1.35; letter-spacing: -0.01em; }
.pj__arr { flex: none; width: 18px; height: 18px; margin-top: 4px; transition: transform 0.4s var(--ease); }
.pj:hover .pj__arr { transform: translate(3px, -3px); }

@media (max-width: 900px) {
  .hp-cols { grid-template-columns: 1fr 1fr; }
  .hp-col--2 { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: inherit; margin-top: 0; }
}
@media (max-width: 600px) {
  .hp-cols { display: flex; flex-direction: column; gap: 48px; }
  .hp-col, .hp-col--2 { display: contents; }
}
</style>
