<template>
  <!-- Партнёры по макету «07 Партнеры»: заголовок слева, описание справа,
       ниже — бегущая лента логотипов в ячейках между двумя линиями во всю ширину -->
  <section class="prt">
    <div class="container prt__head">
      <h2 class="prt__title" v-reveal>{{ $t('prt.title') }}</h2>
      <p class="prt__text" v-reveal>{{ $t('prt.text') }}</p>
    </div>
    <!-- лента логотипов бесконечно прокручивается; при наведении останавливается -->
    <div class="prt__band">
      <div class="prt__track">
        <ul v-for="copy in 4" :key="copy" class="prt__logos" :aria-hidden="copy > 1 ? 'true' : undefined">
          <li v-for="p in partners" :key="p.name" class="prt__cell">
            <img :src="p.logo" :alt="copy === 1 ? p.name : ''" loading="lazy" />
          </li>
        </ul>
      </div>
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
.prt__band { --cell: clamp(170px, 12.4vw, 300px); border-top: 1px solid #dee0e3; border-bottom: 1px solid #dee0e3; overflow: hidden; }
/* четыре одинаковых ряда подряд: сдвиг на половину (два ряда шире любого экрана) незаметно зацикливает ленту */
.prt__track { display: flex; width: max-content; animation: prtRun 60s linear infinite; }
.prt__band:hover .prt__track { animation-play-state: paused; }
@keyframes prtRun { to { transform: translateX(-50%); } }
.prt__logos { list-style: none; margin: 0; padding: 0; display: flex; flex: none; }
.prt__cell { position: relative; flex: none; width: var(--cell); height: clamp(120px, 9.4vw, 180px); display: grid; place-items: center; padding: 0 clamp(12px, 1.4vw, 28px); }
.prt__cell::before { content: ''; position: absolute; left: 0; top: 22%; bottom: 22%; width: 1px; background: #e3e5e7; }
.prt__cell img { max-width: 100%; max-height: clamp(40px, 3.65vw, 70px); width: auto; height: auto; object-fit: contain;
  opacity: 0.9; transition: opacity 0.4s, transform 0.6s var(--ease-out); }
.prt__cell:hover img { opacity: 1; transform: scale(1.04); }

@media (prefers-reduced-motion: reduce) {
  .prt__track { animation: none; }
}
@media (max-width: 760px) {
  .prt__head { flex-direction: column; align-items: flex-start; gap: 16px; }
  .prt__band { --cell: 150px; }
  .prt__track { animation-duration: 28s; }
  .prt__cell { height: 110px; }
}
</style>
