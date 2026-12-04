<template>
  <!-- Партнёры по макету «07 Партнеры»: заголовок слева, описание справа,
       ниже — ряд логотипов в ячейках между двумя линиями во всю ширину -->
  <section class="prt">
    <div class="container prt__head">
      <h2 class="prt__title" v-reveal>{{ $t('prt.title') }}</h2>
      <p class="prt__text" v-reveal>{{ $t('prt.text') }}</p>
    </div>
    <div class="prt__band">
      <ul class="container prt__logos">
        <li v-for="(p, i) in partners" :key="p.name" class="prt__cell" :style="{ '--i': i }">
          <img :src="p.logo" :alt="p.name" loading="lazy" />
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { partners } from '@/data/team'
</script>

<style scoped>
.prt { background: #f5f5f5; padding: clamp(64px, 6.25vw, 120px) 0; }
.prt__head { display: flex; justify-content: space-between; align-items: center; gap: 32px; margin-bottom: clamp(40px, 4.6vw, 88px); }
.prt__title { font-size: var(--h-size); font-weight: 500; letter-spacing: -0.03em; line-height: 1.05; color: var(--deep-2); }
.prt__text { max-width: 27em; font-size: clamp(15px, 1vw, 19px); line-height: 1.58; color: #6b788c; }

/* линии сверху и снизу — во всю ширину экрана, разделители между ячейками — с отступом */
.prt__band { border-top: 1px solid #dee0e3; border-bottom: 1px solid #dee0e3; }
.prt__logos { list-style: none; margin: 0 auto; display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); }
.prt__cell { position: relative; height: clamp(120px, 9.4vw, 180px); display: grid; place-items: center; padding: 0 clamp(12px, 1.4vw, 28px); }
.prt__cell::before { content: ''; position: absolute; left: 0; top: 22%; bottom: 22%; width: 1px; background: #e3e5e7; }
.prt__cell:nth-child(8n + 1)::before { display: none; }
.prt__cell img { max-width: 100%; max-height: clamp(40px, 3.65vw, 70px); width: auto; height: auto; object-fit: contain;
  opacity: 0.9; transition: opacity 0.4s, transform 0.6s var(--ease-out); }
.prt__cell:hover img { opacity: 1; transform: scale(1.04); }

@media (max-width: 1100px) {
  .prt__logos { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .prt__cell:nth-child(8n + 1)::before { display: block; }
  .prt__cell:nth-child(4n + 1)::before { display: none; }
  .prt__cell:nth-child(n + 5) { border-top: 1px solid #e3e5e7; }
}
@media (max-width: 760px) {
  .prt__head { flex-direction: column; align-items: flex-start; gap: 16px; }
  .prt__logos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .prt__cell { height: 110px; }
  .prt__cell:nth-child(4n + 1)::before { display: block; }
  .prt__cell:nth-child(2n + 1)::before { display: none; }
  .prt__cell:nth-child(n + 3) { border-top: 1px solid #e3e5e7; }
}
</style>
