<template>
  <!-- Строка вакансии (макеты «Карьера» и «Карьера · Вакансия»): название, отдел, формат, город и круглая стрелка.
       Ведёт на страницу вакансии. При наведении — подложка (--vrow-bg), название и стрелка сдвигаются к центру. -->
  <router-link :to="`/career/${v.id}`" class="vrow">
    <span class="vrow__title">{{ v.title }}</span>
    <span class="vrow__cell">{{ v.dept }}</span>
    <span class="vrow__cell">{{ v.format }}</span>
    <span class="vrow__cell">{{ v.city }}</span>
    <span class="vrow__arr" aria-hidden="true">
      <svg viewBox="0 0 18 18"><path d="M2 9h13M10 4l5 5-5 5" /></svg>
    </span>
  </router-link>
</template>

<script setup>
defineProps({ v: { type: Object, required: true } })
</script>

<style scoped>
.vrow {
  position: relative; isolation: isolate; width: 100%; min-height: clamp(76px, 5.4vw, 104px); padding: 12px 0;
  display: grid; grid-template-columns: var(--vrow-cols); align-items: center; gap: 0 16px; text-align: left;
}
.vrow::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--vrow-bg, #fff); opacity: 0; transition: opacity 0.4s; }
.vrow:hover::before, .vrow:focus-visible::before { opacity: 1; }
.vrow__title { font-size: clamp(17px, 1.3vw, 25px); font-weight: 500; letter-spacing: -0.01em; line-height: 1.3; color: var(--deep-2); transition: transform 0.5s var(--ease); }
.vrow__cell { font-size: clamp(13px, 0.9vw, 17px); color: #6b788c; }
.vrow__arr {
  justify-self: end; display: grid; place-items: center; width: clamp(40px, 2.7vw, 52px); aspect-ratio: 1;
  border: 1px solid #c9ced6; border-radius: 50%; color: var(--deep-2);
  transition: background 0.35s, color 0.35s, border-color 0.35s, transform 0.5s var(--ease);
}
.vrow__arr svg { width: 16px; fill: none; stroke: currentColor; stroke-width: 1.5; }
.vrow:hover .vrow__title, .vrow:focus-visible .vrow__title { transform: translateX(clamp(14px, 1.25vw, 24px)); }
.vrow:hover .vrow__arr, .vrow:focus-visible .vrow__arr { background: var(--deep-2); border-color: var(--deep-2); color: var(--white); transform: translateX(clamp(-24px, -1.25vw, -14px)); }

/* телефон: название, под ним отдел · формат · город в одну строку, стрелка справа */
@media (max-width: 700px) {
  .vrow { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 0; padding: 18px 56px 18px 0; }
  .vrow__title { flex: 0 0 100%; }
  .vrow__cell { font-size: 13px; }
  .vrow__cell + .vrow__cell::before { content: '·'; margin: 0 8px; }
  .vrow__arr { position: absolute; right: 0; top: 50%; margin-top: -20px; }
  .vrow:hover::before { opacity: 0; }
  .vrow:hover .vrow__title, .vrow:hover .vrow__arr { transform: none; }
}
</style>
