<template>
  <section class="nf dark">
    <div class="container nf__in">
      <!-- разорванный трубопровод -->
      <svg class="nf__draw" viewBox="0 0 1000 300" v-draw="{ duration: 1300, stagger: 70, delay: 300 }" aria-hidden="true">
        <path d="M0 130H380l14-8M0 170H380l18 10" />
        <path d="M1000 130H620l-12 10M1000 170H620l-16-8" />
        <rect x="330" y="112" width="24" height="76" />
        <rect x="646" y="112" width="24" height="76" />
        <path d="M404 200c10 30-6 50 4 80M420 196c4 20 0 40 6 60M600 196c-6 26 6 50-2 84" class="drip" />
      </svg>
      <p class="mono nf__k">Ошибка 404</p>
      <h1 class="nf__code">404</h1>
      <p class="lead nf__text">Похоже, на этом участке трубопровод разорван — страницы не существует или она была перенесена.</p>
      <div class="nf__actions">
        <router-link to="/" class="btn btn--cyan">На главную</router-link>
        <router-link to="/projects" class="link-line">Проекты</router-link>
        <router-link to="/contacts" class="link-line">Контакты</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nf { min-height: calc(100svh - var(--gap) * 2); margin-top: var(--gap) !important; margin-bottom: var(--gap) !important; display: flex; align-items: center; padding: calc(var(--header-h) + 40px) 0 60px; overflow: hidden; }
.nf__in { display: flex; flex-direction: column; gap: 24px; align-items: flex-start; }
.nf__draw { width: 100%; max-width: 1000px; fill: none; stroke: rgba(247,248,250,.8); stroke-width: 1.5; margin-bottom: 16px; }
.nf__draw .dim { stroke: var(--cyan); stroke-width: 1; }
.nf__draw .drip { stroke: var(--cyan); stroke-width: 2; stroke-dasharray: 4 8; }
.nf__draw text { fill: var(--cyan); stroke: none; font-family: var(--mono); font-size: 13px; }
.nf__k { color: var(--cyan); }
.nf__code { font-size: clamp(110px, 16vw, 240px); font-weight: 500; letter-spacing: -0.07em; line-height: 0.8; -webkit-text-stroke: 1.5px var(--paper); color: transparent; }
.nf__text { max-width: 540px; color: rgba(247,248,250,.72); }
.nf__actions { display: flex; gap: 28px; align-items: center; flex-wrap: wrap; }
</style>
