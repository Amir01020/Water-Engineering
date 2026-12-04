import { reactive } from 'vue'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const ui = reactive({
  leadOpen: false,
  leadSource: '',
  menuOpen: false,
  curtain: false, // показывается «смена листа» при переходе
  curtainLabel: '',
  loaded: false,
  intro: false, // прелоадер начал уходить — первый экран уже виден
  heroSeen: false, // видео на главной уже проявлялось в этом визите
})

export function openLead(source = '') {
  ui.leadSource = source
  ui.leadOpen = true
}
export function closeLead() {
  ui.leadOpen = false
}

let lenis = null
export function initLenis() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return lenis
  // плавный, неторопливый скролл: меньше пикселей за один шаг колеса/тачпада и дольше «докатывается»
  // (lerp — доля пути за кадр: чем меньше, тем мягче; при заданном lerp duration на колесо не влияет)
  lenis = new Lenis({ lerp: 0.07, wheelMultiplier: 0.7, touchMultiplier: 1, smoothWheel: true, duration: 1.4 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}
export const getLenis = () => lenis
export function lockScroll(lock) {
  if (lenis) lock ? lenis.stop() : lenis.start()
  document.documentElement.style.overflow = lock ? 'hidden' : ''
}

// Заглушка отправки формы — подключите сюда backend / Telegram-бота / CRM.
export async function submitLead(payload) {
  console.info('[lead]', payload)
  await new Promise((r) => setTimeout(r, 600))
  return { ok: true }
}

export { gsap, ScrollTrigger }
