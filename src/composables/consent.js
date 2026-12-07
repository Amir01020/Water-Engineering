import { reactive } from 'vue'

// Согласие на cookie.
// Выбор хранится в localStorage (это само по себе «необходимое» хранение) и спрашивается заново
// через 12 месяцев или при смене версии (VERSION — увеличить, если поменялся состав cookie).
// Сейчас на сайте нет аналитики и рекламы, поэтому выбор только запоминается. Когда их подключат
// (Яндекс Метрика, Google Analytics, пиксели), загружать их нужно только при consent.analytics / consent.marketing
// и слушать событие 'wep:consent' — оно приходит при каждом сохранении выбора.
const KEY = 'wep-cookie-consent'
const VERSION = 1
const TTL = 365 * 24 * 60 * 60 * 1000

function read() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY))
    if (!v || v.v !== VERSION || Date.now() - new Date(v.date).getTime() > TTL) return null
    return v
  } catch {
    return null
  }
}

const saved = read()

export const consent = reactive({
  decided: !!saved, // пользователь уже сделал выбор — баннер не показываем
  analytics: saved?.analytics ?? false,
  marketing: saved?.marketing ?? false,
  settingsOpen: false,
})

export function saveConsent({ analytics, marketing }) {
  consent.analytics = !!analytics
  consent.marketing = !!marketing
  consent.decided = true
  consent.settingsOpen = false
  const data = { v: VERSION, analytics: consent.analytics, marketing: consent.marketing, date: new Date().toISOString() }
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
  } catch { /* приватный режим — выбор действует до закрытия вкладки */ }
  window.dispatchEvent(new CustomEvent('wep:consent', { detail: data }))
}

export const acceptAll = () => saveConsent({ analytics: true, marketing: true })
export const rejectOptional = () => saveConsent({ analytics: false, marketing: false })
export const openCookieSettings = () => { consent.settingsOpen = true }
export const closeCookieSettings = () => { consent.settingsOpen = false }
