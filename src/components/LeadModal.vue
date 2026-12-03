<template>
  <Transition name="modal">
    <div v-if="ui.leadOpen" class="lm" role="dialog" aria-modal="true" aria-labelledby="lm-title" @keydown.esc="closeLead">
      <div class="lm__bg" @click="closeLead" />
      <div class="lm__panel">
        <button class="lm__close" aria-label="Закрыть" @click="closeLead">
          <svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.5" /></svg>
        </button>
        <div class="lm__side blueprint-bg">
          <svg viewBox="0 0 200 200" class="lm__draw" v-draw="{ duration: 1200, stagger: 80, threshold: 0 }">
            <rect x="30" y="60" width="140" height="90" />
            <line x1="30" y1="95" x2="170" y2="95" />
            <path d="M60 60V40h80v20" />
            <circle cx="100" cy="122" r="18" />
            <line x1="100" y1="104" x2="100" y2="140" />
            <line x1="82" y1="122" x2="118" y2="122" />
          </svg>
          <p class="mono lm__k">Ответим в течение рабочего дня</p>
          <a :href="site.phoneHref" class="lm__phone">{{ site.phone }}</a>
        </div>
        <div class="lm__main">
          <p class="sec-no">Заявка</p>
          <h2 id="lm-title" class="h3 lm__title">Расскажите о проекте — подготовим предложение</h2>
          <LeadForm :source="ui.leadSource || 'Модальное окно'" />
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { watch, onMounted, onBeforeUnmount } from 'vue'
import LeadForm from './LeadForm.vue'
import { ui, closeLead, lockScroll } from '@/composables/ui'
import { site } from '@/data/site'

watch(() => ui.leadOpen, (v) => lockScroll(v))
const onKey = (e) => e.key === 'Escape' && closeLead()
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<style scoped>
.lm { position: fixed; inset: 0; z-index: 180; display: flex; justify-content: flex-end; }
.lm__bg { position: absolute; inset: 0; background: rgba(23, 43, 53, 0.6); backdrop-filter: blur(4px); }
.lm__panel {
  position: relative; width: min(1100px, 100%); height: 100%;
  background: var(--paper);
  display: grid; grid-template-columns: 0.8fr 1.4fr;
  overflow-y: auto;
}
.lm__close { position: absolute; top: 20px; right: 20px; width: 48px; height: 48px; display: grid; place-items: center; z-index: 2; border: 1px solid var(--line-strong); border-radius: 0; transition: transform 0.5s var(--ease); }
.lm__close:hover { transform: rotate(90deg); }
.lm__close svg { width: 20px; height: 20px; }
.lm__side { color: var(--paper); padding: 48px 36px; display: flex; flex-direction: column; justify-content: flex-end; gap: 12px; }
.lm__draw { width: 100%; max-width: 280px; margin-bottom: auto; fill: none; stroke: rgba(247, 248, 250, 0.8); stroke-width: 1.2; }
.lm__draw .dim { stroke: var(--cyan); stroke-width: 0.8; }
.lm__draw text { fill: var(--cyan); stroke: none; font-family: var(--mono); font-size: 9px; }
.lm__k { color: var(--cyan); }
.lm__phone { font-size: 24px; font-weight: 600; }
.lm__main { padding: clamp(40px, 5vw, 72px) clamp(24px, 4vw, 64px); display: flex; flex-direction: column; gap: 24px; }
.lm__title { max-width: 560px; margin-bottom: 8px; }

.modal-enter-active, .modal-leave-active { transition: opacity 0.5s ease; }
.modal-enter-active .lm__panel, .modal-leave-active .lm__panel { transition: transform 0.7s var(--ease); }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-from .lm__panel, .modal-leave-to .lm__panel { transform: translateX(100%); }

@media (max-width: 860px) {
  .lm__panel { grid-template-columns: 1fr; }
  .lm__side { display: none; }
}
</style>
