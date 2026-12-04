<template>
  <div class="ps">
    <div class="ps__track">
      <!-- две одинаковые половины для бесшовного круга; в каждой логотипы дважды, чтобы лента
           не обрывалась на широких экранах -->
      <div v-for="k in 2" :key="k" class="ps__row" :aria-hidden="k === 2">
        <div v-for="(p, i) in loop" :key="`${k}-${i}`" class="ps__item">
          <img :src="p.logo" :alt="k === 1 && i < partners.length ? p.name : ''" loading="lazy" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { partners } from '@/data/team'

const loop = [...partners, ...partners]
</script>

<style scoped>
.ps { position: relative; overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
/* верхняя линия ленты; на главной ждёт касания путеводной линии (.ln-wait) и расходится из точки касания */
.ps::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 1px; background: var(--line); z-index: 1;
  transform-origin: var(--ox, 50%) 50%; transition: transform 1.1s var(--ease); }
.ps.ln-wait::before { transform: scaleX(0); }
.ps.ln-wait.is-drawn::before { transform: scaleX(1); }
.ps__track { display: flex; width: max-content; animation: marquee 70s linear infinite; }
.ps:hover .ps__track { animation-play-state: paused; }
.ps__row { display: flex; }
.ps__item { width: clamp(180px, 18vw, 260px); height: 110px; display: grid; place-items: center; border-right: 1px solid var(--line); padding: 24px 32px; }
.ps__item img { max-height: 64px; width: auto; object-fit: contain; filter: grayscale(1) contrast(1.1); opacity: 0.7; mix-blend-mode: multiply; transition: filter 0.4s, opacity 0.4s; }
.ps__item:hover img { filter: none; opacity: 1; }
@keyframes marquee { to { transform: translateX(-50%); } }
</style>
