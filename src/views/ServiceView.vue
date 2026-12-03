<template>
  <div v-if="service">
    <PageHero
      :title="service.title"
      :crumbs="[{ label: 'Услуги', to: '/services' }, { label: service.no }]"
      :text="service.short"
    >
      <button class="btn" @click="openLead(`Услуга: ${service.title}`)">
        Заказать услугу
        <svg class="arr" viewBox="0 0 18 18"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" /></svg>
      </button>
    </PageHero>

    <section class="section">
      <div class="container sv">
        <div class="sv__sheet card">
          <div class="sv__draw"><ServiceDrawing :type="service.drawing" /></div>
        </div>
        <div class="sv__text">
          <div class="prose">
            <p v-for="(t, i) in service.text" :key="i" v-reveal>{{ t }}</p>
          </div>
          <div class="sv__del">
            <p class="sec-no">Что вы получаете</p>
            <ul class="sv__list">
              <li v-for="(d, i) in service.deliverables" :key="d" v-reveal :style="{ transitionDelay: `${i * 60}ms` }">
                <span class="mono">{{ String(i + 1).padStart(2, '0') }}</span>{{ d }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section--tight">
      <div class="container">
        <AppImage :src="service.image" :fallback="fallbackImg" :alt="service.title" ratio="21 / 9" />
      </div>
    </section>

    <section v-if="related.length" class="section paper-grid">
      <div class="container">
        <SectionHead no="—" label="Применение" title="Проекты" />
        <div class="rel">
          <ProjectCard v-for="p in related" :key="p.slug" :project="p" />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container others">
        <p class="sec-no">Другие услуги</p>
        <router-link v-for="s in others" :key="s.slug" :to="`/services/${s.slug}`" class="others__row">
          <span class="mono">{{ s.no }}</span><span>{{ s.title }}</span>
          <svg viewBox="0 0 18 18"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.4" /></svg>
        </router-link>
      </div>
    </section>
  </div>
  <NotFoundView v-else />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageHero from '@/components/PageHero.vue'
import SectionHead from '@/components/SectionHead.vue'
import ServiceDrawing from '@/components/ServiceDrawing.vue'
import AppImage from '@/components/AppImage.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import NotFoundView from './NotFoundView.vue'
import { services, getService } from '@/data/services'
import { projects } from '@/data/projects'
import { openLead } from '@/composables/ui'

const route = useRoute()
const service = computed(() => getService(route.params.slug))
const others = computed(() => services.filter((s) => s.slug !== route.params.slug).slice(0, 5))

// связь услуги с проектами
const map = {
  psd: ['Канализация', 'Водоснабжение'],
  tender: ['Водоснабжение'],
  feasibility: ['ТЭО'],
  'detailed-design': ['Водоснабжение', 'Канализация'],
  'hydraulic-modeling': ['Водоснабжение'],
  esia: ['Очистные сооружения'],
  surveys: ['Канализация'],
  scada: ['Очистные сооружения'],
  supervision: ['Надзор'],
}
const related = computed(() => projects.filter((p) => p.categories.some((c) => (map[route.params.slug] || []).includes(c))).slice(0, 3))
const fallbackImg = computed(() => related.value[0]?.image)
</script>

<style scoped>
.sv { display: grid; grid-template-columns: 1fr 1.1fr; gap: clamp(40px, 6vw, 110px); align-items: start; }
.sv__sheet { position: sticky; top: calc(var(--header-h) + 30px); aspect-ratio: 1; color: var(--navy); }
.sv__draw { position: absolute; inset: 14%; }
.sv__stamp { position: absolute; right: 0; bottom: 0; display: flex; border-top: 1px solid var(--line-dark); border-left: 1px solid var(--line-dark); font-size: 13px; }
.sv__stamp span { padding: 8px 12px; }
.sv__stamp span + span { border-left: 1px solid var(--line-dark); }
.sv__stamp span:first-child { color: var(--cyan); }
.sv__del { margin-top: 48px; }
.sv__list { list-style: none; margin: 20px 0 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.sv__list li { display: flex; gap: 12px; align-items: baseline; padding: 14px 16px; background: var(--surface); border: 1px solid var(--line); border-radius: 0; font-size: 15px; }
.sv__list .mono { color: var(--ink-3); }
.rel { margin-top: 32px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--gap); }
.others { display: flex; flex-direction: column; }
.others .sec-no { margin-bottom: 20px; }
.others__row { display: grid; grid-template-columns: 48px 1fr 20px; gap: 16px; align-items: center; padding: 22px 0; border-top: 1px solid var(--line); font-size: clamp(18px, 1.6vw, 24px); letter-spacing: -0.01em; transition: padding 0.5s var(--ease), color 0.3s; }
.others__row:last-child { border-bottom: 1px solid var(--line); }
.others__row .mono { color: var(--teal); }
.others__row svg { width: 18px; }
.others__row:hover { padding-left: 14px; color: var(--teal); }
@media (max-width: 900px) {
  .sv { grid-template-columns: 1fr; }
  .sv__sheet { position: relative; top: 0; }
  .rel { grid-template-columns: 1fr; }
}
</style>
