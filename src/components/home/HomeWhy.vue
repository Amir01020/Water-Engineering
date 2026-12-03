<template>
  <!-- Почему выбирают нас: пять колонок между линиями + колонка с фото; наведение делает колонку активной -->
  <section class="hw section">
    <div class="container">
      <div class="hw-head">
        <h2 class="hw-title" v-reveal>{{ $t('h.why.title') }} <span>{{ $t('h.why.accent') }}</span></h2>
        <p class="hw-lead" v-reveal>{{ $t('h.why.text') }}</p>
      </div>

      <div class="hw-grid">
        <template v-for="(a, i) in advantages" :key="a.title">
          <div class="hw-cell" :class="{ 'is-on': active === i }" @mouseenter="active = i">
            <span class="hw-no">{{ String(i + 1).padStart(2, '0') }}</span>
            <div class="hw-body">
              <span class="hw-line" />
              <h3 class="hw-h">{{ a.title }}</h3>
              <p class="hw-p">{{ a.text }}</p>
            </div>
          </div>
          <div v-if="i === 0" class="hw-photo" v-reveal="'fade'">
            <img :src="photo" alt="Инженеры на площадке" loading="lazy" @error="photo = '/images/projects/yangiyer-supervision.jpg'" />
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { advantages } from '@/data/site'

const active = ref(0)
const photo = ref('/images/gen/why-engineers-site.jpg')
</script>

<style scoped>
.hw-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 40px; flex-wrap: wrap; margin-bottom: clamp(40px, 5vw, 72px); }
.hw-title { font-size: clamp(40px, 5vw, 80px); font-weight: 400; letter-spacing: -0.04em; line-height: 1; }
.hw-title span { color: var(--cyan); }
.hw-lead { max-width: 34ch; color: var(--ink-2); font-size: 16px; line-height: 1.6; }

.hw-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); min-height: clamp(420px, 34vw, 560px); }
.hw-cell { position: relative; display: flex; flex-direction: column; justify-content: space-between; padding: 36px 22px 32px; border-left: 1px solid var(--line); cursor: default; transition: background 0.5s; }
.hw-cell:first-child { border-left: 0; padding-left: 4px; }
.hw-photo + .hw-cell { border-left: 0; }
.hw-no { font-size: clamp(44px, 4.2vw, 72px); font-weight: 400; letter-spacing: -0.04em; line-height: 1; color: #c3cad0; transition: color 0.5s; }
.hw-line { display: block; width: 24px; height: 1px; background: var(--line-strong); margin-bottom: 18px; transition: width 0.5s var(--ease), background 0.5s; }
.hw-h { font-size: 18px; font-weight: 500; line-height: 1.3; letter-spacing: -0.01em; margin-bottom: 12px; }
.hw-p { font-size: 14px; line-height: 1.55; color: var(--ink-2); }
.hw-cell.is-on .hw-no { color: var(--cyan); }
.hw-cell.is-on .hw-line { width: 36px; height: 2px; background: var(--cyan); }
.hw-photo { overflow: hidden; }
.hw-photo img { width: 100%; height: 100%; object-fit: cover; }

@media (max-width: 1000px) {
  .hw-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); min-height: 0; }
  .hw-cell { min-height: 240px; border-top: 1px solid var(--line); }
  .hw-cell:nth-child(odd) { border-left: 0; padding-left: 4px; }
  .hw-photo { grid-column: 1 / -1; grid-row: 1; aspect-ratio: 16 / 9; }
}
@media (max-width: 560px) {
  .hw-grid { grid-template-columns: 1fr; }
  .hw-cell { border-left: 0; padding-left: 4px; min-height: 0; gap: 28px; }
}
</style>
