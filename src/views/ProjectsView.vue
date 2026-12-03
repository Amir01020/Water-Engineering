<template>
  <div>
    <PageHero
      :title="$t('page.projects')"
      :text="$t('page.projects.text')"
      :crumbs="[{ label: 'Проекты' }]"
    >
      <div class="ph-stats mono">
        <span><b>{{ projects.length }}</b> проектов</span>
        <span><b>{{ projects.filter(p => p.status === 'progress').length }}</b> в работе</span>
      </div>
    </PageHero>

    <section class="section--tight">
      <div class="container">
        <div class="filters">
          <div class="filters__group" role="tablist" aria-label="Направление">
            <button v-for="c in categories" :key="c" class="tag filters__btn" :class="{ 'is-on': cat === c }" @click="cat = c">{{ c }}</button>
          </div>
          <div class="filters__group">
            <button v-for="s in statuses" :key="s.v" class="tag filters__btn" :class="{ 'is-on': status === s.v }" @click="status = s.v">{{ s.l }}</button>
          </div>
        </div>

        <TransitionGroup name="grid" tag="div" class="plist">
          <ProjectCard v-for="p in filtered" :key="p.slug" :project="p" />
        </TransitionGroup>
        <p v-if="!filtered.length" class="muted empty">По выбранным фильтрам проектов нет.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import PageHero from '@/components/PageHero.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { projects, categories } from '@/data/projects'

const cat = ref('Все')
const status = ref('all')
const statuses = [
  { v: 'all', l: 'Все статусы' },
  { v: 'progress', l: 'В процессе' },
  { v: 'done', l: 'Завершённые' },
]
const filtered = computed(() =>
  projects.filter((p) => (cat.value === 'Все' || p.categories.includes(cat.value)) && (status.value === 'all' || p.status === status.value)),
)
</script>

<style scoped>
.ph-stats { display: flex; gap: 28px; }
.ph-stats b { font-size: 36px; font-weight: 500; letter-spacing: -0.03em; margin-right: 6px; }
.filters { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-bottom: 24px; }
.filters__group { display: flex; gap: 8px; flex-wrap: wrap; }
.filters__btn { cursor: pointer; height: 36px; padding: 0 16px; transition: all 0.3s; }
.filters__btn:hover { border-color: var(--navy); }
.filters__btn.is-on { background: var(--navy); color: var(--paper); border-color: var(--navy); }
.plist { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--gap); }
.empty { padding: 60px 0; }
.grid-enter-active, .grid-leave-active { transition: opacity 0.4s, transform 0.5s var(--ease-out); }
.grid-enter-from, .grid-leave-to { opacity: 0; transform: translateY(30px); }
.grid-leave-active { position: absolute; visibility: hidden; }
@media (max-width: 1000px) { .plist { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 640px) { .plist { grid-template-columns: 1fr; } }
</style>
