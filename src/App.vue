<template>
  <Preloader v-if="!ui.loaded" @out="ui.intro = true" @done="ui.loaded = true" />
  <SiteHeader />

  <main id="main">
    <router-view v-slot="{ Component, route }">
      <!-- Переход как на harkcap.com: новая страница выезжает снизу поверх старой -->
      <Transition :css="false" @before-leave="beforeLeave" @leave="leave" @enter="enter" @after-enter="afterEnter">
        <div :key="route.path" class="page">
          <component :is="Component" />
          <SiteFooter v-if="!route.meta.bare" :cta="!route.meta.noCta" />
        </div>
      </Transition>
    </router-view>
  </main>

  <LeadModal />
  <CookieConsent />
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import LeadModal from '@/components/LeadModal.vue'
import CookieConsent from '@/components/CookieConsent.vue'
import Preloader from '@/components/Preloader.vue'
import { ui, initLenis, getLenis, ScrollTrigger } from '@/composables/ui'

const router = useRouter()
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const DUR = 1000
const EASE = 'cubic-bezier(0.76, 0, 0.24, 1)'
let fromY = 0

router.beforeEach((to, from) => {
  ui.menuOpen = false
  fromY = window.scrollY
  return true
})

// старая страница замирает на месте
function beforeLeave(el) {
  el.style.position = 'fixed'
  el.style.top = `${-fromY}px`
  el.style.left = '0'
  el.style.width = '100%'
  el.style.zIndex = '1'
  el.style.pointerEvents = 'none'
}

// старая остаётся под новой, пока та не накроет её целиком
function leave(el, done) {
  setTimeout(done, reduce ? 0 : DUR)
}

// новая выезжает снизу и накрывает её
function enter(el, done) {
  getLenis()?.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
  if (reduce) return done()
  el.style.position = 'relative'
  el.style.zIndex = '2'
  el.style.transform = 'translate3d(0, 100vh, 0)'
  void el.offsetHeight
  el.style.transition = `transform ${DUR}ms ${EASE}`
  el.style.transform = 'translate3d(0, 0, 0)'
  setTimeout(done, DUR)
}

async function afterEnter(el) {
  el.removeAttribute('style')
  ScrollTrigger.refresh()
  window.dispatchEvent(new Event('scroll'))
  const hash = router.currentRoute.value.hash
  if (hash) {
    await wait(100)
    const target = document.querySelector(hash)
    const l = getLenis()
    if (target) l ? l.scrollTo(target, { offset: -90 }) : target.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  initLenis()
})
</script>
