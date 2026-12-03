<template>
  <!-- Этапы работ как трубопровод: линия вычерчивается по скроллу, узлы «открываются» -->
  <div ref="root" class="pp">
    <svg class="pp__svg" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" y1="60" x2="1000" y2="60" class="pp__base" />
      <line ref="line" x1="0" y1="60" x2="1000" y2="60" class="pp__line" />
      <line x1="0" y1="60" x2="1000" y2="60" class="pp__flow" :style="{ clipPath: `inset(0 ${100 - progress * 100}% 0 0)` }" />
    </svg>
    <ol class="pp__steps">
      <li v-for="(s, i) in steps" :key="s.no" class="pp__step" :class="{ 'is-on': progress >= (i + 0.2) / steps.length }">
        <span class="pp__node">
          <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" /><path d="M8 20h24M20 8v24" class="pp__valve" /></svg>
        </span>
        <strong class="pp__title">{{ s.title }}</strong>
        <p class="pp__text">{{ s.text }}</p>
      </li>
    </ol>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { ScrollTrigger } from '@/composables/ui'

defineProps({ steps: Array })
const root = ref(null)
const line = ref(null)
const progress = ref(0)
let st

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    progress.value = 1
    return
  }
  st = ScrollTrigger.create({
    trigger: root.value,
    start: 'top 80%',
    end: 'bottom 45%',
    scrub: true,
    onUpdate: (self) => {
      progress.value = self.progress
      line.value.style.strokeDashoffset = 1000 - self.progress * 1000
    },
  })
})
onBeforeUnmount(() => st?.kill())
</script>

<style scoped>
.pp { position: relative; }
.pp__svg { position: absolute; left: 0; right: 0; top: 20px; width: 100%; height: 40px; overflow: visible; }
.pp__base { stroke: currentColor; opacity: 0.15; stroke-width: 8; vector-effect: non-scaling-stroke; }
.pp__line { stroke: currentColor; stroke-width: 5; stroke-dasharray: 1000; stroke-dashoffset: 1000; }
.pp__flow { stroke: var(--cyan); stroke-width: 3; stroke-dasharray: 3 9; animation: flow 1s linear infinite; vector-effect: non-scaling-stroke; }
@keyframes flow { to { stroke-dashoffset: -24; } }
.pp__steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: var(--gap); position: relative; }
.pp__step { display: flex; flex-direction: column; gap: 10px; padding: 20px; border-radius: 0; background: var(--navy-2); border: 1px solid var(--line-dark); transition: border-color .5s; }
.pp__step.is-on { border-color: rgba(90,196,209,.5); }
.pp__node { width: 40px; height: 40px; display: block; background: var(--paper); border-radius: 0; }
.dark .pp__node { background: var(--navy-2); }
.pp__node svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 1.4; opacity: 0.35; transition: opacity 0.4s, stroke 0.4s, transform 0.8s var(--ease); }
.pp__valve { transition: transform 0.8s var(--ease); transform-origin: 20px 20px; }
.is-on .pp__node svg { opacity: 1; stroke: var(--cyan); }
.is-on .pp__valve { transform: rotate(45deg); }
.pp__no { margin-top: 14px; color: var(--teal); }
.dark .pp__no { color: var(--cyan); }
.pp__title { font-size: 20px; font-weight: 500; letter-spacing: -0.02em; opacity: 0.4; transition: opacity 0.5s; }
.pp__text { font-size: 14px; opacity: 0.4; transition: opacity 0.5s; }
.is-on .pp__title, .is-on .pp__text { opacity: 1; }
.is-on .pp__text { opacity: 0.7; }

@media (max-width: 900px) {
  .pp__svg { display: none; }
  .pp__steps { grid-template-columns: 1fr; gap: 0; border-left: 2px solid var(--line-strong); }
  .dark .pp__steps { border-left-color: var(--line-dark); }
  .pp__step { padding: 0 0 32px 28px; position: relative; }
  .pp__node { position: absolute; left: -21px; top: 0; }
  .pp__no { margin-top: 8px; }
}
</style>
