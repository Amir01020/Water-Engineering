<template>
  <footer class="site-ftr">
    <!-- Заявка по макету «08 CTA»: слева предложение обсудить проект, справа фото и карточка вакансий -->
    <section v-if="cta" class="cta dark">
      <div class="cta__l">
        <h2 class="cta__title" v-reveal>{{ $t('cta.title1') }}<br />{{ $t('cta.title2') }}</h2>
        <p class="cta__text" v-reveal>{{ $t('cta.text') }}</p>
        <!-- на главной путеводная линия спускается левее кнопки до её низа -->
        <div class="cta__act">
          <button class="btn btn--light cta__btn" @click="openLead('Футер')">
            {{ $t('cta.btn') }}
            <svg class="arr" viewBox="0 0 18 18"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" /></svg>
          </button>
        </div>
      </div>

      <div class="cta__r">
        <img class="cta__img" src="/images/cta/plant-dusk.jpg" alt="" loading="lazy" />
        <div class="job" v-reveal>
          <div class="job__row">
            <h3 class="job__title">{{ $t('cta.job.title') }}</h3>
            <p class="job__text">{{ $t('cta.job.text') }}</p>
          </div>
          <div class="job__row job__row--foot">
            <span class="job__count">{{ openings }}</span>
            <button type="button" class="job__btn" @click="openJob('Футер — анкета кандидата')">
              {{ $t('cta.job.btn') }}
              <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Подвал по макету «10 Футер» -->
    <div class="ftr dark">
      <div class="container ftr__top">
        <nav class="ftr__nav">
          <router-link v-for="n in links" :key="n.to" :to="n.to" class="ftr__nav-a">{{ $t(n.key) }}</router-link>
        </nav>
        <router-link to="/" class="ftr__logo" aria-label="На главную"><LogoMark /></router-link>
      </div>

      <div class="ftr__rule" />

      <div class="container">
        <div class="ftr__mid">
          <div class="ftr__col">
            <p class="ftr__k">{{ $t('menu.office') }}</p>
            <p>{{ $t('ftr.street') }}<br />{{ $t('ftr.district') }}</p>
            <a :href="site.phoneHref" class="ftr__phone">{{ site.phone }}</a>
            <button class="ftr__u" @click="openLead('Подвал')">{{ $t('ftr.lead') }}</button>
          </div>
          <div class="ftr__col">
            <p class="ftr__k">{{ $t('menu.company') }}</p>
            <p>{{ site.legalName }}<br />{{ $t('ftr.license') }}</p>
            <router-link to="/privacy" class="ftr__u">{{ $t('ftr.privacy') }}</router-link>
            <router-link to="/offer" class="ftr__u">{{ $t('ftr.offer') }}</router-link>
            <button type="button" class="ftr__u" @click="openCookieSettings">{{ $t('ck.settings') }}</button>
          </div>
          <div class="ftr__soc">
            <a v-for="s in site.socials" :key="s.name" :href="s.href" target="_blank" rel="noopener" class="ftr__u">{{ s.name }}</a>
          </div>
        </div>

        <div class="ftr__bottom">
          <span>© {{ year }} Water Engineering-Pro. {{ $t('ftr.rights') }}</span>
          <!-- как на profuborka.uz: при наведении текст и логотип уезжают вверх, снизу — «С любовью» и сердце -->
          <div class="ftr__dev" role="group" tabindex="0" :aria-label="`${$t('ftr.dev')} Kelyan Media`">
            <span class="ftr__dev-text">
              <span>{{ $t('ftr.dev') }}</span>
              <span aria-hidden="true">{{ $t('ftr.love') }}</span>
            </span>
            <span class="ftr__dev-icon" aria-hidden="true">
              <i class="ftr__km" />
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09A6 6 0 0 1 16.5 3C19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54Z" /></svg>
            </span>
          </div>
        </div>
      </div>

      <div class="ftr__rule" />
      <!-- крупная надпись внизу, обрезана краем экрана -->
      <div class="ftr__word" aria-hidden="true"><span>WATER ENGINEERING</span></div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import LogoMark from './LogoMark.vue'
import { nav, site } from '@/data/site'
import { openingsLabel } from '@/data/vacancies'
import { i18n } from '@/i18n'
import { openLead, openJob } from '@/composables/ui'
import { openCookieSettings } from '@/composables/consent'

// cta: блок заявки «08 CTA» над подвалом (на странице проектов у неё свои карточки)
defineProps({ cta: { type: Boolean, default: true } })
const year = new Date().getFullYear()
// порядок разделов — как в макете
const order = ['/services', '/about', '/projects', '/blog', '/career', '/contacts']
const links = order.map((to) => nav.find((n) => n.to === to)).filter(Boolean)

const openings = computed(() => openingsLabel(i18n.locale))
</script>

<style scoped>
/* ---------- Заявка ---------- */
.site-ftr { container-type: inline-size; } /* 100cqw — ширина страницы без полосы прокрутки */
.cta.dark { background: var(--deep); }
.cta { display: grid; grid-template-columns: minmax(0, 44fr) minmax(0, 56fr); min-height: clamp(520px, 40vw, 770px); }
.cta__l {
  display: flex; flex-direction: column; align-items: flex-start;
  /* левый край — как у контейнера сайта */
  padding: clamp(56px, 6.4vw, 124px) clamp(24px, 3vw, 56px) clamp(40px, 2.3vw, 44px) max(var(--gutter), calc((100cqw - var(--maxw)) / 2 + var(--gutter)));
}
.cta__title { font-size: var(--h-size); font-weight: 500; line-height: 1.08; letter-spacing: -0.03em; }
.cta__text { margin-top: clamp(24px, 2.6vw, 50px); max-width: 27em; font-size: clamp(15px, 1.05vw, 20px); line-height: 1.6; color: rgba(255, 255, 255, 0.72); }
.cta__act { margin-top: auto; padding-top: 40px; }
.cta__btn { height: clamp(48px, 2.9vw, 56px); font-weight: 500; letter-spacing: 0.06em; font-size: clamp(14px, 0.9vw, 17px); }

.cta__r { position: relative; overflow: hidden; display: flex; align-items: flex-end; padding: 32px clamp(24px, 3.2vw, 62px) clamp(24px, 2.3vw, 44px); }
.cta__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; }
.job {
  position: relative; width: min(100%, 720px);
  background: var(--white); color: var(--deep);
  border-top: 3px solid var(--blue);
  padding: clamp(22px, 1.9vw, 36px);
}
.job__row { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start; }
.job__row--foot { margin-top: clamp(16px, 1.3vw, 24px); padding-top: clamp(16px, 1.3vw, 24px); border-top: 1px solid rgba(19, 33, 61, 0.12); align-items: center; }
.job__title { font-size: clamp(20px, 1.45vw, 28px); font-weight: 500; line-height: 1.22; letter-spacing: -0.01em; }
.job__text { font-size: clamp(14px, 0.85vw, 16px); line-height: 1.6; color: #55657a; }
.job__count { font-size: 14px; color: #7a8698; }
.job__btn {
  position: relative; isolation: isolate; overflow: hidden;
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  height: clamp(48px, 2.9vw, 56px); padding: 0 24px;
  background: var(--deep-2); color: var(--white); font-size: clamp(14px, 0.9vw, 17px); font-weight: 500;
  transition: color 0.4s;
}
.job__btn::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--cyan); transform: scaleX(0); transform-origin: right; transition: transform 0.5s var(--ease); }
.job__btn:hover::before { transform: scaleX(1); transform-origin: left; }
.job__btn:hover { color: var(--deep); }
.job__btn svg { width: 18px; flex: none; transition: transform 0.4s var(--ease); }
.job__btn:hover svg { transform: translateX(4px); }

/* ---------- Подвал ---------- */
.ftr.dark { background: var(--deep); }
.ftr { color: var(--white); overflow: hidden; border-top: 1px solid rgba(255, 255, 255, 0.1); }
.ftr__top { display: flex; justify-content: space-between; align-items: center; gap: 32px; padding-top: clamp(28px, 2.2vw, 42px); padding-bottom: clamp(28px, 2.2vw, 42px); }
.ftr__nav { display: flex; flex-wrap: wrap; gap: 10px clamp(18px, 1.5vw, 30px); font-size: clamp(15px, 1.05vw, 20px); }
.ftr__nav-a { color: #89909e; transition: color 0.3s; }
.ftr__nav-a:hover, .ftr__nav-a.router-link-active { color: var(--white); }
.ftr__logo { display: flex; color: var(--white); }
.ftr__logo :deep(.logo) { width: clamp(84px, 7.3vw, 140px); height: clamp(86px, 7.5vw, 144px); }
.ftr__rule { height: 1px; background: rgba(255, 255, 255, 0.14); }

.ftr__mid { display: grid; grid-template-columns: minmax(0, 400px) minmax(0, 1fr) auto; column-gap: 32px; padding-top: clamp(48px, 4.4vw, 84px); font-size: clamp(15px, 1vw, 19px); line-height: 1.6; color: rgba(255, 255, 255, 0.88); }
.ftr__col { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
.ftr__k { font-weight: 600; color: var(--white); margin-bottom: 14px; }
.ftr__phone { transition: color 0.3s; }
.ftr__phone:hover { color: var(--cyan); }
.ftr__u { position: relative; padding-bottom: 3px; color: var(--white); text-align: left; }
.ftr__u::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: currentColor; transform-origin: left; transition: transform 0.5s var(--ease); }
.ftr__u:hover { color: var(--cyan); }
.ftr__u:hover::after { transform: scaleX(0.3); }
.ftr__soc { display: flex; gap: clamp(20px, 1.7vw, 32px); align-items: flex-start; }

/* нижняя строка — компактная: текст 16px, логотип студии 30px (макс. 40) */
.ftr__bottom { display: flex; justify-content: space-between; align-items: center; gap: 12px 16px; flex-wrap: wrap; padding: clamp(28px, 2.2vw, 40px) 0 clamp(16px, 1.1vw, 20px); font-size: 16px; line-height: 1.4; color: rgba(255, 255, 255, 0.62); }
/* «Разработано в» — размеры и анимация как на profuborka.uz */
.ftr__dev { display: flex; align-items: center; gap: 10px; border-radius: 8px; font-size: 16px; letter-spacing: -0.01em; color: rgba(255, 255, 255, 0.55); cursor: default; outline: none; }
.ftr__dev:focus-visible { outline: 2px solid var(--white); outline-offset: 4px; }
.ftr__dev-text, .ftr__dev-icon { display: grid; overflow: hidden; }
.ftr__dev-text { height: 1.2em; line-height: 1.2; }
.ftr__dev-icon { width: 30px; height: 30px; }
.ftr__dev-text > *, .ftr__dev-icon > * { grid-area: 1 / 1; transition: transform 0.2s ease-out; }
.ftr__km { width: 26px; height: 29px; place-self: center; background: rgba(255, 255, 255, 0.6); -webkit-mask: url('/images/brand/kelyanmedia.png') center / contain no-repeat; mask: url('/images/brand/kelyanmedia.png') center / contain no-repeat; }
.ftr__dev-icon svg { width: 22px; height: 22px; place-self: center; color: #ff9db6; transform: translateY(150%); }
.ftr__dev-text > :last-child { transform: translateY(100%); }
.ftr__dev:is(:hover, :focus, :active) .ftr__dev-text > :first-child { transform: translateY(-100%); }
.ftr__dev:is(:hover, :focus, :active) .ftr__km { transform: translateY(-120%); }
.ftr__dev:is(:hover, :focus, :active) .ftr__dev-text > :last-child,
.ftr__dev:is(:hover, :focus, :active) .ftr__dev-icon svg { transform: none; }
@media (prefers-reduced-motion: reduce) { .ftr__dev-text > *, .ftr__dev-icon > * { transition: none; } }

.ftr__word { overflow: hidden; height: 9.2vw; padding-top: 1.6vw; }
.ftr__word span { display: block; white-space: nowrap; font-size: 11.2vw; font-weight: 400; line-height: 0.8; letter-spacing: -0.02em; color: rgba(255, 255, 255, 0.12); margin-left: -0.06em; }

/* ---------- Планшет ---------- */
@media (max-width: 1000px) {
  .cta { grid-template-columns: 1fr; }
  .cta__l { padding-right: var(--gutter); }
  .cta__r { min-height: 460px; padding: 32px var(--gutter); }
  .ftr__mid { grid-template-columns: 1fr 1fr; row-gap: 36px; }
  .ftr__soc { grid-column: 1 / -1; }
}
/* ---------- Телефон ---------- */
@media (max-width: 600px) {
  .job__row { grid-template-columns: 1fr; gap: 12px; }
  .job__row--foot { gap: 16px; }
  .ftr__top { align-items: flex-start; }
  .ftr__nav { flex-direction: column; gap: 10px; }
  .ftr__mid { grid-template-columns: 1fr; }
  .ftr__word { height: 10vw; }
}
</style>
