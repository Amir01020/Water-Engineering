<template>
  <!-- Фильтр по макету «Проекты»: светло-голубое поле, справа стрелка в белом квадрате.
       По клику — список значений поверх страницы; первый пункт сбрасывает фильтр. -->
  <div ref="root" class="fs" :class="{ 'is-open': open, 'is-set': modelValue }" @focusout="onFocusOut">
    <button
      ref="btn"
      type="button"
      class="fs__btn"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :aria-label="modelValue ? `${label}: ${modelValue}` : label"
      @click="open ? close() : show()"
      @keydown.down.prevent="show(true)"
      @keydown.esc="close(true)"
    >
      <span class="fs__value">{{ modelValue || label }}</span>
      <span class="fs__chev" aria-hidden="true"><svg viewBox="0 0 12 8"><path d="M1 1.5l5 5 5-5" /></svg></span>
    </button>

    <Transition name="fs">
      <ul v-if="open" ref="list" class="fs__list" role="listbox" :aria-label="label" data-lenis-prevent @keydown="onKey">
        <li
          v-for="(o, i) in items"
          :key="o.v || '-'"
          role="option"
          tabindex="-1"
          class="fs__opt"
          :class="{ 'is-on': o.v === modelValue, 'is-all': !i }"
          :aria-selected="o.v === modelValue"
          @click="pick(o.v)"
        >{{ o.l }}</li>
      </ul>
    </Transition>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  options: { type: Array, required: true },
  label: { type: String, required: true }, // подпись, пока ничего не выбрано
  all: { type: String, required: true }, // пункт «все …»
})
const emit = defineEmits(['update:modelValue'])

const root = ref(null)
const btn = ref(null)
const list = ref(null)
const open = ref(false)
const items = computed(() => [{ v: '', l: props.all }, ...props.options.map((o) => ({ v: o, l: o }))])
const els = () => [...(list.value?.querySelectorAll('.fs__opt') || [])]

const onDoc = (e) => { if (!root.value?.contains(e.target)) close() }

async function show(focus) {
  open.value = true
  document.addEventListener('pointerdown', onDoc)
  if (!focus) return
  await nextTick()
  const i = Math.max(0, items.value.findIndex((o) => o.v === props.modelValue))
  els()[i]?.focus()
}

function close(refocus) {
  if (!open.value) return
  open.value = false
  document.removeEventListener('pointerdown', onDoc)
  if (refocus) btn.value?.focus()
}

function pick(v) {
  emit('update:modelValue', v)
  close(true)
}

// стрелки — по пунктам, Enter/пробел — выбрать, Esc — закрыть
function onKey(e) {
  const all = els()
  const i = all.indexOf(document.activeElement)
  const go = (n) => { e.preventDefault(); all[Math.max(0, Math.min(all.length - 1, n))]?.focus() }
  if (e.key === 'ArrowDown') go(i + 1)
  else if (e.key === 'ArrowUp') go(i - 1)
  else if (e.key === 'Home') go(0)
  else if (e.key === 'End') go(all.length - 1)
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i > -1) pick(items.value[i].v) }
  else if (e.key === 'Escape') { e.preventDefault(); close(true) }
  else if (e.key === 'Tab') close()
}

const onFocusOut = (e) => { if (open.value && e.relatedTarget && !root.value?.contains(e.relatedTarget)) close() }

onBeforeUnmount(() => document.removeEventListener('pointerdown', onDoc))
</script>

<style scoped>
.fs { position: relative; min-width: 0; }
.fs__btn {
  width: 100%; height: clamp(48px, 3.35vw, 64px); display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 0 clamp(8px, 0.75vw, 14px) 0 clamp(16px, 1.25vw, 24px);
  font: inherit; font-size: clamp(14px, 0.95vw, 18px); color: var(--deep-2); text-align: left;
  background: #f2fafe; border: 1px solid transparent; cursor: pointer; outline: none; transition: border-color 0.3s;
}
.fs__btn:hover, .fs.is-open .fs__btn { border-color: #cfe3f0; }
.fs__btn:focus-visible { border-color: var(--blue); }
.fs__value { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fs.is-set .fs__value { color: var(--blue); }
.fs__chev { flex: none; width: clamp(30px, 1.9vw, 36px); height: clamp(30px, 1.9vw, 36px); display: grid; place-items: center; background: var(--white); }
.fs__chev svg { width: 12px; height: 8px; fill: none; stroke: var(--deep-2); stroke-width: 1.4; transition: transform 0.4s var(--ease); }
.fs.is-open .fs__chev svg { transform: rotate(180deg); }

.fs__list {
  position: absolute; left: 0; right: 0; top: calc(100% + 4px); z-index: 20;
  list-style: none; margin: 0; padding: 6px 0; max-height: 320px; overflow-y: auto; overscroll-behavior: contain;
  background: var(--white); border: 1px solid #e3e5e9; box-shadow: 0 18px 40px rgba(19, 33, 61, 0.1);
}
.fs__opt { padding: 11px clamp(16px, 1.25vw, 24px); font-size: clamp(14px, 0.9vw, 16px); line-height: 1.35; color: var(--deep-2); cursor: pointer; outline: none; transition: background-color 0.2s, color 0.2s; }
.fs__opt.is-all { color: #6b788c; }
.fs__opt:hover, .fs__opt:focus-visible { background: #f2fafe; }
.fs__opt.is-on { color: var(--blue); }

.fs-enter-active, .fs-leave-active { transition: opacity 0.25s, transform 0.35s var(--ease); }
.fs-enter-from, .fs-leave-to { opacity: 0; transform: translateY(-6px); }
</style>
