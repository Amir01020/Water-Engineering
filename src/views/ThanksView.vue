<template>
  <section class="ty dark">
    <svg class="ty__draw" viewBox="0 0 400 400" v-draw="{ duration: 1400, stagger: 90, delay: 500 }" aria-hidden="true">
      <circle cx="200" cy="200" r="150" />
      <path d="M140 204l42 40 82-88" class="check" data-dur="900" />
    </svg>
    <div class="container ty__in">
      <p class="mono ty__k">{{ isCareer ? 'Резюме получено' : 'Заявка отправлена' }}</p>
      <h1 class="h1 ty__title" v-reveal>
        <span class="split-line"><span>Спасибо{{ name ? `, ${name}` : '' }}!</span></span>
      </h1>
      <p class="lead ty__text" v-reveal>
        {{ isCareer
          ? 'Мы изучим резюме и свяжемся с вами, если опыт подходит под открытые позиции.'
          : 'Инженер свяжется с вами в течение рабочего дня. Если вопрос срочный — позвоните нам.' }}
      </p>
      <div class="ty__actions" v-reveal>
        <router-link to="/" class="btn btn--cyan">На главную</router-link>
        <a :href="site.phoneHref" class="link-line">{{ site.phone }}</a>
      </div>
      <div class="ty__next">
        <p class="mono">Пока ждёте</p>
        <router-link to="/projects">Посмотрите наши проекты →</router-link>
        <router-link to="/blog">Почитайте инженерный блог →</router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '@/data/site'
const route = useRoute()
const name = computed(() => String(route.query.name || '').slice(0, 40))
const isCareer = computed(() => route.query.type === 'career')
</script>

<style scoped>
.ty { min-height: calc(100svh - var(--gap) * 2); margin-top: var(--gap) !important; margin-bottom: var(--gap) !important; display: flex; align-items: center; position: relative; overflow: hidden; padding: calc(var(--header-h) + 40px) 0 60px; }
.ty__draw { position: absolute; right: -6vw; top: 50%; transform: translateY(-50%); width: min(58vw, 680px); fill: none; stroke: rgba(247,248,250,.5); stroke-width: 1; }
.ty__draw .thin { stroke-dasharray: 3 5; }
.ty__draw .axis { stroke: var(--cyan); opacity: .4; stroke-width: .6; }
.ty__draw .check { stroke: var(--cyan); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
.ty__draw text { fill: var(--cyan); stroke: none; font-family: var(--mono); font-size: 13px; letter-spacing: .2em; }
.ty__in { position: relative; display: flex; flex-direction: column; gap: 28px; align-items: flex-start; }
.ty__k { color: var(--cyan); }
.ty__title { max-width: 14ch; }
.ty__text { max-width: 520px; color: rgba(247,248,250,.72); }
.ty__actions { display: flex; gap: 32px; align-items: center; flex-wrap: wrap; }
.ty__next { margin-top: 40px; display: flex; flex-direction: column; gap: 8px; border-top: 1px solid var(--line-dark); padding-top: 24px; }
.ty__next .mono { color: rgba(247,248,250,.5); margin-bottom: 6px; }
.ty__next a:hover { color: var(--cyan); }
@media (max-width: 900px) { .ty__draw { opacity: .35; right: -30vw; width: 100vw; } }
</style>
