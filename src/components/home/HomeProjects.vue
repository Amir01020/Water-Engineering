<template>
  <!-- Проекты по макету «03 Наши проекты»: заголовок с линией, два ряда — большой проект и два маленьких
       (во втором ряду зеркально). Сетка ровная: 4 одинаковые колонки, большой занимает две,
       фото в ряду одной высоты. -->
  <section class="hp section">
    <div class="container">
      <div class="hp-head">
        <h2 class="hp-title" v-reveal>{{ $t('home.projects') }}</h2>
      </div>

      <div v-for="(row, r) in rows" :key="r" class="hp-row">
        <router-link
          v-for="c in row"
          :key="c.p.slug"
          :to="`/projects/${c.p.slug}`"
          class="pt"
          :class="{ 'pt--big': c.big }"
          v-reveal="'fade'"
        >
          <div class="pt__media">
            <img :src="c.p.cover || c.p.image" :alt="c.p.title" loading="lazy" />
          </div>
          <h3 class="pt__title">{{ c.p.short || c.p.title }}</h3>
          <p class="pt__meta"><span v-for="t in c.p.tags" :key="t">{{ t }}</span></p>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { projects } from '@/data/projects'

const pick = (slug, big = false) => ({ p: projects.find((x) => x.slug === slug), big })
// порядок и раскладка — как в макете
const rows = [
  [pick('syrdarya-water-supply', true), pick('nukus-sewerage'), pick('kashkadarya-wwtp-concept')],
  [pick('yangiyer-supervision'), pick('afd-masterplan'), pick('khorezm-sewerage', true)],
]
</script>

<style scoped>
.hp-head { position: relative; padding-bottom: clamp(20px, 2vw, 28px); margin-bottom: clamp(28px, 2.5vw, 48px); }
/* линия под заголовком: ждёт касания путеводной линии и расходится из точки касания */
.hp-head::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: #dcdfe4;
  transform-origin: var(--ox, 50%) 50%; transition: transform 1.1s var(--ease); }
.hp-head.ln-wait::after { transform: scaleX(0); }
.hp-head.ln-wait.is-drawn::after { transform: scaleX(1); }
.hp-title { font-size: var(--h-size); font-weight: 500; letter-spacing: -0.03em; line-height: 1.05; color: var(--deep-2); }

/* ряд — 4 равные колонки, большой проект на две. Высота фото считается от ширины колонки (4 : 5),
   поэтому у большого и маленьких она одинаковая */
.hp-row { --g: clamp(12px, 1.25vw, 24px); --col: calc((100cqw - 3 * var(--g)) / 4); container-type: inline-size;
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0 var(--g); align-items: start; }
.hp-row + .hp-row { margin-top: clamp(40px, 3.4vw, 64px); }
.pt--big { grid-column: span 2; }

.pt { display: flex; flex-direction: column; min-width: 0; }
.pt__media { height: calc(var(--col) * 1.25); overflow: hidden; background: var(--surface); }
.pt__media img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.02); transition: transform 1.2s cubic-bezier(0.14, 0.83, 0.4, 1); }
.pt:hover .pt__media img { transform: scale(1.07); }
.pt__title { margin-top: clamp(14px, 1.1vw, 20px); font-size: clamp(16px, 1.05vw, 20px); font-weight: 500; line-height: 1.4; letter-spacing: -0.01em; color: var(--deep-2); transition: color 0.3s; }
.pt:hover .pt__title { color: var(--blue); }
.pt__meta { margin-top: 6px; font-size: clamp(12px, 0.75vw, 14px); line-height: 1.5; color: #6b788c; }
.pt__meta span + span::before { content: '·'; margin: 0 6px; }

/* планшет: две колонки, большой проект — во всю ширину */
@media (max-width: 900px) {
  .hp-row { --col: calc((100cqw - var(--g)) / 2); grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 32px; }
  .pt__media { height: calc(var(--col) * 1.1); }
}
@media (max-width: 560px) {
  .hp-row { grid-template-columns: 1fr; }
  .pt--big { grid-column: auto; }
  .pt__media { height: auto; aspect-ratio: 4 / 3; }
}
</style>
