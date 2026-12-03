<template>
  <div>
    <PageHero :title="title" :crumbs="[{ label: crumb }]">
      <p class="mono legal__upd">Редакция от {{ updated }}</p>
    </PageHero>
    <section class="section--tight">
      <div class="container legal">
        <nav class="legal__toc mono" aria-label="Содержание">
          <p>Содержание</p>
          <a v-for="(s, i) in sections" :key="i" :href="`#s${i + 1}`" @click.prevent="go(`#s${i + 1}`)">{{ i + 1 }}. {{ s }}</a>
        </nav>
        <div class="prose legal__body"><slot /></div>
      </div>
    </section>
  </div>
</template>

<script setup>
import PageHero from './PageHero.vue'
import { getLenis } from '@/composables/ui'
defineProps({ title: String, crumb: String, updated: String, sections: Array })
const go = (sel) => {
  const l = getLenis()
  l ? l.scrollTo(sel, { offset: -100 }) : document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
.legal { display: grid; grid-template-columns: 280px 1fr; gap: clamp(32px, 6vw, 110px); padding-bottom: 80px; }
.legal__toc { position: sticky; top: calc(var(--header-h) + 30px); align-self: start; display: flex; flex-direction: column; gap: 10px; font-size: 13px;  }
.legal__toc p { color: var(--teal);  margin-bottom: 6px; }
.legal__toc a { color: var(--ink-2); line-height: 1.4; }
.legal__toc a:hover { color: var(--teal); }
.legal__upd { color: var(--ink-3); }
.legal__body :deep(h2) { scroll-margin-top: 120px; }
.legal__body :deep(h2:first-child) { margin-top: 0; }
@media (max-width: 900px) { .legal { grid-template-columns: 1fr; } .legal__toc { position: static; } }
</style>
