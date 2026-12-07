<template>
  <!-- Баннер cookie, как на крупных сайтах: белая карточка снизу слева, текст со ссылкой на политику,
       справа «Принять все», «Только необходимые» и «Настройки cookie». Крестик = только необходимые.
       Появляется после прелоадера, пока выбор не сделан. -->
  <Transition name="ck">
    <section v-if="showBanner" class="ck" role="region" aria-labelledby="ck-title">
      <div class="ck__head">
        <p id="ck-title" class="ck__k">{{ $t('ck.title') }}</p>
        <button type="button" class="ck__x" :aria-label="$t('ck.closeBanner')" @click="rejectOptional">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13" /></svg>
        </button>
      </div>
      <div class="ck__in">
        <p class="ck__text">
          {{ $t('ck.text') }}
          <router-link to="/privacy#s7" class="ck__policy">{{ $t('ftr.privacy') }}</router-link>
        </p>
        <div class="ck__acts">
          <button type="button" class="ck__btn ck__btn--dark" @click="acceptAll">{{ $t('ck.accept') }}</button>
          <button type="button" class="ck__btn ck__btn--line" @click="rejectOptional">{{ $t('ck.reject') }}</button>
          <button type="button" class="ck__more" @click="openCookieSettings">{{ $t('ck.settings') }}</button>
        </div>
      </div>
    </section>
  </Transition>

  <!-- Настройки: категории с переключателями. Открываются из баннера и из подвала («Настройки cookie»). -->
  <Transition name="cks">
    <div v-if="consent.settingsOpen" class="cks" role="dialog" aria-modal="true" aria-labelledby="cks-title" @keydown.esc="closeCookieSettings">
      <div class="cks__bg" @click="closeCookieSettings" />
      <div ref="panel" class="cks__panel" data-lenis-prevent>
        <div class="cks__head">
          <h2 id="cks-title" class="cks__title">{{ $t('ck.settings') }}</h2>
          <button ref="closeBtn" type="button" class="ck__x" :aria-label="$t('menu.close')" @click="closeCookieSettings">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13" /></svg>
          </button>
        </div>
        <p class="cks__intro">{{ $t('ck.intro') }}</p>

        <ul class="cks__list">
          <li v-for="c in cats" :key="c.key" class="cks__cat">
            <div class="cks__row">
              <h3 :id="`cks-${c.key}`" class="cks__name">{{ $t(`ck.${c.key}`) }}</h3>
              <span v-if="c.locked" class="cks__always">{{ $t('ck.always') }}</span>
              <button
                v-else
                type="button"
                role="switch"
                class="cks__sw"
                :class="{ 'is-on': draft[c.key] }"
                :aria-checked="draft[c.key]"
                :aria-labelledby="`cks-${c.key}`"
                @click="draft[c.key] = !draft[c.key]"
              ><i /></button>
            </div>
            <p class="cks__desc">{{ $t(`ck.${c.key}.text`) }}</p>
          </li>
        </ul>

        <div class="cks__acts">
          <button type="button" class="ck__btn ck__btn--dark" @click="acceptAll">{{ $t('ck.accept') }}</button>
          <button type="button" class="ck__btn ck__btn--line" @click="saveConsent(draft)">{{ $t('ck.save') }}</button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { ui, lockScroll } from '@/composables/ui'
import { consent, saveConsent, acceptAll, rejectOptional, openCookieSettings, closeCookieSettings } from '@/composables/consent'

const cats = [
  { key: 'necessary', locked: true },
  { key: 'analytics' },
  { key: 'marketing' },
]

// баннер — после прелоадера и короткой паузы, чтобы не перебивать первый экран
const ready = ref(false)
let t
watch(
  () => ui.loaded,
  (v) => { if (v && !ready.value) t = setTimeout(() => (ready.value = true), 1400) },
  { immediate: true },
)
const showBanner = computed(() => ready.value && !consent.decided && !consent.settingsOpen)

// настройки: черновик выбора, фокус внутрь окна и обратно, страница не прокручивается
const draft = reactive({ analytics: false, marketing: false })
const closeBtn = ref(null)
let back = null
watch(
  () => consent.settingsOpen,
  async (open) => {
    lockScroll(open)
    if (open) {
      draft.analytics = consent.analytics
      draft.marketing = consent.marketing
      back = document.activeElement
      await nextTick()
      closeBtn.value?.focus()
    } else {
      back?.focus?.({ preventScroll: true })
      back = null
    }
  },
)
onBeforeUnmount(() => clearTimeout(t))
</script>

<style scoped>
/* ---------- баннер ---------- */
.ck {
  position: fixed; left: var(--gutter); bottom: var(--gutter); z-index: 140;
  width: min(760px, calc(100vw - 2 * var(--gutter)));
  padding: clamp(18px, 1.5vw, 26px) clamp(20px, 1.9vw, 34px) clamp(22px, 1.9vw, 34px);
  background: var(--white); color: var(--deep-2);
  box-shadow: 0 24px 60px rgba(19, 33, 61, 0.22), 0 2px 8px rgba(19, 33, 61, 0.08);
}
.ck__head { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.ck__k { font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--blue); }
.ck__x { flex: none; width: 36px; height: 36px; margin: -6px -10px -6px 0; display: grid; place-items: center; color: var(--deep-2); transition: transform 0.5s var(--ease); }
.ck__x:hover { transform: rotate(90deg); }
.ck__x svg { width: 15px; fill: none; stroke: currentColor; stroke-width: 1.6; }
.ck__in { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: clamp(20px, 2.1vw, 36px); align-items: end; margin-top: 12px; }
.ck__text { font-size: 15px; line-height: 1.55; color: #4a5870; }
.ck__policy { font-weight: 600; color: var(--blue); text-decoration: underline; text-underline-offset: 3px; white-space: nowrap; }
.ck__policy:hover { color: var(--deep-2); }
.ck__acts { display: flex; flex-direction: column; gap: 10px; min-width: 228px; }
.ck__btn { height: 48px; padding: 0 22px; font-size: 15px; font-weight: 600; white-space: nowrap; transition: background-color 0.3s, color 0.3s, border-color 0.3s; }
.ck__btn--dark { background: var(--deep-2); color: var(--white); }
.ck__btn--dark:hover { background: var(--blue); }
.ck__btn--line { border: 1px solid var(--deep-2); color: var(--deep-2); }
.ck__btn--line:hover { background: var(--deep-2); color: var(--white); }
.ck__more { align-self: center; padding: 4px 2px; font-size: 14px; font-weight: 500; color: var(--deep-2); text-decoration: underline; text-underline-offset: 3px; }
.ck__more:hover { color: var(--blue); }
.ck__btn:focus-visible, .ck__more:focus-visible, .ck__x:focus-visible, .ck__policy:focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }

.ck-enter-active { transition: opacity 0.5s, transform 0.7s var(--ease-out); }
.ck-leave-active { transition: opacity 0.35s, transform 0.4s var(--ease); }
.ck-enter-from, .ck-leave-to { opacity: 0; transform: translateY(24px); }

/* ---------- настройки ---------- */
.cks { position: fixed; inset: 0; z-index: 190; display: grid; place-items: center; padding: var(--gutter); }
.cks__bg { position: absolute; inset: 0; background: rgba(19, 33, 61, 0.55); backdrop-filter: blur(4px); }
.cks__panel {
  position: relative; width: min(640px, 100%); max-height: calc(100svh - 2 * var(--gutter)); overflow-y: auto; overscroll-behavior: contain;
  padding: clamp(24px, 2.4vw, 40px); background: var(--white); color: var(--deep-2);
}
.cks__head { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.cks__title { font-family: var(--font-head); font-size: clamp(24px, 1.8vw, 32px); font-weight: 500; letter-spacing: -0.02em; }
.cks__intro { margin-top: 12px; font-size: 15px; line-height: 1.55; color: #4a5870; }
.cks__list { list-style: none; margin: clamp(20px, 1.7vw, 28px) 0 0; padding: 0; border-top: 1px solid #e3e5e9; }
.cks__cat { padding: 18px 0; border-bottom: 1px solid #e3e5e9; }
.cks__row { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.cks__name { font-size: 17px; font-weight: 600; }
.cks__always { font-size: 13px; font-weight: 500; color: var(--blue); white-space: nowrap; }
.cks__desc { margin-top: 6px; max-width: 46em; font-size: 14px; line-height: 1.55; color: #6b788c; }
/* переключатель */
.cks__sw { position: relative; flex: none; width: 46px; height: 26px; border-radius: 13px; background: #c9ced6; transition: background-color 0.3s; }
.cks__sw i { position: absolute; left: 3px; top: 3px; width: 20px; height: 20px; border-radius: 50%; background: var(--white); box-shadow: 0 1px 3px rgba(19, 33, 61, 0.25); transition: transform 0.35s var(--ease); }
.cks__sw.is-on { background: var(--blue); }
.cks__sw.is-on i { transform: translateX(20px); }
.cks__sw:focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; }
.cks__acts { display: flex; flex-wrap: wrap; gap: 10px; margin-top: clamp(22px, 1.9vw, 30px); }
.cks__acts .ck__btn { flex: 1 1 200px; }

.cks-enter-active, .cks-leave-active { transition: opacity 0.4s; }
.cks-enter-active .cks__panel, .cks-leave-active .cks__panel { transition: transform 0.5s var(--ease); }
.cks-enter-from, .cks-leave-to { opacity: 0; }
.cks-enter-from .cks__panel, .cks-leave-to .cks__panel { transform: translateY(20px); }

/* ---------- телефон: на всю ширину, кнопки в строку ---------- */
@media (max-width: 700px) {
  .ck { left: 12px; right: 12px; bottom: 12px; width: auto; padding: 16px 18px 18px; }
  .ck__in { grid-template-columns: 1fr; gap: 14px; margin-top: 8px; }
  .ck__text { font-size: 14px; }
  .ck__acts { min-width: 0; display: grid; grid-template-columns: 1fr 1fr; }
  .ck__btn { height: 44px; padding: 0 12px; font-size: 14px; }
  .ck__more { grid-column: 1 / -1; }
}
@media (prefers-reduced-motion: reduce) {
  .ck-enter-active, .ck-leave-active, .cks-enter-active .cks__panel { transition: opacity 0.2s; }
  .ck-enter-from, .ck-leave-to, .cks-enter-from .cks__panel { transform: none; }
}
</style>
