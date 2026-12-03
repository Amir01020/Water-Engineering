<template>
  <div v-if="project">
    <section class="pv-hero dark">
      <div class="pv-hero__img">
        <AppImage :src="project.image" :alt="project.title" eager :animate="false" />
      </div>
      <div class="pv-hero__shade" />
      <div class="container pv-hero__in">
        <div class="crumbs">
          <router-link to="/">Главная</router-link><span>/</span><router-link to="/projects">Проекты</router-link><span>/</span><span>{{ project.region }}</span>
        </div>
        <h1 class="h1 pv-hero__title" v-reveal>
          <span class="split-line"><span>{{ project.title }}</span></span>
        </h1>
        <div class="pv-hero__meta mono">
          <span class="tag" :class="{ 'tag--live': project.status === 'progress' }">{{ project.status === 'progress' ? 'В процессе' : 'Завершён' }}</span>
          <span>{{ project.region }}</span>
          <span>{{ project.funder }}</span>
        </div>
      </div>
    </section>

    <!-- факты -->
    <section class="facts">
      <div class="container facts__grid">
        <div v-for="(f, i) in project.facts" :key="i" class="facts__item" v-reveal :style="{ transitionDelay: `${i * 90}ms` }">
          <strong>{{ f.value }}</strong>
          <span class="muted">{{ f.label }}</span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container pv-body">
        <aside class="pv-side">
          <dl class="pv-spec">
            <dt class="mono">Регион</dt><dd>{{ project.region }}</dd>
            <dt class="mono">Финансирование</dt><dd>{{ project.funder }}</dd>
            <dt class="mono">Направление</dt><dd>{{ project.categories.join(', ') }}</dd>
            <dt class="mono">Состав работ</dt>
            <dd><span v-for="s in project.scope" :key="s" class="tag pv-chip">{{ s }}</span></dd>
          </dl>
          <button class="btn" @click="openLead(`Проект: ${project.title}`)">Похожий проект? Обсудим</button>
        </aside>
        <div>
          <p class="lead pv-lead" v-reveal>{{ project.lead }}</p>
          <div class="prose">
            <p v-for="(t, i) in project.text" :key="i" v-reveal>{{ t }}</p>
          </div>

          <div v-if="project.breakdown" class="bd">
            <p class="sec-no">Объёмы по городам</p>
            <div class="bd__grid">
              <div v-for="b in project.breakdown" :key="b.city" class="bd__card" v-reveal>
                <h3 class="h3">{{ b.city }}</h3>
                <ul><li v-for="it in b.items" :key="it">{{ it }}</li></ul>
              </div>
            </div>
          </div>

          <div class="pv-gallery">
            <AppImage :src="`/images/gen/${project.slug}-1.jpg`" :fallback="project.image" :alt="project.title" ratio="4 / 3" />
            <AppImage :src="`/images/gen/${project.slug}-2.jpg`" :alt="project.title" ratio="4 / 3" />
          </div>
        </div>
      </div>
    </section>

    <!-- следующий проект -->
    <router-link :to="`/projects/${next.slug}`" class="next dark card-block" data-cursor>
      <div class="container next__in">
        <span class="mono next__k">Следующий проект</span>
        <strong class="h2 next__title">{{ next.title }}</strong>
        <svg class="next__arr" viewBox="0 0 60 24"><path d="M0 12h56M46 2l10 10-10 10" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
      </div>
    </router-link>
  </div>
  <NotFoundView v-else />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppImage from '@/components/AppImage.vue'
import NotFoundView from './NotFoundView.vue'
import { projects, getProject } from '@/data/projects'
import { openLead } from '@/composables/ui'

const route = useRoute()
const project = computed(() => getProject(route.params.slug))
const next = computed(() => {
  const i = projects.findIndex((p) => p.slug === route.params.slug)
  return projects[(i + 1) % projects.length]
})
</script>

<style scoped>
.pv-hero { position: relative; min-height: 72svh; display: flex; align-items: flex-end; overflow: hidden; padding: calc(var(--header-h) + 60px) 0 48px; margin-top: var(--gap) !important; }
.pv-hero__img { position: absolute; inset: 0; }
.pv-hero__img :deep(.ai) { height: 100%; }
.pv-hero__shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(28,42,52,.35) 0%, rgba(28,42,52,.15) 40%, rgba(28,42,52,.85) 100%); }
.pv-hero__img :deep(.ai) { border-radius: 0; }
.pv-hero__grid { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.pv-hero__grid line { stroke: rgba(0,199,212,.35); stroke-width: 1; vector-effect: non-scaling-stroke; stroke-dasharray: 12 6; }
.pv-hero__in { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 28px; }
.pv-hero__title { font-size: clamp(30px, 3.6vw, 52px); max-width: 24ch; }
.pv-hero__meta { display: flex; gap: 24px; align-items: center; flex-wrap: wrap; color: rgba(247,248,250,.7); }

.facts { padding-top: var(--gap); }
.facts__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--gap); }
.facts__item { display: flex; flex-direction: column; gap: 8px; padding: 24px; background: var(--surface); border: 1px solid var(--line); border-radius: 0; }
.facts__no { color: var(--teal); }
.facts__item strong { font-size: clamp(26px, 2.6vw, 40px); font-weight: 500; letter-spacing: -0.04em; line-height: 1.05; }

.pv-body { display: grid; grid-template-columns: 340px 1fr; gap: clamp(40px, 7vw, 120px); align-items: start; }
.pv-side { position: sticky; top: calc(var(--header-h) + 30px); display: flex; flex-direction: column; gap: 32px; align-items: flex-start; }
.pv-spec { margin: 0; display: flex; flex-direction: column; gap: 6px; }
.pv-spec dt { color: var(--teal); margin-top: 18px; }
.pv-spec dt:first-child { margin-top: 0; }
.pv-spec dd { margin: 0; font-size: 16px; display: flex; flex-wrap: wrap; gap: 6px; }
.pv-chip { text-transform: none; font-family: var(--font); font-size: 13px; letter-spacing: 0; }
.pv-lead { font-size: clamp(19px, 1.7vw, 24px); letter-spacing: -0.02em; line-height: 1.35; margin-bottom: 40px; max-width: 760px; }

.bd { margin-top: 56px; }
.bd__grid { margin-top: 20px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.bd__card { border: 1px solid var(--line); border-radius: 0; padding: 24px; display: flex; flex-direction: column; gap: 14px; background: var(--surface); }
.bd__draw { width: 110px; fill: none; stroke: var(--navy); stroke-width: 1.2; }
.bd__draw .c { stroke: var(--cyan); }
.bd__card ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; color: var(--ink-2); }
.bd__card li::before { content: '— '; color: var(--teal); }

.pv-gallery { margin-top: 64px; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

.next { display: block; padding: clamp(48px, 6vw, 88px) 0; margin-bottom: var(--gap) !important; }
.next__in { display: grid; grid-template-columns: 1fr auto; gap: 20px 40px; align-items: end; }
.next__k { grid-column: 1 / -1; color: var(--cyan); }
.next__title { max-width: 24ch; font-size: clamp(24px, 2.8vw, 40px); transition: color 0.3s; }
.next:hover .next__title { color: var(--cyan); }
.next__arr { width: 60px; transition: transform 0.5s var(--ease); }
.next:hover .next__arr { transform: translateX(12px); }

@media (max-width: 900px) {
  .facts__grid { grid-template-columns: 1fr; }
  .pv-body { grid-template-columns: 1fr; }
  .pv-side { position: static; order: 2; }
  .bd__grid { grid-template-columns: 1fr; }
  .pv-gallery { grid-template-columns: 1fr; }
}
</style>
