<template>
  <!-- Партнёры: заголовок в два тона, крупный счётчик, сетка логотипов 4 в ряд -->
  <section class="hpt section">
    <div class="container">
      <div class="hpt-head">
        <h2 class="hpt-title" v-reveal>
          <span class="split-line"><span>{{ $t('h.prt.title1') }}</span></span>
          <span class="split-line"><span class="hpt-grey">{{ $t('h.prt.title2') }}</span></span>
        </h2>
        <div class="hpt-count" v-reveal>
          <strong>{{ String(partners.length).padStart(2, '0') }}</strong>
          <span>{{ $t('h.prt.count') }}</span>
        </div>
      </div>

      <ul class="hpt-grid">
        <li v-for="(p, i) in partners" :key="p.name" class="hpt-logo" v-reveal="'fade'" :style="{ transitionDelay: `${i * 60}ms` }">
          <img :src="p.logo" :alt="p.name" loading="lazy" />
        </li>
      </ul>

      <div class="hpt-foot">
        <button class="hpt-join" @click="openLead('Стать партнёром')">
          <span>{{ $t('h.prt.join') }}</span>
          <i><svg viewBox="0 0 18 18"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.4" /></svg></i>
        </button>
        <p class="hpt-hint">{{ $t('h.prt.hint') }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { partners } from '@/data/team'
import { openLead } from '@/composables/ui'
</script>

<style scoped>
.hpt { background: var(--surface); }
.hpt-head { display: flex; justify-content: space-between; align-items: center; gap: 40px; flex-wrap: wrap; margin-bottom: clamp(48px, 6vw, 96px); }
.hpt-title { font-size: clamp(40px, 5vw, 80px); font-weight: 400; letter-spacing: -0.04em; line-height: 1.02; }
.hpt-grey { color: #a3abb1; }
.hpt-count { display: flex; align-items: center; gap: 24px; }
.hpt-count strong { font-size: clamp(56px, 6vw, 96px); font-weight: 300; letter-spacing: -0.04em; line-height: 1; }
.hpt-count span { max-width: 26ch; font-size: 14px; line-height: 1.5; color: var(--ink-2); }

.hpt-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: clamp(40px, 5vw, 72px); }
.hpt-logo { height: 90px; display: grid; place-items: center; padding: 0 24px; }
.hpt-logo img { max-height: 64px; max-width: 190px; width: auto; object-fit: contain; filter: grayscale(1); opacity: 0.6; mix-blend-mode: multiply; transition: filter 0.4s, opacity 0.4s; }
.hpt-logo:hover img { filter: none; opacity: 1; }

.hpt-foot { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; margin-top: clamp(48px, 6vw, 88px); }
.hpt-join { display: inline-flex; align-items: center; gap: 14px; font-size: 16px; }
.hpt-join span { border-bottom: 1px solid currentColor; padding-bottom: 3px; }
.hpt-join i { width: 36px; height: 36px; border-radius: 50%; background: #e3e7ea; display: grid; place-items: center; transition: background 0.3s, color 0.3s, transform 0.4s var(--ease); }
.hpt-join i svg { width: 14px; }
.hpt-join:hover i { background: var(--navy); color: var(--white); transform: translateX(4px); }
.hpt-hint { font-size: 12px; color: var(--ink-3); }

@media (max-width: 760px) {
  .hpt-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
