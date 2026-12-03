<template>
  <div class="ps">
    <div class="ps__track">
      <div v-for="k in 2" :key="k" class="ps__row" :aria-hidden="k === 2">
        <div v-for="p in partners" :key="p.name + k" class="ps__item">
          <img :src="p.logo" :alt="p.name" loading="lazy" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { partners } from '@/data/team'
</script>

<style scoped>
.ps { overflow: hidden; border-top: 1px solid var(--line); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
.ps__track { display: flex; width: max-content; animation: marquee 40s linear infinite; }
.ps:hover .ps__track { animation-play-state: paused; }
.ps__row { display: flex; }
.ps__item { width: clamp(180px, 18vw, 260px); height: 110px; display: grid; place-items: center; border-right: 1px solid var(--line); padding: 24px 32px; }
.ps__item img { max-height: 64px; width: auto; object-fit: contain; filter: grayscale(1) contrast(1.1); opacity: 0.7; mix-blend-mode: multiply; transition: filter 0.4s, opacity 0.4s; }
.ps__item:hover img { filter: none; opacity: 1; }
@keyframes marquee { to { transform: translateX(-50%); } }
</style>
