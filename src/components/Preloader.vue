<template>
  <div class="pre" :class="{ 'is-out': out }" aria-hidden="true">
    <div class="pre__logo" :style="{ clipPath: `inset(${100 - n}% 0 0 0)` }">
      <LogoMark variant="full" />
    </div>
    <div class="pre__ghost"><LogoMark variant="full" /></div>
    <span class="pre__bar"><i :style="{ transform: `scaleX(${n / 100})` }" /></span>
  </div>
</template>

<script setup>
// Логотип «наполняется водой» снизу вверх
import { onMounted, ref } from 'vue'
import LogoMark from './LogoMark.vue'

const emit = defineEmits(['out', 'done'])
const n = ref(0)
const out = ref(false)

onMounted(() => {
  document.documentElement.style.overflow = 'hidden'
  const start = performance.now()
  const dur = 1600
  const tick = (t) => {
    const p = Math.min(1, (t - start) / dur)
    n.value = Math.round((1 - Math.pow(1 - p, 3)) * 100)
    if (p < 1) return requestAnimationFrame(tick)
    setTimeout(() => {
      out.value = true
      emit('out')
      document.documentElement.style.overflow = ''
      setTimeout(() => emit('done'), 1000)
    }, 200)
  }
  requestAnimationFrame(tick)
})
</script>

<style scoped>
.pre {
  position: fixed; inset: 0; z-index: 200;
  display: grid; place-items: center;
  background: var(--white); color: var(--navy);
  transition: clip-path 1s var(--ease);
  clip-path: inset(0 0 0 0);
}
.pre.is-out { clip-path: inset(0 0 100% 0); }
.pre__logo, .pre__ghost { grid-area: 1 / 1; }
.pre__logo { color: var(--navy); z-index: 1; }
.pre__ghost { color: rgba(28, 42, 52, 0.1); }
.pre__bar { position: absolute; left: 50%; bottom: 15vh; width: 120px; margin-left: -60px; height: 1px; background: rgba(28, 42, 52, 0.1); }
.pre__bar i { display: block; height: 100%; background: var(--cyan); transform-origin: left; }
</style>
