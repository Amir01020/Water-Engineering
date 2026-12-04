<template>
  <!-- Мультиселект в стиле полей формы: строка с подчёркиванием, по клику — выпадающий список
       в две колонки с галочками. Список лежит поверх формы и не занимает места. -->
  <div
    ref="root"
    class="ms"
    :class="{ 'is-open': open, 'is-filled': modelValue.length, 'is-up': up }"
    @focusout="onFocusOut"
  >
    <button
      :id="id"
      ref="btn"
      type="button"
      class="ms__btn"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :aria-controls="`${id}-list`"
      @click="open ? close() : show()"
      @keydown.down.prevent="show(0)"
      @keydown.esc="close(true)"
    >
      <span class="ms__value">{{ modelValue.join(', ') || ' ' }}</span>
      <span v-if="modelValue.length" class="ms__count">{{ modelValue.length }}</span>
      <svg class="ms__chev" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" /></svg>
    </button>
    <label :for="id" class="ms__label">{{ label }}</label>

    <Transition name="ms">
      <ul
        v-if="open"
        :id="`${id}-list`"
        ref="list"
        class="ms__list"
        role="listbox"
        aria-multiselectable="true"
        :aria-label="label"
        @keydown="onKey"
      >
        <li
          v-for="o in options"
          :key="o"
          role="option"
          tabindex="-1"
          class="ms__opt"
          :class="{ 'is-on': modelValue.includes(o) }"
          :aria-selected="modelValue.includes(o)"
          @click="pick(o)"
        >
          <i class="ms__box" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2 6.5l2.5 2.5L10 3.5" /></svg></i>
          {{ o }}
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  options: { type: Array, required: true },
  label: { type: String, default: '' },
  id: { type: String, default: () => `ms${Math.random().toString(36).slice(2, 8)}` },
})
const emit = defineEmits(['update:modelValue'])

const root = ref(null)
const btn = ref(null)
const list = ref(null)
const open = ref(false)
const up = ref(false) // внизу экрана не хватает места — список открывается вверх

const items = () => [...(list.value?.querySelectorAll('.ms__opt') || [])]

const onDoc = (e) => { if (!root.value?.contains(e.target)) close() }

async function show(focus) {
  const r = btn.value.getBoundingClientRect()
  const cols = window.matchMedia('(max-width: 480px)').matches ? 1 : 2
  const need = Math.ceil(props.options.length / cols) * 44 + 24
  up.value = window.innerHeight - r.bottom < need && r.top > window.innerHeight - r.bottom
  open.value = true
  document.addEventListener('pointerdown', onDoc)
  if (focus === undefined) return
  await nextTick()
  items()[focus]?.focus()
}

function close(refocus) {
  if (!open.value) return
  open.value = false
  document.removeEventListener('pointerdown', onDoc)
  if (refocus) btn.value?.focus()
}

function pick(o) {
  const v = props.modelValue.includes(o) ? props.modelValue.filter((x) => x !== o) : [...props.modelValue, o]
  emit('update:modelValue', v)
}

// стрелками — по пунктам (влево/вправо — между колонками), Enter/пробел — отметить, Esc — закрыть
function onKey(e) {
  const els = items()
  const i = els.indexOf(document.activeElement)
  const go = (n) => { e.preventDefault(); els[Math.max(0, Math.min(els.length - 1, n))]?.focus() }
  if (e.key === 'ArrowDown') go(i + 2)
  else if (e.key === 'ArrowUp') i < 2 ? (e.preventDefault(), close(true)) : go(i - 2)
  else if (e.key === 'ArrowRight') go(i + 1)
  else if (e.key === 'ArrowLeft') go(i - 1)
  else if (e.key === 'Home') go(0)
  else if (e.key === 'End') go(els.length - 1)
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i > -1) pick(props.options[i]) }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true) }
}

// фокус ушёл из списка (Tab) — закрываем
const onFocusOut = (e) => { if (open.value && e.relatedTarget && !root.value?.contains(e.relatedTarget)) close() }

onBeforeUnmount(() => document.removeEventListener('pointerdown', onDoc))
</script>

<style scoped>
.ms { position: relative; }
.ms__btn {
  width: 100%; display: flex; align-items: center; gap: 12px;
  font: inherit; font-size: 18px; line-height: normal; color: inherit; text-align: left;
  background: transparent; border: 0; border-bottom: 1px solid var(--line-strong); border-radius: 0;
  padding: 26px 0 12px; cursor: pointer; outline: none;
}
.ms__value { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ms__count { flex: none; min-width: 22px; height: 22px; padding: 0 6px; display: grid; place-items: center; font-size: 12px; font-weight: 600; color: var(--white); background: var(--navy); }
.ms__chev { flex: none; width: 12px; height: 8px; fill: none; stroke: currentColor; stroke-width: 1.4; transition: transform 0.4s var(--ease); }
.ms.is-open .ms__chev { transform: rotate(180deg); }
.ms__label { position: absolute; left: 0; top: 28px; font-size: 18px; color: var(--ink-3); pointer-events: none; transition: all 0.3s var(--ease); }
.ms.is-open .ms__label, .ms.is-filled .ms__label { top: 0; font-size: 13px; color: var(--teal); }
/* подчёркивание при фокусе и открытом списке — как у остальных полей */
.ms__btn:focus-visible, .ms.is-open .ms__btn { border-bottom-color: var(--cyan); }

.ms__list {
  position: absolute; left: 0; right: 0; top: calc(100% + 6px); z-index: 5;
  list-style: none; margin: 0; padding: 8px;
  display: grid; grid-template-columns: 1fr 1fr; gap: 2px;
  background: var(--white); border: 1px solid var(--line-strong);
  box-shadow: 0 18px 40px rgba(19, 33, 61, 0.12);
}
.ms.is-up .ms__list { top: auto; bottom: calc(100% + 6px); }
.ms__opt { display: flex; align-items: center; gap: 12px; min-height: 42px; padding: 8px 12px; font-size: 15px; line-height: 1.3; cursor: pointer; outline: none; transition: background-color 0.2s; }
.ms__opt:hover, .ms__opt:focus-visible { background: var(--surface); }
.ms__box { flex: none; width: 18px; height: 18px; display: grid; place-items: center; border: 1px solid var(--line-strong); transition: background-color 0.2s, border-color 0.2s; }
.ms__box svg { width: 12px; height: 12px; fill: none; stroke: var(--white); stroke-width: 1.6; opacity: 0; transition: opacity 0.2s; }
.ms__opt.is-on .ms__box { background: var(--navy); border-color: var(--navy); }
.ms__opt.is-on .ms__box svg { opacity: 1; }

.ms-enter-active, .ms-leave-active { transition: opacity 0.25s, transform 0.35s var(--ease); }
.ms-enter-from, .ms-leave-to { opacity: 0; transform: translateY(-6px); }
.ms.is-up .ms-enter-from, .ms.is-up .ms-leave-to { transform: translateY(6px); }

@media (max-width: 480px) { .ms__list { grid-template-columns: 1fr; } }
</style>
