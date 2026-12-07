<template>
  <!-- Шапка по макету «Group 8 (1)»: слева «☰» (открывает меню направлений), «Услуги» (страница услуг) и разделы,
       по центру логотип, справа язык, телефон (иконкой) и «Пригласить на тендер».
       При прокрутке вниз шапка уезжает, при прокрутке вверх возвращается на «стеклянной» подложке. -->
  <header
    class="hdr"
    :class="{
      'is-light': !isDark && !look,
      'is-solid': solid && !look,
      'is-hidden': hiddenOnScroll && !ui.menuOpen,
      'is-menu': look,
    }"
  >
    <div class="hdr__in">
      <nav class="hdr__nav">
        <button class="hdr__burger-btn" :aria-expanded="ui.menuOpen" :aria-label="ui.menuOpen ? $t('menu.close') : $t('menu.open')" @click="ui.menuOpen = !ui.menuOpen">
          <span class="hdr__burger" :class="{ 'is-open': ui.menuOpen }"><i /><i /></span>
          <!-- на десктопе — только значок (рядом ссылка «Услуги»), на планшете и телефоне — подпись «Меню» -->
          <span class="hdr__menu-label hdr__menu-label--narrow">{{ ui.menuOpen ? $t('menu.close') : $t('menu.open') }}</span>
        </button>
        <router-link v-for="n in links" :key="n.to" :to="n.to" class="hdr__a">{{ $t(n.key) }}</router-link>
      </nav>

      <router-link to="/" class="hdr__logo" aria-label="Water Engineering-Pro">
        <LogoMark />
      </router-link>

      <div class="hdr__right">
        <div ref="langEl" class="lang" :class="{ 'is-open': langOpen }">
          <button class="hdr__box lang__cur" :aria-label="$t('menu.lang')" :aria-expanded="langOpen" @click="langOpen = !langOpen">
            {{ current.label }}
          </button>
          <div class="lang__list">
            <button v-for="l in others" :key="l.code" class="hdr__box lang__opt" @click="pick(l.code)">{{ l.label }}</button>
          </div>
        </div>
        <a :href="site.phoneHref" class="hdr__box hdr__phone" :aria-label="`${$t('hdr.call')} ${site.phone}`" :title="site.phone">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.2 3.5 6 3.2c-1.3.2-2.6 1.6-2.6 3 .3 7.4 7 14.1 14.4 14.4 1.4 0 2.8-1.3 3-2.6l-.3-2.2a1 1 0 0 0-.8-.8l-3.5-.8a1 1 0 0 0-1 .3l-1.4 1.5a12.5 12.5 0 0 1-5.8-5.8l1.5-1.4a1 1 0 0 0 .3-1l-.8-3.5a1 1 0 0 0-.8-.8Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" /></svg>
        </a>
        <button class="hdr__cta" :aria-label="$t('hdr.cta')" @click="openLead('Шапка — пригласить на тендер')">
          <span>{{ $t('hdr.cta') }}</span>
          <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
        </button>
      </div>
    </div>
  </header>

  <!-- Меню направлений по макету «Меню · открыто»: слева список услуг, справа фото.
       Открывается как на Evolution Fitness (без ступенчатых полос): меню поднимается снизу,
       фото въезжает справа и чуть «садится», пункты поднимаются по очереди. Закрывается — опускается вниз. -->
  <Transition name="menu" :duration="{ enter: 2100, leave: 1000 }">
    <div v-if="ui.menuOpen" class="menu">
      <div class="menu__panel">
        <nav class="menu__list" :aria-label="$t('menu.services')">
          <router-link
            v-for="(s, i) in services"
            :key="s.slug"
            :to="`/services/${s.slug}`"
            class="menu__item"
            :style="{ '--i': i }"
          >
            <span class="menu__no">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="menu__name">{{ $t(svcKey[s.slug]) }}</span>
          </router-link>
        </nav>

        <!-- на телефоне разделы сайта — здесь, потому что в шапке для них нет места -->
        <nav class="menu__pages">
          <router-link v-for="n in nav" :key="n.to" :to="n.to" class="menu__page">{{ $t(n.key) }}</router-link>
        </nav>

        <div class="menu__contacts">
          <a :href="site.phoneHref" class="menu__phone">{{ site.phone }}</a>
          <p class="menu__addr">{{ $t('ftr.address') }}</p>
        </div>
      </div>
      <div class="menu__photo" aria-hidden="true">
        <img src="/images/menu/aerial.jpg" alt="" />
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import LogoMark from './LogoMark.vue'
import { nav, site } from '@/data/site'
import { services } from '@/data/services'
import { i18n, locales, setLocale } from '@/i18n'
import { ui, openLead, lockScroll } from '@/composables/ui'

const route = useRoute()
const hiddenOnScroll = ref(false)
const solid = ref(false)
const isDark = ref(true)
// порядок разделов — как в макете; «☰» перед ними открывает меню направлений
const order = ['/services', '/about', '/projects', '/blog', '/career', '/contacts']
const links = order.map((to) => nav.find((n) => n.to === to)).filter(Boolean)
const svcKey = {
  psd: 'svc.psd', tender: 'svc.tender', feasibility: 'svc.feasibility', 'detailed-design': 'svc.detailed',
  'hydraulic-modeling': 'svc.hydraulic', esia: 'svc.esia', surveys: 'svc.survey', scada: 'svc.scada', supervision: 'svc.supervision',
}

// язык: видна текущая кнопка, остальные — выпадают под ней
const langOpen = ref(false)
const langEl = ref(null)
const current = computed(() => locales.find((l) => l.code === i18n.locale) || locales[0])
const others = computed(() => locales.filter((l) => l.code !== i18n.locale))
const pick = (code) => { setLocale(code); langOpen.value = false }
const onDoc = (e) => { if (langOpen.value && !langEl.value?.contains(e.target)) langOpen.value = false }
const onKey = (e) => { if (e.key === 'Escape') { ui.menuOpen = false; langOpen.value = false } }

let lastY = 0
// цвет шапки подстраивается под секцию, которая сейчас под ней
const detectBg = () => {
  const els = document.elementsFromPoint(40, 40)
  const under = els.find((el) => !el.closest('.hdr, .pre, .curtain'))
  isDark.value = !!under?.closest('.dark, .menu, .is-video')
}
// вниз — шапка уезжает сразу, как ушла с верха страницы; вверх — возвращается на стеклянной подложке.
// Мелкие подёргивания (меньше 4px) не считаем
const onScroll = () => {
  const y = window.scrollY
  detectBg()
  solid.value = y > 8
  const dy = y - lastY
  if (y <= 8) hiddenOnScroll.value = false
  else if (Math.abs(dy) >= 4) hiddenOnScroll.value = dy > 0
  else return
  lastY = y
}
// шапка перекрашивается под открытое меню, когда оно уже поднялось под неё; при закрытии — сразу
const look = ref(false)
let lookT
watch(() => ui.menuOpen, (v) => {
  lockScroll(v)
  langOpen.value = false
  clearTimeout(lookT)
  if (v) lookT = setTimeout(() => { look.value = true }, 450)
  else look.value = false
})
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('pointerdown', onDoc)
  window.addEventListener('keydown', onKey)
  setTimeout(detectBg, 50)
})
watch(() => route.path, () => setTimeout(detectBg, 1100))
watch(() => ui.loaded, () => setTimeout(detectBg, 60))
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('pointerdown', onDoc)
  window.removeEventListener('keydown', onKey)
})
</script>

<style scoped>
/* ---------- Шапка ---------- */
.hdr {
  --fg: var(--white);
  --box: rgba(255, 255, 255, 0.45);
  --cta-bg: var(--white);
  --cta-fg: var(--deep);
  position: fixed; top: 0; left: 0; right: 0; z-index: 120;
  height: var(--header-h);
  color: var(--fg);
  border-bottom: 1px solid transparent;
  transition: transform 0.6s var(--ease), color 0.4s, background-color 0.4s, border-color 0.4s, backdrop-filter 0.4s;
}
.hdr.is-light { --fg: var(--deep); --box: var(--deep-2); --cta-bg: var(--deep-2); --cta-fg: var(--white); }
/* после прокрутки — «стекло»: размытие того, что под шапкой, лёгкая светлая подложка, без синего */
.hdr.is-solid {
  background: rgba(255, 255, 255, 0.1); border-bottom-color: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(20px) saturate(1.4); -webkit-backdrop-filter: blur(20px) saturate(1.4);
}
.hdr.is-solid.is-light { background: rgba(255, 255, 255, 0.6); border-bottom-color: rgba(26, 43, 76, 0.08); }
.hdr.is-hidden { transform: translateY(-110%); }

/* края шапки совпадают с краями контента страницы */
.hdr__in { position: relative; height: 100%; max-width: var(--maxw); margin: 0 auto; display: flex; align-items: center; justify-content: space-between; padding: 0 var(--gutter); }

/* слева: «Услуги» с бургером и разделы */
.hdr__nav { --gap: clamp(20px, 2.2vw, 38px); display: flex; align-items: center; gap: var(--gap); font-size: 15px; font-weight: 500; transition: color 0.4s; }
.hdr__a { position: relative; white-space: nowrap; }
.hdr__a::after { content: ''; position: absolute; left: 0; right: 0; bottom: -6px; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform 0.45s var(--ease); }
.hdr__a:hover::after, .hdr__a.router-link-active::after { transform: scaleX(1); transform-origin: left; }
/* значок меню стоит вплотную к «Услуги», как «☰ Услуги» в макете (между ними ~14px, а не общий шаг разделов) */
.hdr__burger-btn { display: inline-flex; align-items: center; gap: 12px; padding: 12px; margin: -12px calc(2px - var(--gap)) -12px -12px; font-weight: 500; white-space: nowrap; }
.hdr__burger { position: relative; width: 22px; height: 14px; flex: none; }
.hdr__burger i { position: absolute; left: 0; right: 0; height: 1.5px; background: currentColor; transition: transform 0.5s var(--ease), top 0.5s var(--ease); }
.hdr__burger i:first-child { top: 3px; }
.hdr__burger i:last-child { top: 10px; }
.hdr__burger.is-open i:first-child { top: 6.5px; transform: rotate(45deg); }
.hdr__burger.is-open i:last-child { top: 6.5px; transform: rotate(-45deg); }
.hdr__menu-label--narrow { display: none; }

/* логотип строго по центру */
.hdr__logo { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; }
.hdr__logo :deep(.logo) { width: 52px; height: 53px; }

/* справа: язык, телефон, «Связаться» */
.hdr__right { display: flex; align-items: center; gap: 12px; }
.hdr__box {
  display: inline-flex; align-items: center; justify-content: center; height: 46px; padding: 0 18px;
  border: 1px solid var(--box); font-size: 15px; font-weight: 500; white-space: nowrap;
  transition: border-color 0.4s, background 0.3s, color 0.3s;
}
.hdr__box:hover { background: var(--fg); color: var(--cta-fg); border-color: var(--fg); }
.hdr.is-light .hdr__box:hover { color: var(--white); }
.lang { position: relative; }
.lang__cur { width: 46px; padding: 0; }
.lang__list { position: absolute; left: 0; top: 100%; display: flex; flex-direction: column; opacity: 0; visibility: hidden; transform: translateY(-6px); transition: opacity 0.25s, transform 0.3s var(--ease), visibility 0.3s; }
.lang.is-open .lang__list { opacity: 1; visibility: visible; transform: none; }
.lang__opt { width: 46px; padding: 0; margin-top: -1px; background: var(--white); color: var(--deep); border-color: var(--deep-2); }
.hdr__phone { width: 46px; padding: 0; }
.hdr__phone svg { width: 22px; height: 22px; }
.hdr__cta {
  position: relative; isolation: isolate; overflow: hidden;
  display: inline-flex; align-items: center; justify-content: space-between; gap: clamp(28px, 2.6vw, 48px); height: 46px; padding: 0 20px 0 22px;
  background: var(--cta-bg); color: var(--cta-fg); font-size: 16px; font-weight: 500; letter-spacing: 0.03em; white-space: nowrap;
  transition: background 0.4s, color 0.4s;
}
.hdr__cta::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--cyan); transform: scaleX(0); transform-origin: right; transition: transform 0.5s var(--ease); }
.hdr__cta:hover::before { transform: scaleX(1); transform-origin: left; }
.hdr__cta:hover { color: var(--deep); }
.hdr__cta svg { width: 14px; flex: none; transition: transform 0.4s var(--ease); }
.hdr__cta:hover svg { transform: translateX(4px); }

/* меню открыто: левая часть шапки лежит на светлой панели, правая — на фото */
.hdr.is-menu .hdr__nav { color: var(--deep); }

/* ---------- Меню направлений ---------- */
.menu {
  --edge: max(var(--gutter), calc((100vw - var(--maxw)) / 2 + var(--gutter))); /* левый край контента */
  --panel: min(calc(var(--edge) + clamp(560px, 42vw, 680px)), calc(50vw - 48px)); /* логотип по центру всегда над фото */
  position: fixed; inset: 0; z-index: 110; display: grid; grid-template-columns: var(--panel) 1fr;
}
.menu__panel {
  position: relative; z-index: 1; background: var(--mist); color: var(--deep);
  display: flex; flex-direction: column; justify-content: center;
  padding: calc(var(--header-h) + 24px) var(--gutter) 36px var(--edge);
  overflow-y: auto;
}
.menu__list { display: flex; flex-direction: column; align-items: flex-start; margin: auto 0; }
.menu__item {
  display: flex; align-items: baseline; gap: clamp(14px, 1.3vw, 22px);
  /* размер — по ширине и по высоте экрана, чтобы все пункты помещались без прокрутки */
  font-size: clamp(20px, min(2.1vw, 3.9vh), 40px); font-weight: 400; line-height: 1.5; letter-spacing: -0.015em;
  transition: color 0.3s;
}
.menu__no { width: 1.6em; flex: none; font-size: 12px; font-weight: 500; letter-spacing: 0.02em; color: #4a6585; transform: translateY(-0.2em); }
.menu__name { position: relative; }
.menu__item:hover, .menu__item.router-link-active { color: var(--blue); }
.menu__pages { display: none; }
.menu__contacts { display: flex; flex-direction: column; gap: 4px; padding-top: 24px; }
.menu__phone { font-size: clamp(17px, 1.2vw, 20px); font-weight: 500; transition: color 0.3s; }
.menu__phone:hover { color: var(--blue); }
.menu__addr { font-size: 14px; color: #55657a; }
.menu__photo { position: relative; overflow: hidden; background: var(--deep); }
.menu__photo img { width: 100%; height: 100%; object-fit: cover; }

/* появление как на Evolution Fitness, но ровным краем, без ступенчатых полос:
   меню поднимается снизу, фото въезжает справа с задержкой и «садится» из лёгкого увеличения,
   пункты поднимаются по очереди. Закрытие — меню опускается вниз. */
.menu { clip-path: inset(0); }
.menu-enter-from, .menu-leave-to { clip-path: inset(100% 0 0 0); }
.menu-enter-active { transition: clip-path 1.6s cubic-bezier(0.25, 0.74, 0.22, 0.99); }
.menu-leave-active { transition: clip-path 1s cubic-bezier(0.65, 0, 0.35, 1); }
.menu__photo { clip-path: inset(0); }
.menu-enter-from .menu__photo { clip-path: inset(0 0 0 100%); }
.menu-enter-active .menu__photo { transition: clip-path 1.8s cubic-bezier(0.25, 0.74, 0.22, 0.99) 0.3s; }
.menu-enter-from .menu__photo img { transform: scale(1.08); }
.menu-enter-active .menu__photo img { transition: transform 2.1s var(--ease); }
.menu-enter-active .menu__item, .menu-enter-active .menu__pages, .menu-enter-active .menu__contacts {
  animation: menuIn 1.1s var(--ease) both; animation-delay: calc(0.35s + var(--i, 9) * 0.05s);
}
.menu-enter-active .menu__contacts { animation-delay: 0.8s; }
@keyframes menuIn { from { opacity: 0; transform: translateY(26px); } }
@media (prefers-reduced-motion: reduce) {
  .menu-enter-from, .menu-leave-to, .menu-enter-from .menu__photo { clip-path: inset(0); opacity: 0; }
  .menu-enter-active, .menu-leave-active { transition: opacity 0.3s; }
  .menu-enter-active .menu__item, .menu-enter-active .menu__pages, .menu-enter-active .menu__contacts { animation: none; }
}

/* ---------- Ноутбуки поменьше ---------- */
@media (max-width: 1360px) {
  .hdr__nav { --gap: 22px; font-size: 14px; }
  .hdr__cta { gap: 24px; font-size: 15px; letter-spacing: 0.02em; }
}
/* разделы плотнее, чтобы не подходить вплотную к логотипу */
@media (max-width: 1240px) {
  .hdr__nav { --gap: 16px; }
}
/* ---------- Планшет и телефон: разделы прячутся в меню ---------- */
@media (max-width: 1100px) {
  .hdr__a { display: none; }
  .hdr__menu-label--narrow { display: inline; }
  .hdr__burger-btn { margin-right: -2px; }
  .menu { grid-template-columns: 1fr; }
  .menu__photo { display: none; }
  .menu__list { margin: 0; }
  .menu__item { font-size: clamp(20px, 3.4vw, 30px); }
  .menu__pages { display: flex; flex-wrap: wrap; gap: 10px 24px; padding-top: 28px; margin-top: 28px; border-top: 1px solid rgba(19, 33, 61, 0.14); font-size: 16px; font-weight: 500; }
  .menu__page.router-link-active { color: var(--blue); }
  .menu__panel { justify-content: flex-start; }
  /* меню на весь экран светлое — шапка над ним тёмным цветом */
  .hdr.is-menu { --fg: var(--deep); --box: var(--deep-2); --cta-bg: var(--deep-2); --cta-fg: var(--white); }
}
/* узкий планшет: кнопка «Пригласить на тендер» — только стрелкой, чтобы не наезжать на логотип по центру */
@media (max-width: 900px) {
  .hdr__cta span { display: none; }
  .hdr__cta { gap: 0; width: 46px; padding: 0; justify-content: center; }
}
@media (max-width: 600px) {
  .hdr__cta { width: 42px; height: 42px; }
  .hdr__box, .lang__cur, .lang__opt, .hdr__phone { width: 42px; height: 42px; }
  .hdr__right { gap: 6px; }
  .hdr__logo :deep(.logo) { width: 44px; height: 45px; }
  .menu__item { font-size: 21px; line-height: 1.55; }
}
</style>
