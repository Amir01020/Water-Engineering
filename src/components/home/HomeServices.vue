<template>
  <!-- Услуги: «гармошка» — одна панель раскрыта, остальные узкие; наведение раскрывает -->
  <section class="hs-sec section">
    <div class="container">
      <div class="hs-head">
        <h2 class="hs-title" v-reveal>
          <span class="split-line"><span>{{ $t('h.svc.title1') }}</span></span>
          <span class="split-line"><span>{{ $t('h.svc.title2') }}</span></span>
        </h2>
        <p class="hs-lead" v-reveal>{{ $t('h.svc.text') }}</p>
      </div>

      <div class="acc" @mouseleave="keep">
        <router-link
          v-for="(s, i) in services"
          :key="s.slug"
          :to="`/services/${s.slug}`"
          class="acc__item"
          :class="{ 'is-on': active === i }"
          @mouseenter="active = i"
          @focus="active = i"
        >
          <img class="acc__img" :src="srcs[i]" :alt="$t(svcKey[s.slug])" loading="lazy" @error="onErr(i)" />
          <span class="acc__shade" />
          <span class="acc__no">{{ s.no }}</span>
          <span class="acc__arr" aria-hidden="true">
            <svg viewBox="0 0 18 18"><path d="M5 13L13 5M6 5h7v7" fill="none" stroke="currentColor" stroke-width="1.3" /></svg>
          </span>
          <span class="acc__short">{{ $t(svcKey[s.slug]) }}</span>
          <span class="acc__body">
            <strong class="acc__name">{{ $t(svcKey[s.slug]) }}</strong>
            <span class="acc__text">{{ s.short }}</span>
          </span>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { services } from '@/data/services'

const svcKey = {
  psd: 'svc.psd', tender: 'svc.tender', feasibility: 'svc.feasibility', 'detailed-design': 'svc.detailed',
  'hydraulic-modeling': 'svc.hydraulic', esia: 'svc.esia', surveys: 'svc.survey', scada: 'svc.scada', supervision: 'svc.supervision',
}
// пока нет сгенерированных фото услуг — показываем фото с объектов
const fallback = {
  psd: 'nukus', tender: 'afd-masterplan', feasibility: 'kashkadarya', 'detailed-design': 'bayaut',
  'hydraulic-modeling': 'khorezm', esia: 'yangiyer-detailed', surveys: 'syrdarya', scada: 'nukus', supervision: 'yangiyer-supervision',
}
const srcs = reactive(services.map((s) => s.image))
const onErr = (i) => { srcs[i] = `/images/projects/${fallback[services[i].slug]}.jpg` }

const active = ref(0)
const keep = () => {} // раскрытой остаётся последняя наведённая панель
</script>

<style scoped>
.hs-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; flex-wrap: wrap; margin-bottom: clamp(32px, 4vw, 56px); }
.hs-title { font-size: clamp(40px, 5vw, 80px); font-weight: 400; letter-spacing: -0.04em; line-height: 1; }
.hs-lead { max-width: 36ch; color: var(--ink-2); font-size: 16px; line-height: 1.6; }

.acc { display: flex; gap: 10px; height: clamp(440px, 37vw, 620px); }
.acc__item {
  position: relative; flex: 1 1 0; min-width: 0; overflow: hidden;
  color: var(--white); background: var(--navy);
  transition: flex-grow 0.8s var(--ease);
}
.acc__item.is-on { flex-grow: 3.6; }
.acc__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: grayscale(0.35); transform: scale(1.06); transition: transform 1.2s var(--ease-out), filter 0.8s; }
.acc__item.is-on .acc__img { transform: none; filter: grayscale(0.1); }
.acc__shade { position: absolute; inset: 0; background: rgba(28, 42, 52, 0.72); transition: background 0.8s; }
.acc__item.is-on .acc__shade { background: linear-gradient(180deg, rgba(28,42,52,.35) 0%, rgba(28,42,52,.25) 45%, rgba(28,42,52,.85) 100%); }
.acc__no { position: absolute; left: 16px; top: 18px; font-size: 13px; opacity: 0.8; }
.acc__arr {
  position: absolute; right: 18px; top: 14px; width: 36px; height: 36px; border: 1px solid rgba(255,255,255,.6); border-radius: 50%;
  display: grid; place-items: center; opacity: 0; transform: scale(0.8); transition: opacity 0.4s, transform 0.5s var(--ease);
}
.acc__arr svg { width: 14px; }
.acc__item.is-on .acc__arr { opacity: 1; transform: none; transition-delay: 0.3s; }

/* узкая панель — короткое название внизу */
.acc__short {
  position: absolute; left: 14px; right: 12px; bottom: 22px; font-size: 13px; line-height: 1.3;
  padding-top: 14px; transition: opacity 0.3s;
}
.acc__short::before { content: ''; position: absolute; left: 0; top: 0; width: 18px; height: 1px; background: currentColor; opacity: 0.6; }
.acc__item.is-on .acc__short { opacity: 0; }

/* раскрытая панель — название и описание */
.acc__body {
  position: absolute; left: 22px; right: 22px; bottom: 26px; padding-top: 22px;
  border-top: 1px solid rgba(255,255,255,.3);
  display: flex; flex-direction: column; gap: 12px;
  opacity: 0; transform: translateY(16px); transition: opacity 0.3s, transform 0.3s;
  min-width: 320px;
}
.acc__item.is-on .acc__body { opacity: 1; transform: none; transition: opacity 0.6s 0.35s, transform 0.7s var(--ease-out) 0.35s; }
.acc__name { font-size: clamp(20px, 1.7vw, 26px); font-weight: 400; letter-spacing: -0.02em; }
.acc__text { font-size: 15px; line-height: 1.5; opacity: 0.85; max-width: 44ch; }

@media (max-width: 900px) {
  .acc { flex-direction: column; height: auto; }
  .acc__item { flex: none; height: 64px; transition: height 0.7s var(--ease); }
  .acc__item.is-on { height: 380px; }
  .acc__short { bottom: auto; top: 20px; left: 56px; padding-top: 0; font-size: 15px; }
  .acc__short::before { display: none; }
  .acc__body { min-width: 0; }
}
</style>
