<template>
  <div class="curtain" :class="{ 'is-on': ui.curtain }" aria-hidden="true">
    <strong class="curtain__label">{{ ui.curtainLabel }}</strong>
  </div>
</template>

<script setup>
import { ui } from '@/composables/ui'
</script>

<style scoped>
.curtain {
  position: fixed; inset: 0; z-index: 150;
  background: var(--navy); color: var(--paper);
  display: grid; place-items: center;
  clip-path: inset(100% 0 0 0);
  transition: clip-path 0.7s var(--ease);
  pointer-events: none;
}
.curtain.is-on { clip-path: inset(0 0 0 0); pointer-events: auto; }
.curtain:not(.is-on) { clip-path: inset(0 0 100% 0); }
.curtain__label {
  font-size: clamp(32px, 5vw, 64px); font-weight: 500; letter-spacing: -0.03em;
  opacity: 0; transform: translateY(16px);
  transition: opacity 0.4s ease 0.25s, transform 0.6s var(--ease-out) 0.25s;
}
.is-on .curtain__label { opacity: 1; transform: none; }
</style>
