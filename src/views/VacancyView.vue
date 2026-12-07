<template>
  <!-- Страница вакансии по макету «Карьера · Вакансия»:
       крошки, метки отдела и статуса, название, строка параметров, «Откликнуться» / «Поделиться»;
       слева тёмная карточка «Коротко о вакансии» (прилипает при прокрутке), справа подводка и разделы
       «Чем предстоит заниматься», «Что для нас важно», «Что мы предлагаем»;
       тёмный блок с формой отклика и «Другие вакансии». -->
  <div v-if="v" class="vac">
    <!-- ============ Первый экран ============ -->
    <section class="vac-top">
      <div class="container">
        <nav class="vac-crumbs" aria-label="Навигация">
          <router-link to="/">{{ $t('nav.home') }}</router-link>
          <span aria-hidden="true">/</span>
          <router-link to="/career">{{ $t('nav.career') }}</router-link>
          <span aria-hidden="true">/</span>
          <span>{{ v.title }}</span>
        </nav>

        <div class="vac-tags">
          <span class="vac-tag">{{ v.dept }}</span>
          <span class="vac-tag vac-tag--on">Открыта</span>
        </div>

        <h1 class="vac-title">
          <span class="split-line is-in"><span>{{ v.full }}</span></span>
        </h1>

        <dl class="vac-facts">
          <div v-for="(f, i) in facts" :key="f.k" class="vac-fact" :style="{ '--i': i }">
            <dt>{{ f.k }}</dt>
            <dd>{{ f.v }}</dd>
          </div>
        </dl>

        <div class="vac-actions">
          <button type="button" class="vac-btn vac-btn--dark" @click="toApply">
            Откликнуться
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 9h15M10 3l6 6-6 6" /></svg>
          </button>
          <button type="button" class="vac-btn vac-btn--line" @click="share">
            {{ shared ? 'Ссылка скопирована' : 'Поделиться' }}
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 9h15M10 3l6 6-6 6" /></svg>
          </button>
          <p class="vac-date">Опубликовано {{ published }}</p>
        </div>
      </div>
    </section>

    <!-- ============ Описание ============ -->
    <section class="vac-body">
      <div class="container vac-body__grid">
        <aside class="vac-brief dark">
          <p class="vac-brief__k">Коротко о вакансии</p>
          <dl class="vac-brief__list">
            <div v-for="b in v.brief" :key="b.k">
              <dt>{{ b.k }}</dt>
              <dd>{{ b.v }}</dd>
            </div>
          </dl>
          <button type="button" class="vac-btn vac-btn--light vac-brief__btn" @click="toApply">
            Откликнуться
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 9h15M10 3l6 6-6 6" /></svg>
          </button>
          <p class="vac-brief__note">Отвечаем в течение 3 рабочих дней</p>
        </aside>

        <div class="vac-main">
          <p class="vac-lead" v-reveal>{{ v.intro[0] }} <span>{{ v.intro[1] }}</span></p>

          <section class="vac-sec">
            <p class="vac-sec__no">01</p>
            <h2 class="vac-h" v-reveal>Чем предстоит заниматься</h2>
            <ol class="vac-duties">
              <li v-for="(d, i) in v.duties" :key="d" v-reveal>
                <span class="vac-duties__no">{{ pad(i + 1) }}</span>
                <span>{{ d }}</span>
              </li>
            </ol>
          </section>

          <section class="vac-sec">
            <p class="vac-sec__no">02</p>
            <h2 class="vac-h" v-reveal>Что для нас важно</h2>
            <div class="vac-reqs" v-reveal>
              <div>
                <h3 class="vac-reqs__k">Обязательно</h3>
                <ul class="vac-dots"><li v-for="r in v.must" :key="r">{{ r }}</li></ul>
              </div>
              <div>
                <h3 class="vac-reqs__k">Будет плюсом</h3>
                <ul class="vac-dots"><li v-for="r in v.plus" :key="r">{{ r }}</li></ul>
              </div>
            </div>
          </section>

          <section class="vac-sec">
            <p class="vac-sec__no">03</p>
            <h2 class="vac-h" v-reveal>Что мы предлагаем</h2>
            <ul class="vac-offers">
              <li v-for="(o, i) in offerList" :key="o.title" class="vac-offer" v-reveal>
                <span class="vac-offer__no">{{ pad(i + 1) }}</span>
                <h3 class="vac-offer__title">{{ o.title }}</h3>
                <p class="vac-offer__text">{{ o.text }}</p>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>

    <!-- ============ Отклик ============ -->
    <section id="vac-apply" class="vac-apply dark">
      <div class="container vac-apply__grid">
        <div>
          <h2 class="vac-h vac-apply__title" v-reveal>Откликнуться<br /><span>на вакансию</span></h2>
          <p class="vac-apply__text" v-reveal>{{ v.title }} · {{ v.dept }}. Ответим в течение трёх рабочих дней.</p>
        </div>

        <form class="vac-form" novalidate @submit.prevent="send">
          <label class="vac-f">
            <span class="vac-f__k">Имя</span>
            <input ref="nameEl" v-model.trim="form.name" type="text" autocomplete="name" placeholder="Имя и фамилия" required />
          </label>
          <label class="vac-f">
            <span class="vac-f__k">Телефон</span>
            <input v-model.trim="form.phone" type="tel" autocomplete="tel" placeholder="+998" required @input="maskPhone" />
          </label>

          <div class="vac-form__full">
            <p class="vac-f__k">Вакансия</p>
            <p class="vac-chip">{{ v.title }}</p>
          </div>

          <!-- резюме: перетащить файл или выбрать по клику -->
          <label
            class="vac-drop vac-form__full"
            :class="{ 'is-over': over, 'is-set': form.file }"
            @dragenter.prevent="over = true"
            @dragover.prevent="over = true"
            @dragleave.prevent="over = false"
            @drop.prevent="onDrop"
          >
            <input ref="fileEl" type="file" accept=".pdf,.doc,.docx" @change="onFile($event.target.files[0])" />
            <svg class="vac-drop__ic" viewBox="0 0 24 28" aria-hidden="true"><path d="M15 1H3.5A1.5 1.5 0 0 0 2 2.5v23A1.5 1.5 0 0 0 3.5 27h17a1.5 1.5 0 0 0 1.5-1.5V8Zm0 0v7h7M12 21v-9m-3.5 3.5L12 12l3.5 3.5" /></svg>
            <span class="vac-drop__txt">
              <strong>{{ form.file ? form.file.name : 'Перетащите резюме или выберите файл' }}</strong>
              <em>{{ form.file ? size(form.file.size) : 'PDF, DOC, DOCX до 10 МБ' }}</em>
            </span>
            <button v-if="form.file" type="button" class="vac-drop__x" aria-label="Убрать файл" @click.prevent="clearFile">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13" /></svg>
            </button>
          </label>

          <label class="vac-check vac-form__full">
            <input v-model="form.agree" type="checkbox" required />
            <i aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2 6.5l2.5 2.5L10 3.5" /></svg></i>
            <span>Согласен на обработку <router-link to="/privacy" target="_blank">персональных данных</router-link></span>
          </label>

          <p v-if="error" class="vac-err vac-form__full" role="alert">{{ error }}</p>

          <button class="vac-btn vac-btn--light vac-send vac-form__full" type="submit" :disabled="sending">
            {{ sending ? 'Отправляем…' : 'Отправить отклик' }}
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 9h15M10 3l6 6-6 6" /></svg>
          </button>
        </form>
      </div>
    </section>

    <!-- ============ Другие вакансии ============ -->
    <section v-if="others.length" class="vac-more">
      <div class="container">
        <div class="vac-more__head">
          <h2 class="vac-h" v-reveal>Другие вакансии</h2>
          <router-link to="/career#vacancies" class="vac-btn vac-btn--line">
            Все вакансии
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 9h15M10 3l6 6-6 6" /></svg>
          </router-link>
        </div>
        <ul class="vac-more__list">
          <li v-for="o in others" :key="o.id"><VacancyRow :v="o" /></li>
        </ul>
      </div>
    </section>
  </div>
  <NotFoundView v-else />
</template>

<script setup>
import { computed, onBeforeUnmount, reactive, ref, watch, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { vacancies, getVacancy, offers } from '@/data/vacancies'
import { getLenis, submitLead } from '@/composables/ui'
import VacancyRow from '@/components/VacancyRow.vue'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const router = useRouter()
const v = computed(() => getVacancy(route.params.id))
const pad = (n) => String(n).padStart(2, '0')

watchEffect(() => {
  if (v.value) document.title = `${v.value.title} — Карьера — Water Engineering-Pro`
})

// строка параметров
const facts = computed(() => [
  { k: 'Отдел', v: v.value.dept.replace(/ отдел$/, '') },
  { k: 'Формат', v: v.value.formatLong || v.value.format },
  { k: 'Город', v: v.value.city },
  { k: 'Опыт', v: v.value.exp },
  { k: 'Доход', v: v.value.income || 'По договорённости' },
])
const published = computed(() =>
  new Date(v.value.published).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/\s?г\.$/, ''),
)
const offerList = computed(() => v.value.offers || offers)
// в «Других вакансиях» — три следующие по списку
const others = computed(() => {
  const i = vacancies.findIndex((x) => x.id === v.value.id)
  return [...vacancies.slice(i + 1), ...vacancies.slice(0, i)].slice(0, 3)
})

// «Откликнуться» — прокрутка к форме, затем фокус на имени
const nameEl = ref(null)
let focusT
function toApply() {
  const el = document.getElementById('vac-apply')
  if (!el) return
  const l = getLenis()
  l ? l.scrollTo(el, { duration: 1.2 }) : el.scrollIntoView({ behavior: 'smooth' })
  clearTimeout(focusT)
  focusT = setTimeout(() => nameEl.value?.focus({ preventScroll: true }), 1250)
}

// «Поделиться» — системное меню, а где его нет — копируем ссылку
const shared = ref(false)
let shareT
async function share() {
  const url = location.href
  try {
    if (navigator.share) return await navigator.share({ title: v.value.full, url })
    await navigator.clipboard.writeText(url)
    shared.value = true
    clearTimeout(shareT)
    shareT = setTimeout(() => (shared.value = false), 2200)
  } catch { /* пользователь закрыл меню */ }
}
onBeforeUnmount(() => { clearTimeout(focusT); clearTimeout(shareT) })

// ---------- отклик ----------
const form = reactive({ name: '', phone: '', file: null, agree: false })
const fileEl = ref(null)
const over = ref(false)
const sending = ref(false)
const error = ref('')
// поле исправили — ошибка уходит
watch(() => [form.name, form.phone, form.agree], () => (error.value = ''))
const MAX = 10 * 1024 * 1024
const size = (b) => (b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} КБ` : `${(b / 1024 / 1024).toFixed(1).replace('.', ',')} МБ`)

function onFile(f) {
  error.value = ''
  if (!f) return
  if (!/\.(pdf|docx?)$/i.test(f.name)) return (error.value = 'Резюме — в формате PDF, DOC или DOCX')
  if (f.size > MAX) return (error.value = 'Файл больше 10 МБ')
  form.file = f
}
function onDrop(e) {
  over.value = false
  onFile(e.dataTransfer?.files?.[0])
}
function clearFile() {
  form.file = null
  if (fileEl.value) fileEl.value.value = ''
}
const maskPhone = () => {
  let d = form.phone.replace(/\D/g, '')
  if (!d) return (form.phone = '')
  if (!d.startsWith('998')) d = '998' + d
  d = d.slice(0, 12)
  const p = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter(Boolean)
  form.phone = '+' + p.join(' ')
}
async function send() {
  error.value = ''
  if (!form.name) return (error.value = 'Укажите имя')
  if (form.phone.replace(/\D/g, '').length < 12) return (error.value = 'Укажите телефон полностью')
  if (!form.agree) return (error.value = 'Нужно согласие на обработку данных')
  sending.value = true
  try {
    await submitLead({ name: form.name, phone: form.phone, file: form.file?.name || '', position: v.value.title, source: `Вакансия: ${v.value.title}` })
    router.push({ name: 'thanks', query: { name: form.name, type: 'career' } })
  } catch {
    error.value = 'Не удалось отправить. Позвоните нам: +998 97 423 78 99'
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.vac { --grey: #6b788c; --hair: #e3e5e9; --accent: #438bb6; --soft: #7fb2d6; }
.vac-h { font-family: var(--font-head); font-size: var(--h-size); font-weight: 500; letter-spacing: -0.03em; line-height: 1.08; color: var(--deep-2); }

/* ---------- кнопки ---------- */
.vac-btn {
  position: relative; isolation: isolate; overflow: hidden; display: inline-flex; align-items: center; justify-content: space-between;
  gap: clamp(28px, 3.1vw, 60px); height: clamp(52px, 3.35vw, 64px); padding: 0 clamp(22px, 1.6vw, 30px);
  font-size: clamp(15px, 0.95vw, 18px); font-weight: 500; white-space: nowrap; transition: color 0.4s, border-color 0.4s;
}
.vac-btn svg { width: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.5; transition: transform 0.4s var(--ease); }
.vac-btn:hover svg { transform: translateX(4px); }
.vac-btn::before { content: ''; position: absolute; inset: 0; z-index: -1; transform: scaleX(0); transform-origin: right; transition: transform 0.5s var(--ease); }
.vac-btn:hover::before { transform: scaleX(1); transform-origin: left; }
.vac-btn--dark { background: var(--deep-2); color: var(--white); }
.vac-btn--dark::before { background: var(--blue); }
.vac-btn--line { border: 1px solid #c9ced6; color: var(--deep-2); }
.vac-btn--line::before { background: var(--deep-2); }
.vac-btn--line:hover { color: var(--white); border-color: var(--deep-2); }
.vac-btn--light { background: var(--white); color: var(--deep-2); }
.vac-btn--light::before { background: var(--soft); }
.vac-btn:disabled { opacity: 0.6; cursor: default; }

/* ---------- первый экран ---------- */
.vac-top { padding: calc(var(--header-h) + clamp(40px, 4.6vw, 88px)) 0 0; }
.vac-crumbs { display: flex; flex-wrap: wrap; gap: 10px; font-size: clamp(13px, 0.85vw, 16px); color: #8a96a8; }
.vac-crumbs a:hover { color: var(--deep-2); }
.vac-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: clamp(14px, 1vw, 18px); }
.vac-tag { display: inline-flex; align-items: center; height: clamp(34px, 2.1vw, 40px); padding: 0 clamp(12px, 0.85vw, 16px); border: 1px solid #dcdfe4; font-size: clamp(13px, 0.85vw, 16px); color: var(--deep-2); }
.vac-tag--on { border-color: #b9d8f0; background: #eef6fc; color: var(--blue); }
.vac-title { max-width: 18em; margin-top: clamp(18px, 1.6vw, 30px); font-family: var(--font-head); font-size: clamp(36px, 4.2vw, 80px); font-weight: 500; letter-spacing: -0.035em; line-height: 1.05; color: var(--deep-2); }
.vac-title .split-line > span { animation: vacUp 1.1s var(--ease-out) 0.2s both; transform: none; }
@keyframes vacUp { from { transform: translateY(105%); } }

.vac-facts { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); margin: clamp(40px, 3.6vw, 70px) 0 0; border-top: 1px solid var(--hair); border-bottom: 1px solid var(--hair); }
.vac-fact { min-width: 0; padding: clamp(16px, 1.1vw, 21px) clamp(14px, 1.25vw, 24px) clamp(18px, 1.3vw, 26px); border-left: 1px solid var(--hair); animation: vacFade 0.9s var(--ease-out) both; animation-delay: calc(0.45s + var(--i) * 0.08s); }
.vac-fact:first-child { padding-left: 0; border-left: 0; }
@keyframes vacFade { from { opacity: 0; transform: translateY(12px); } }
.vac-fact dt { font-size: clamp(11px, 0.7vw, 13px); font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: #8a96a8; }
.vac-fact dd { margin: clamp(6px, 0.5vw, 10px) 0 0; font-size: clamp(16px, 1.25vw, 24px); font-weight: 500; letter-spacing: -0.01em; line-height: 1.3; color: var(--deep-2); }

.vac-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: clamp(28px, 2.5vw, 48px); }
.vac-date { margin-left: auto; font-size: clamp(13px, 0.85vw, 16px); color: #8a96a8; }

/* ---------- описание ---------- */
.vac-body { padding: clamp(72px, 7.3vw, 140px) 0 clamp(80px, 7.8vw, 150px); }
.vac-body__grid { display: grid; grid-template-columns: minmax(0, 520fr) minmax(0, 1100fr); gap: clamp(40px, 9.4vw, 180px); align-items: start; }

.vac-brief { position: sticky; top: calc(var(--header-h) + 24px); padding: clamp(32px, 2.6vw, 50px) clamp(24px, 2.1vw, 40px) clamp(28px, 2.1vw, 40px); background: var(--deep); }
.vac-brief__k { font-size: clamp(11px, 0.7vw, 13px); font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--soft); }
.vac-brief__list { margin: clamp(18px, 1.4vw, 26px) 0 0; }
.vac-brief__list div { display: grid; grid-template-columns: clamp(96px, 7.8vw, 150px) minmax(0, 1fr); gap: 12px; padding: clamp(14px, 1.05vw, 20px) 0; border-top: 1px solid rgba(255, 255, 255, 0.12); }
.vac-brief__list dt { font-size: clamp(13px, 0.85vw, 16px); color: #8a96a8; }
.vac-brief__list dd { margin: 0; font-size: clamp(15px, 0.98vw, 19px); line-height: 1.45; color: var(--white); }
.vac-brief__btn { width: 100%; margin-top: clamp(10px, 0.8vw, 16px); }
.vac-brief__note { margin-top: clamp(14px, 1vw, 18px); font-size: clamp(12px, 0.75vw, 14px); color: #8a96a8; }

.vac-lead { font-size: clamp(20px, 1.67vw, 32px); font-weight: 400; letter-spacing: -0.01em; line-height: 1.32; color: var(--deep-2); }
.vac-lead span { color: var(--accent); }
.vac-sec { margin-top: clamp(64px, 7vw, 136px); }
.vac-sec__no { margin-bottom: clamp(10px, 0.8vw, 16px); font-size: clamp(12px, 0.75vw, 14px); font-weight: 500; color: var(--blue); }
.vac-sec .vac-h { margin-bottom: clamp(24px, 2.1vw, 40px); }

.vac-duties { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--hair); }
.vac-duties li { display: grid; grid-template-columns: clamp(48px, 4.2vw, 80px) minmax(0, 1fr); align-items: baseline; padding: clamp(16px, 1.25vw, 24px) 0; border-bottom: 1px solid var(--hair); font-size: clamp(16px, 1.05vw, 20px); line-height: 1.45; color: var(--deep-2); }
.vac-duties__no { font-size: clamp(12px, 0.75vw, 14px); font-weight: 500; color: var(--blue); }

.vac-reqs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(24px, 2.6vw, 50px); }
.vac-reqs__k { font-size: clamp(16px, 1vw, 19px); font-weight: 500; color: var(--deep-2); }
.vac-dots { list-style: none; margin: clamp(14px, 1.1vw, 20px) 0 0; padding: 0; display: flex; flex-direction: column; gap: clamp(10px, 0.8vw, 15px); }
.vac-dots li { position: relative; padding-left: 24px; font-size: clamp(15px, 1.05vw, 20px); line-height: 1.5; color: var(--deep-2); }
.vac-dots li::before { content: ''; position: absolute; left: 2px; top: 0.66em; width: 5px; height: 5px; border-radius: 50%; background: var(--blue); }

/* «Что мы предлагаем»: карточки в две колонки, правая чуть ниже */
.vac-offers { list-style: none; margin: 0; padding: 0 0 clamp(32px, 2.5vw, 48px); display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(16px, 1.25vw, 24px); }
.vac-offer { min-height: clamp(150px, 9.4vw, 180px); padding: clamp(22px, 1.7vw, 32px); background: #f2fafe; }
.vac-offer:nth-child(even) { position: relative; top: clamp(32px, 2.5vw, 48px); }
.vac-offer__no { font-size: clamp(12px, 0.75vw, 14px); font-weight: 500; color: var(--blue); }
.vac-offer__title { margin-top: clamp(12px, 0.9vw, 16px); font-size: clamp(19px, 1.35vw, 26px); font-weight: 500; letter-spacing: -0.01em; color: var(--deep-2); }
.vac-offer__text { margin-top: clamp(8px, 0.6vw, 12px); font-size: clamp(14px, 0.95vw, 18px); line-height: 1.5; color: var(--grey); }

/* ---------- отклик ---------- */
.vac-apply { padding: clamp(72px, 7.3vw, 140px) 0; background: var(--deep); }
.vac-apply__grid { display: grid; grid-template-columns: minmax(0, 950fr) minmax(0, 850fr); gap: clamp(40px, 4vw, 80px); align-items: start; }
.vac-apply__title { color: var(--white); }
.vac-apply__title span { color: var(--soft); }
.vac-apply__text { max-width: 34em; margin-top: clamp(18px, 1.6vw, 30px); font-size: clamp(15px, 1.05vw, 20px); line-height: 1.55; color: rgba(255, 255, 255, 0.7); }

.vac-form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(24px, 1.9vw, 36px) clamp(20px, 2.4vw, 46px); }
.vac-form__full { grid-column: 1 / -1; }
.vac-f { position: relative; display: block; }
.vac-f__k { display: block; font-size: clamp(11px, 0.7vw, 13px); font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255, 255, 255, 0.55); }
.vac-f input { width: 100%; height: clamp(48px, 3.1vw, 60px); padding: 0; border: 0; border-bottom: 1px solid rgba(255, 255, 255, 0.28); border-radius: 0; background: transparent; outline: none; font: inherit; font-size: clamp(17px, 1.2vw, 23px); color: var(--white); }
.vac-f input::placeholder { color: rgba(255, 255, 255, 0.42); }
.vac-f::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--soft); transform: scaleX(0); transform-origin: left; transition: transform 0.6s var(--ease); }
.vac-f:focus-within::after { transform: scaleX(1); }
.vac-chip { display: inline-flex; align-items: center; height: clamp(42px, 2.4vw, 46px); margin-top: 12px; padding: 0 clamp(18px, 1.45vw, 28px); background: var(--white); font-size: clamp(14px, 0.9vw, 17px); font-weight: 500; color: var(--deep-2); }

.vac-drop { position: relative; display: flex; align-items: center; gap: clamp(16px, 1.25vw, 24px); min-height: clamp(112px, 7.3vw, 140px); padding: 20px clamp(20px, 2.2vw, 42px); border: 1px dashed rgba(255, 255, 255, 0.3); background: rgba(255, 255, 255, 0.04); cursor: pointer; transition: border-color 0.3s, background-color 0.3s; }
.vac-drop:hover, .vac-drop.is-over, .vac-drop:focus-within { border-color: var(--soft); background: rgba(127, 178, 214, 0.08); }
.vac-drop input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.vac-drop__ic { width: 26px; flex: none; fill: none; stroke: var(--soft); stroke-width: 1.3; stroke-linejoin: round; stroke-linecap: round; }
.vac-drop__txt { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.vac-drop__txt strong { font-size: clamp(16px, 1.1vw, 21px); font-weight: 500; color: var(--white); overflow-wrap: anywhere; }
.vac-drop__txt em { font-style: normal; font-size: clamp(13px, 0.8vw, 15px); color: rgba(255, 255, 255, 0.5); }
.vac-drop__x { margin-left: auto; flex: none; width: 36px; height: 36px; display: grid; place-items: center; border: 1px solid rgba(255, 255, 255, 0.25); color: var(--white); transition: border-color 0.3s; }
.vac-drop__x:hover { border-color: var(--white); }
.vac-drop__x svg { width: 12px; fill: none; stroke: currentColor; stroke-width: 1.5; }

.vac-check { display: flex; align-items: center; gap: 14px; font-size: clamp(14px, 0.85vw, 16px); color: rgba(255, 255, 255, 0.75); cursor: pointer; }
.vac-check input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.vac-check i { flex: none; width: 20px; height: 20px; display: grid; place-items: center; border: 1px solid rgba(255, 255, 255, 0.5); transition: background-color 0.2s, border-color 0.2s; }
.vac-check i svg { width: 12px; fill: none; stroke: var(--deep); stroke-width: 1.8; opacity: 0; transition: opacity 0.2s; }
.vac-check input:checked + i { background: var(--white); border-color: var(--white); }
.vac-check input:checked + i svg { opacity: 1; }
.vac-check input:focus-visible + i { outline: 2px solid var(--soft); outline-offset: 2px; }
.vac-check a { text-decoration: underline; text-underline-offset: 3px; }
.vac-err { font-size: 14px; color: #ff8a80; }
.vac-send { width: 100%; }

/* ---------- другие вакансии ---------- */
.vac-more { padding: clamp(72px, 7.3vw, 140px) 0 clamp(80px, 8.3vw, 160px); }
.vac-more__head { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; margin-bottom: clamp(32px, 3vw, 58px); }
.vac-more__list { --vrow-bg: #f6f8fa; list-style: none; margin: 0; padding: 0; border-top: 1px solid #d9dce1; }
.vac-more__list li { border-bottom: 1px solid #d9dce1; }

/* ---------- планшет ---------- */
@media (max-width: 1100px) {
  .vac-body__grid { grid-template-columns: 1fr; gap: 56px; }
  .vac-brief { position: static; order: 2; }
  .vac-apply__grid { grid-template-columns: 1fr; }
  .vac-facts { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .vac-fact:nth-child(4) { padding-left: 0; border-left: 0; }
  .vac-fact:nth-child(n + 4) { border-top: 1px solid var(--hair); }
}
/* ---------- телефон ---------- */
@media (max-width: 700px) {
  .vac-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .vac-fact:nth-child(n) { padding-left: 14px; border-left: 1px solid var(--hair); border-top: 0; }
  .vac-fact:nth-child(odd) { padding-left: 0; border-left: 0; }
  .vac-fact:nth-child(n + 3) { border-top: 1px solid var(--hair); }
  .vac-date { margin-left: 0; flex-basis: 100%; }
  .vac-actions .vac-btn { flex: 1 1 auto; }
  .vac-reqs, .vac-offers { grid-template-columns: 1fr; }
  .vac-offer:nth-child(even) { top: 0; }
  .vac-offers { padding-bottom: 0; }
  .vac-form { grid-template-columns: 1fr; }
  .vac-f input { font-size: 17px; }
  .vac-more__head { flex-direction: column; align-items: flex-start; }
}
@media (prefers-reduced-motion: reduce) {
  .vac-title .split-line > span, .vac-fact { animation: none; }
}
</style>
