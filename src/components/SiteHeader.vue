<template>
  <header
    class="hdr"
    :class="{
      'is-light': !isDark && !ui.menuOpen,
      'is-hidden': hiddenOnScroll && !ui.menuOpen,
    }"
  >
    <div class="hdr__in container">
      <router-link to="/" class="hdr__logo" aria-label="Water Engineering-Pro">
        <LogoMark />
      </router-link>

      <div class="hdr__right">
        <div class="langs" role="group" :aria-label="$t('menu.lang')">
          <button
            v-for="l in locales"
            :key="l.code"
            class="langs__btn"
            :class="{ 'is-on': i18n.locale === l.code }"
            @click="setLocale(l.code)"
          >{{ l.label }}</button>
        </div>
        <button class="hdr__menu" :aria-expanded="ui.menuOpen" @click="ui.menuOpen = !ui.menuOpen">
          <span class="hdr__menu-label">{{ ui.menuOpen ? $t('menu.close') : $t('menu.open') }}</span>
          <span class="hdr__burger" :class="{ 'is-open': ui.menuOpen }"><i /><i /></span>
        </button>
      </div>
    </div>
  </header>

  <!-- Меню в формате lpas.com: слева услуги, справа проекты и компания, внизу контакты -->
  <Transition name="menu">
    <div v-if="ui.menuOpen" class="menu">
      <div class="container menu__in">
        <div class="menu__col menu__col--main">
          <p class="menu__k" style="--i: 0">{{ $t('menu.services') }}</p>
          <nav class="menu__big">
            <router-link
              v-for="(s, i) in services"
              :key="s.slug"
              :to="`/services/${s.slug}`"
              class="menu__link"
              :style="{ '--i': i + 1 }"
            >{{ $t(svcKey[s.slug]) }}</router-link>
          </nav>
        </div>

        <div class="menu__col menu__col--side">
          <p class="menu__k" style="--i: 1">{{ $t('menu.explore') }}</p>
          <router-link to="/projects" class="menu__link menu__link--mid" style="--i: 2">{{ $t('nav.projects') }}</router-link>

          <p class="menu__k menu__k--gap" style="--i: 3">{{ $t('menu.company') }}</p>
          <nav class="menu__mid">
            <router-link
              v-for="(n, i) in company"
              :key="n.to"
              :to="n.to"
              class="menu__link menu__link--mid"
              :style="{ '--i': i + 4 }"
            >{{ $t(n.key) }}</router-link>
          </nav>
        </div>

        <div class="menu__soc">
          <a v-for="sc in site.socials" :key="sc.name" :href="sc.href" target="_blank" rel="noopener" class="menu__u">{{ sc.name }}</a>
        </div>

        <div class="menu__office">
          <p class="menu__city">{{ $t('menu.office') }}</p>
          <p>{{ $t('ftr.address') }}</p>
          <a :href="site.phoneHref">{{ site.phone }}</a>
          <a :href="`mailto:${site.email}`" class="menu__u">{{ $t('menu.email') }}</a>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import LogoMark from './LogoMark.vue'
import { nav, site } from '@/data/site'
import { services } from '@/data/services'
import { i18n, locales, setLocale } from '@/i18n'
import { ui, openLead, lockScroll } from '@/composables/ui'

const route = useRoute()
const hiddenOnScroll = ref(false)
const isDark = ref(true)
const company = [{ to: '/', key: 'nav.home' }, ...nav.filter((n) => n.to !== '/projects' && n.to !== '/services')]
const svcKey = {
  psd: 'svc.psd', tender: 'svc.tender', feasibility: 'svc.feasibility', 'detailed-design': 'svc.detailed',
  'hydraulic-modeling': 'svc.hydraulic', esia: 'svc.esia', surveys: 'svc.survey', scada: 'svc.scada', supervision: 'svc.supervision',
}
let lastY = 0

// цвет логотипа подстраивается под секцию, которая сейчас под шапкой
const detectBg = () => {
  const els = document.elementsFromPoint(40, 40)
  const under = els.find((el) => !el.closest('.hdr, .pre, .curtain'))
  isDark.value = !!under?.closest('.dark, .menu, .is-video')
}
const onScroll = () => {
  const y = window.scrollY
  detectBg()
  hiddenOnScroll.value = y > 300 && y > lastY
  lastY = y
}
watch(() => ui.menuOpen, (v) => lockScroll(v))
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  setTimeout(detectBg, 50)
})
watch(() => route.path, () => setTimeout(detectBg, 1100))
watch(() => ui.loaded, () => setTimeout(detectBg, 60))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.hdr {
  position: fixed; top: 0; left: 0; right: 0; z-index: 120;
  height: var(--header-h);
  color: var(--paper);
  pointer-events: none;
  transition: transform 0.6s var(--ease), color 0.4s;
}
.hdr.is-light { color: var(--navy); }
.hdr.is-hidden { transform: translateY(-110%); }
.hdr__in { height: 100%; display: flex; align-items: center; justify-content: space-between; }
.hdr__logo, .hdr__menu { pointer-events: auto; }
.hdr__logo { display: flex; }

/* кнопка «Меню», как на lpas.com */
.hdr__menu {
  display: inline-flex; align-items: center; gap: 14px;
  height: 48px; padding: 0 8px 0 20px;
  border-radius: 0;
  background: rgba(23, 43, 53, 0.82);
  color: var(--paper);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  font-size: 16px; font-weight: 500;
  transition: background 0.3s;
}
.hdr__menu:hover { background: var(--teal); }
.hdr__burger { position: relative; width: 44px; height: 34px; border-left: 1px solid rgba(247, 248, 250, 0.18); }
.hdr__burger i { position: absolute; left: 12px; right: 4px; height: 1.5px; background: currentColor; transition: transform 0.5s var(--ease), top 0.5s var(--ease); }
.hdr__burger i:first-child { top: 13px; }
.hdr__burger i:last-child { top: 20px; }
.hdr__burger.is-open i:first-child { top: 16.5px; transform: rotate(45deg); }
.hdr__burger.is-open i:last-child { top: 16.5px; transform: rotate(-45deg); }

/* переключатель языков */
.hdr__right { display: flex; align-items: center; gap: 10px; pointer-events: auto; }
.langs { display: flex; height: 48px; background: rgba(28, 42, 52, 0.82); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.langs__btn { padding: 0 12px; font-size: 13px; font-weight: 500; color: rgba(255, 255, 255, 0.5); transition: color 0.3s; }
.langs__btn:hover, .langs__btn.is-on { color: var(--white); }
.langs__btn.is-on { box-shadow: inset 0 -2px 0 var(--cyan); }

/* полноэкранное меню */
.menu {
  position: fixed; inset: 0; z-index: 110; overflow-y: auto;
  color: var(--white);
  background: rgba(28, 42, 52, 0.9);
  backdrop-filter: blur(28px) saturate(0.8); -webkit-backdrop-filter: blur(28px) saturate(0.8);
}
.menu__in {
  min-height: 100%;
  padding-top: calc(var(--header-h) + 36px); padding-bottom: 40px;
  display: grid; grid-template-columns: 1.6fr 1fr; grid-template-rows: 1fr auto; column-gap: 40px; row-gap: 56px;
  position: relative;
}
.menu__in::before { content: ''; position: absolute; left: var(--gutter); right: var(--gutter); top: calc(var(--header-h) + 8px); height: 1px; background: rgba(255, 255, 255, 0.18); }
.menu__col { display: flex; flex-direction: column; align-items: flex-start; }
.menu__k { color: rgba(255, 255, 255, 0.45); font-size: 15px; margin-bottom: 18px; }
.menu__k--gap { margin-top: 56px; }
.menu__big, .menu__mid { display: flex; flex-direction: column; align-items: flex-start; }
.menu__link {
  position: relative;
  font-size: clamp(28px, 3.5vw, 56px); font-weight: 400; letter-spacing: -0.035em; line-height: 1.14;
  transition: color 0.3s;
}
.menu__link--mid { font-size: clamp(24px, 2.4vw, 38px); line-height: 1.3; }
.menu__link:hover { color: var(--cyan); }
.menu__link.router-link-exact-active::before { content: ''; position: absolute; left: -18px; top: 50%; width: 6px; height: 6px; background: currentColor; transform: translateY(-50%); }
.menu__k, .menu__link, .menu__soc, .menu__office {
  opacity: 0; transform: translateY(24px);
  animation: menuIn 0.8s var(--ease-out) forwards;
  animation-delay: calc(0.2s + var(--i, 10) * 0.04s);
}
@keyframes menuIn { to { opacity: 1; transform: none; } }
.menu__soc { align-self: end; display: flex; gap: 32px; font-size: 17px; }
.menu__office { align-self: end; display: flex; flex-direction: column; gap: 6px; font-size: 16px; align-items: flex-start; }
.menu__city { font-weight: 600; margin-bottom: 10px; }
.menu__u { border-bottom: 1px solid currentColor; padding-bottom: 2px; transition: color 0.3s; }
.menu__u:hover { color: var(--cyan); }
.menu-enter-active, .menu-leave-active { transition: opacity 0.5s var(--ease); }
.menu-enter-from, .menu-leave-to { opacity: 0; }
@media (max-width: 860px) {
  .menu__in { grid-template-columns: 1fr; grid-template-rows: auto; row-gap: 40px; }
  .menu__k--gap { margin-top: 32px; }
  .hdr__menu-label { display: none; }
  .hdr__menu { padding: 0 4px; }
  .hdr__burger { border-left: 0; }
  .langs__btn { padding: 0 8px; }
}
</style>
