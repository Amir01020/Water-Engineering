<template>
  <Transition name="modal">
    <div v-if="ui.leadOpen" class="lm" role="dialog" aria-modal="true" aria-labelledby="lm-title" @keydown.esc="closeLead">
      <div class="lm__bg" @click="closeLead" />
      <div class="lm__panel">
        <button class="lm__close" aria-label="Закрыть" @click="closeLead">
          <svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.5" /></svg>
        </button>
        <!-- левая панель: у заказа услуги — чертёж, у анкеты кандидата — фото команды и список вакансий -->
        <div class="lm__side" :class="job ? 'lm__side--job' : 'blueprint-bg'">
          <template v-if="job">
            <img class="lm__photo" src="/images/career/hero.jpg" alt="" />
            <p class="lm__open">{{ openingsLabel(i18n.locale) }}</p>
            <ul class="lm__vac">
              <li v-for="v in vacancies" :key="v.id">{{ v.title }}</li>
            </ul>
          </template>
          <svg v-else viewBox="0 0 200 200" class="lm__draw" v-draw="{ duration: 1200, stagger: 80, threshold: 0 }">
            <rect x="30" y="60" width="140" height="90" />
            <line x1="30" y1="95" x2="170" y2="95" />
            <path d="M60 60V40h80v20" />
            <circle cx="100" cy="122" r="18" />
            <line x1="100" y1="104" x2="100" y2="140" />
            <line x1="82" y1="122" x2="118" y2="122" />
          </svg>
          <p class="mono lm__k">{{ job ? 'Ответим в течение трёх рабочих дней' : 'Ответим в течение рабочего дня' }}</p>
          <a :href="site.phoneHref" class="lm__phone">{{ site.phone }}</a>
        </div>
        <!-- data-lenis-prevent: пока окно открыто, плавный скролл страницы остановлен и глушит колесо —
             здесь оно прокручивает саму форму (на низких экранах) -->
        <div class="lm__main" data-lenis-prevent>
          <p class="sec-no">{{ job ? 'Отклик на вакансию' : 'Заказ услуги' }}</p>
          <h2 id="lm-title" class="h3 lm__title">{{ job ? 'Анкета кандидата — расскажите о себе' : 'Расскажите о проекте — подготовим предложение' }}</h2>
          <LeadForm
            :key="ui.leadKind"
            :job="job"
            :source="ui.leadSource || 'Модальное окно'"
            :submit-text="job ? 'Отправить анкету' : 'Отправить заявку'"
          />
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed, watch, onMounted, onBeforeUnmount } from 'vue'
import LeadForm from './LeadForm.vue'
import { ui, closeLead, lockScroll } from '@/composables/ui'
import { site } from '@/data/site'
import { vacancies, openingsLabel } from '@/data/vacancies'
import { i18n } from '@/i18n'

const job = computed(() => ui.leadKind === 'job')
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
  overflow: hidden;
}
.lm__close { position: absolute; top: 20px; right: 20px; width: 48px; height: 48px; display: grid; place-items: center; z-index: 2; border: 1px solid var(--line-strong); border-radius: 0; transition: transform 0.5s var(--ease); }
.lm__close:hover { transform: rotate(90deg); }
.lm__close svg { width: 20px; height: 20px; }
.lm__side { color: var(--paper); padding: clamp(32px, 6vh, 48px) 36px; display: flex; flex-direction: column; justify-content: flex-end; gap: 12px; min-height: 0; }
.lm__draw { width: 100%; max-width: 280px; max-height: 40vh; margin-bottom: auto; fill: none; stroke: rgba(247, 248, 250, 0.8); stroke-width: 1.2; }
.lm__draw .dim { stroke: var(--cyan); stroke-width: 0.8; }
.lm__draw text { fill: var(--cyan); stroke: none; font-family: var(--mono); font-size: 9px; }
.lm__k { color: var(--cyan); }
/* анкета кандидата: фото команды сверху, ниже — сколько вакансий открыто и какие */
.lm__side--job { position: relative; isolation: isolate; background: var(--deep); color: var(--white); }
.lm__photo { position: absolute; left: 0; top: 0; z-index: -2; width: 100%; height: 58%; object-fit: cover; object-position: 50% 40%; }
.lm__side--job::before { content: ''; position: absolute; left: 0; right: 0; top: 0; z-index: -1; height: 58%; background: linear-gradient(180deg, rgba(19, 33, 61, 0.2) 0%, rgba(19, 33, 61, 0.55) 60%, var(--deep) 100%); }
.lm__open { margin-top: auto; font-size: clamp(24px, 1.9vw, 32px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.15; }
.lm__vac { list-style: none; margin: 4px 0 clamp(12px, 3vh, 32px); padding: 0; display: flex; flex-direction: column; gap: 8px; font-size: 15px; line-height: 1.35; color: rgba(255, 255, 255, 0.72); }
.lm__vac li { display: flex; gap: 10px; align-items: baseline; }
.lm__vac li::before { content: ''; flex: none; width: 5px; height: 5px; border-radius: 50%; background: #7fb2d6; transform: translateY(-2px); }
.lm__phone { font-size: 24px; font-weight: 600; }
/* форма помещается в экран целиком; если экран совсем низкий — прокручивается сама */
.lm__main { min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: clamp(28px, 7vh, 72px) clamp(24px, 4vw, 64px) clamp(24px, 4vh, 48px); display: flex; flex-direction: column; gap: clamp(12px, 2.2vh, 24px); }
.lm__title { max-width: 560px; margin-bottom: clamp(0px, 1vh, 8px); padding-right: 56px; }
.lm__main :deep(.lf) { gap: clamp(16px, 2.8vh, 28px); }
.lm__main :deep(.lf__grid) { row-gap: clamp(0px, 0.6vh, 8px); }
.lm__main :deep(.field textarea) { min-height: clamp(56px, 9vh, 96px); }

.modal-enter-active, .modal-leave-active { transition: opacity 0.5s ease; }
.modal-enter-active .lm__panel, .modal-leave-active .lm__panel { transition: transform 0.7s var(--ease); }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-from .lm__panel, .modal-leave-to .lm__panel { transform: translateX(100%); }

@media (max-width: 860px) {
  .lm__panel { grid-template-columns: 1fr; }
  .lm__side { display: none; }
}
</style>
