<template>
  <!-- Страница «Контакты» по макету «Контакты.pdf»: слева тёмная панель с телефоном и реквизитами,
       справа карта с меткой офиса; ниже — заявка по группам полей -->
  <div class="con">
    <!-- ============ Первый экран: контакты + карта ============ -->
    <section class="con-top dark">
      <div class="container con-top__in">
        <div class="con-info">
          <h1 class="con-info__title">
            <span class="split-line"><span>{{ $t('nav.contacts') }}</span></span>
          </h1>
          <i class="con-info__dash" aria-hidden="true" />
          <a :href="site.phoneHref" class="con-info__phone">{{ site.phone }}</a>
          <dl class="con-info__dl">
            <div v-for="r in rows" :key="r.k" class="con-info__row">
              <dt>{{ r.k }}</dt>
              <dd>
                <a v-if="r.href" :href="r.href" target="_blank" rel="noopener">{{ r.v }}</a>
                <template v-else>
                  <span v-for="(l, i) in [].concat(r.v)" :key="i" class="con-info__line">{{ l }}</span>
                </template>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- карта: фрагмент OpenStreetMap с меткой офиса, маршрут — в Яндекс Картах -->
      <div class="con-map">
        <div class="con-map__canvas">
          <img src="/images/contacts/map.jpg" :alt="`Карта: ${site.address}`" />
          <div class="con-map__pin">
            <i class="con-map__halo" aria-hidden="true" />
            <i class="con-map__dot" aria-hidden="true" />
            <span class="con-map__label">{{ site.name }}</span>
          </div>
        </div>
        <a :href="site.mapUrl" target="_blank" rel="noopener" class="con-map__route">
          Построить маршрут
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" /></svg>
        </a>
        <span class="con-map__copy">© участники OpenStreetMap</span>
      </div>
    </section>

    <!-- ============ Заявка ============ -->
    <section class="con-req">
      <div class="container con-req__grid">
        <div class="con-req__side">
          <h2 class="con-h" v-reveal>
            <span class="split-line"><span>Расскажите</span></span>
            <span class="split-line"><span class="con-h__accent" style="transition-delay: 90ms">о задаче.</span></span>
          </h2>
          <p class="con-req__lead" v-reveal>Заполните форму, и инженер свяжется с вами, чтобы обсудить объект и формат работы: один этап или весь цикл.</p>

          <p class="con-label con-next__k">Что будет после заявки</p>
          <ol class="con-next" v-reveal="'next'">
            <li v-for="(s, i) in next" :key="s" :style="{ '--i': i }">
              <span>{{ pad(i + 1) }}</span>{{ s }}
            </li>
          </ol>
        </div>

        <form class="con-form" novalidate @submit.prevent="send">
          <div class="con-grp" role="group" aria-labelledby="cg-0">
            <p id="cg-0" class="con-label">Контактные данные</p>
            <div class="con-grp__fields">
              <label class="con-f">
                <span>Имя</span>
                <input v-model.trim="form.name" type="text" autocomplete="name" placeholder="Как к вам обращаться" required />
              </label>
              <label class="con-f">
                <span>Компания</span>
                <input v-model.trim="form.company" type="text" autocomplete="organization" placeholder="Название организации" />
              </label>
              <label class="con-f">
                <span>Телефон</span>
                <input v-model.trim="form.phone" type="tel" autocomplete="tel" placeholder="+998" required @input="maskPhone" />
              </label>
              <label class="con-f">
                <span>E-mail</span>
                <input v-model.trim="form.email" type="email" autocomplete="email" placeholder="mail@company.uz" />
              </label>
            </div>
          </div>

          <div class="con-grp" role="group" aria-labelledby="cg-1">
            <p id="cg-1" class="con-label">Направление</p>
            <div class="con-grp__fields">
              <div class="con-dirs">
                <span class="con-dirs__k">Выберите</span>
                <div class="con-dirs__list">
                  <button
                    v-for="d in dirs"
                    :key="d"
                    type="button"
                    class="con-chip"
                    :class="{ 'is-on': form.topics.includes(d) }"
                    :aria-pressed="form.topics.includes(d)"
                    @click="pick(d)"
                  >{{ d }}</button>
                </div>
              </div>
            </div>
          </div>

          <div class="con-grp" role="group" aria-labelledby="cg-2">
            <p id="cg-2" class="con-label">Задача</p>
            <div class="con-grp__fields">
              <label class="con-f con-f--area">
                <span>Описание</span>
                <textarea v-model.trim="form.message" rows="3" placeholder="Коротко опишите объект, объёмы и сроки" />
              </label>
              <label class="con-f con-f--file">
                <span>Файл</span>
                <input type="file" accept=".pdf,.doc,.docx,.dwg,.jpg,.jpeg,.png,.zip" @change="(e) => (form.file = e.target.files[0]?.name || '')" />
                <em>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11.5 5.5 6.3 10.7a1.5 1.5 0 0 0 2.1 2.1l5.6-5.6a3 3 0 0 0-4.2-4.2L4.2 8.6a4.5 4.5 0 0 0 6.4 6.4" /></svg>
                  {{ form.file || 'Прикрепить ТЗ или схему' }}
                </em>
              </label>

              <label class="con-check">
                <input v-model="form.agree" type="checkbox" required />
                <span>Согласен на обработку <router-link to="/privacy" target="_blank">персональных данных</router-link></span>
              </label>
              <p v-if="error" class="con-err" role="alert">{{ error }}</p>
              <button class="con-send" type="submit" :disabled="sending">
                {{ sending ? 'Отправляем…' : 'Отправить заявку' }}
                <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 9h15M10 3l6 6-6 6" /></svg>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { site } from '@/data/site'
import { submitLead } from '@/composables/ui'

const router = useRouter()
const pad = (n) => String(n).padStart(2, '0')

// ---------- строки под телефоном ----------
const linkedin = site.socials.find((s) => s.name === 'LinkedIn')
const rows = [
  { k: 'Адрес', v: [`${site.city}, ${site.district},`, site.street] },
  { k: 'Ориентир', v: site.landmark.replace(/^Ориентир:\s*/, '') },
  { k: 'Часы работы', v: site.hours },
  linkedin && { k: 'LinkedIn', v: linkedin.href.replace(/\/+$/, '').split('/').pop(), href: linkedin.href },
].filter(Boolean)

const next = ['Ответим в течение рабочего дня', 'Уточним задачу и исходные данные', 'Подготовим предложение по этапам']

// ---------- заявка ----------
const dirs = ['Водоснабжение', 'Канализация', 'Очистные', 'Изыскания', 'ТЭО', 'Надзор']
const form = reactive({ name: '', company: '', phone: '', email: '', topics: [], message: '', file: '', agree: false })
const pick = (d) => {
  const i = form.topics.indexOf(d)
  i === -1 ? form.topics.push(d) : form.topics.splice(i, 1)
}
const sending = ref(false)
const error = ref('')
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
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) return (error.value = 'Проверьте e-mail')
  if (!form.agree) return (error.value = 'Нужно согласие на обработку данных')
  sending.value = true
  try {
    await submitLead({ ...form, topics: [...form.topics], source: 'Страница контактов' })
    router.push({ name: 'thanks', query: { name: form.name } })
  } catch {
    error.value = `Не удалось отправить. Позвоните нам: ${site.phone}`
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.con {
  --grey: #6b788c;
  --hair: #e3e5e9;
  --accent: #438bb6;
  --field: #f1f5f8;
}
.con-h { font-family: var(--font-head); font-size: var(--h-size); font-weight: 500; letter-spacing: -0.03em; line-height: 1.08; color: var(--deep-2); }
.con-h__accent { color: var(--accent); }
.con-label { display: block; padding: 0; font-size: clamp(11px, 0.7vw, 13px); font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: var(--deep-2); }

/* ---------- Первый экран ---------- */
.con-top.dark { position: relative; background: var(--deep); overflow: hidden; }
.con-top__in { display: grid; grid-template-columns: 1fr 1fr; min-height: clamp(640px, 56.25vw, 1080px); }
.con-info { display: flex; flex-direction: column; padding: calc(var(--header-h) + clamp(56px, 7vw, 135px)) clamp(24px, 5.5vw, 105px) clamp(48px, 4.4vw, 84px) 0; }
.con-info__title { font-size: clamp(52px, 6.1vw, 118px); font-weight: 500; letter-spacing: -0.04em; line-height: 1; color: var(--white); }
.con-info__title .split-line > span { animation: titleUp 1.1s var(--ease-out) 0.3s both; transform: none; }
@keyframes titleUp { from { transform: translateY(105%); } }
.con-info__dash { display: block; width: clamp(36px, 2.5vw, 48px); height: 1px; margin-top: clamp(18px, 1.6vw, 30px); background: rgba(255, 255, 255, 0.5); }
.con-info__phone { align-self: flex-start; margin-top: clamp(56px, 6.9vw, 132px); font-size: clamp(34px, 3.2vw, 62px); font-weight: 400; letter-spacing: -0.035em; line-height: 1.1; color: #7fb2e5; transition: color 0.3s; }
.con-info__phone:hover { color: var(--white); }
.con-info__dl { margin: clamp(36px, 3.6vw, 70px) 0 0; border-top: 1px solid rgba(255, 255, 255, 0.14); }
.con-info__row { display: grid; grid-template-columns: minmax(0, 242fr) minmax(0, 614fr); gap: 16px; padding: clamp(14px, 1.3vw, 24px) 0; border-bottom: 1px solid rgba(255, 255, 255, 0.14); }
.con-info__row dt { padding-top: 0.25em; font-size: clamp(10px, 0.65vw, 12px); font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: rgba(255, 255, 255, 0.55); }
.con-info__row dd { margin: 0; font-size: clamp(14px, 0.95vw, 18px); line-height: 1.45; color: var(--white); }
.con-info__row dd a { border-bottom: 1px solid transparent; transition: border-color 0.3s; }
.con-info__row dd a:hover { border-color: currentColor; }
.con-info__line { display: block; }

/* карта занимает правую половину экрана до края */
.con-map { position: absolute; top: 0; bottom: 0; left: 50%; right: 0; overflow: hidden; background: #e8e9eb; container-type: size; }
/* подложка под шапкой — чтобы светлые надписи шапки читались поверх карты */
.con-map::before { content: ''; position: absolute; left: 0; right: 0; top: 0; z-index: 2; height: calc(var(--header-h) + 40px); background: linear-gradient(180deg, rgba(19, 33, 61, 0.72), rgba(19, 33, 61, 0)); pointer-events: none; }
/* холст карты всегда покрывает блок, метка остаётся на своём доме */
.con-map__canvas { position: absolute; left: 50%; top: 50%; width: max(100cqw, 100cqh * 20 / 11); height: max(100cqh, 100cqw * 11 / 20); transform: translate(-50%, -50%); }
.con-map__canvas img { width: 100%; height: 100%; object-fit: cover; filter: saturate(0.6); animation: mapIn 1.6s var(--ease-out) both; }
@keyframes mapIn { from { opacity: 0; transform: scale(1.06); } }
.con-map__pin { position: absolute; left: 59%; top: 53%; width: 0; height: 0; }
.con-map__halo { position: absolute; left: -62px; top: -62px; width: 124px; height: 124px; border-radius: 50%; background: rgba(22, 119, 199, 0.18); animation: halo 2.8s ease-out infinite; }
@keyframes halo { 0% { transform: scale(0.45); opacity: 1; } 100% { transform: scale(1.1); opacity: 0; } }
.con-map__dot { position: absolute; left: -11px; top: -11px; width: 22px; height: 22px; border-radius: 50%; background: var(--blue); border: 3px solid var(--white); box-shadow: 0 2px 8px rgba(19, 33, 61, 0.3); }
.con-map__label { position: absolute; left: 26px; bottom: 12px; padding: 7px 10px; background: var(--deep); color: var(--white); font-size: clamp(10px, 0.65vw, 12px); font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase; white-space: nowrap; }
.con-map__route { position: absolute; left: clamp(16px, 1.7vw, 32px); bottom: clamp(20px, 2.1vw, 40px); z-index: 2; display: inline-flex; align-items: center; gap: clamp(20px, 1.9vw, 36px); height: clamp(36px, 2.6vw, 48px); padding: 0 clamp(14px, 1.1vw, 20px); background: var(--white); color: var(--deep); font-size: clamp(10px, 0.7vw, 13px); font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; box-shadow: 0 2px 10px rgba(19, 33, 61, 0.12); transition: background 0.3s, color 0.3s; }
.con-map__route svg { width: 12px; fill: none; stroke: currentColor; stroke-width: 1.5; }
.con-map__route:hover { background: var(--deep-2); color: var(--white); }
.con-map__copy { position: absolute; right: 10px; bottom: 6px; z-index: 2; font-size: 10px; color: #55606e; }

/* ---------- Заявка ---------- */
.con-req { padding: clamp(72px, 6.3vw, 120px) 0 clamp(80px, 7vw, 135px); }
.con-req__grid { display: grid; grid-template-columns: minmax(0, 808fr) minmax(0, 992fr); gap: 0 32px; align-items: start; }
.con-req__side { max-width: 580px; }
.con-req__lead { margin-top: clamp(24px, 2.4vw, 46px); max-width: 28em; font-size: clamp(15px, 1.05vw, 20px); line-height: 1.6; color: var(--grey); }
.con-next__k { margin-top: clamp(56px, 5.6vw, 108px); color: var(--grey); }
.con-next { list-style: none; margin: clamp(16px, 1.4vw, 26px) 0 0; padding: 0; border-top: 1px solid var(--hair); }
.con-next li { display: flex; align-items: center; gap: clamp(24px, 2.6vw, 50px); min-height: clamp(48px, 3.3vw, 64px); border-bottom: 1px solid var(--hair); font-size: clamp(14px, 0.95vw, 18px); color: var(--deep-2); }
.con-next span { width: 2em; font-family: var(--font-head); font-size: clamp(12px, 0.8vw, 15px); font-weight: 500; color: var(--blue); }
.con-next.rv li { opacity: 0; transform: translateX(-16px); transition: opacity 0.8s var(--ease-out), transform 0.9s var(--ease-out); transition-delay: calc(var(--i) * 120ms); }
.con-next.is-in li { opacity: 1; transform: none; }

.con-form { display: flex; flex-direction: column; }
.con-grp { display: grid; grid-template-columns: minmax(0, 257fr) minmax(0, 735fr); padding: clamp(20px, 1.25vw, 24px) 0; border-bottom: 1px solid #dfe3e8; }
.con-grp:first-child { padding-top: 0; }
.con-grp:last-child { border-bottom: 0; }
.con-grp > .con-label { grid-column: 1; padding-top: clamp(18px, 1.5vw, 28px); }
.con-grp__fields { grid-column: 2; display: flex; flex-direction: column; gap: 8px; min-width: 0; }

.con-f { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: clamp(52px, 3.3vw, 64px); padding: 0 clamp(14px, 1.05vw, 20px); background: var(--field); cursor: text; }
.con-f > span { flex: none; font-size: clamp(13px, 0.8vw, 15px); color: var(--deep-2); }
.con-f input, .con-f textarea { flex: 1; min-width: 0; border: 0; background: transparent; outline: none; font: inherit; font-size: clamp(14px, 0.95vw, 17px); color: var(--deep-2); }
.con-f input { height: clamp(52px, 3.3vw, 64px); text-align: right; }
.con-f input::placeholder, .con-f textarea::placeholder { color: #9aa6b4; }
.con-f::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--blue); transform: scaleX(0); transform-origin: left; transition: transform 0.5s var(--ease); }
.con-f:focus-within::after { transform: scaleX(1); }
.con-f--area { flex-direction: column; align-items: stretch; gap: clamp(10px, 0.9vw, 16px); padding-top: clamp(14px, 1.1vw, 20px); padding-bottom: clamp(14px, 1.1vw, 20px); }
.con-f--area textarea { min-height: clamp(70px, 4.6vw, 88px); resize: vertical; line-height: 1.5; }
.con-f--file { cursor: pointer; }
.con-f--file input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.con-f--file em { display: inline-flex; align-items: center; gap: 8px; min-width: 0; font-style: normal; font-size: clamp(14px, 0.95vw, 17px); color: var(--blue); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.con-f--file svg { width: 14px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.4; }

.con-dirs { padding: clamp(16px, 1.25vw, 24px) clamp(14px, 1.05vw, 20px) clamp(18px, 1.4vw, 26px); background: var(--field); }
.con-dirs__k { font-size: clamp(13px, 0.8vw, 15px); color: var(--deep-2); }
.con-dirs__list { display: flex; flex-wrap: wrap; gap: 8px clamp(10px, 1.3vw, 26px); margin-top: clamp(12px, 1vw, 18px); }
.con-chip { height: clamp(32px, 1.9vw, 36px); padding: 0 clamp(12px, 0.75vw, 15px); background: var(--white); border: 1px solid #d6dbe2; font-size: clamp(12px, 0.75vw, 14px); font-weight: 500; color: var(--deep-2); transition: background 0.3s, color 0.3s, border-color 0.3s; }
.con-chip:hover { border-color: var(--deep-2); }
.con-chip.is-on { background: var(--deep-2); border-color: var(--deep-2); color: var(--white); }

.con-check { display: flex; gap: 10px; align-items: center; margin-top: clamp(16px, 1.6vw, 30px); font-size: clamp(12px, 0.75vw, 14px); color: var(--deep-2); cursor: pointer; }
.con-check input { width: 16px; height: 16px; margin: 0; flex: none; accent-color: var(--deep-2); }
.con-check a { text-decoration: underline; text-underline-offset: 3px; }
.con-err { font-size: 14px; color: #d9534f; }
.con-send { align-self: flex-start; display: inline-flex; align-items: center; gap: clamp(28px, 2.4vw, 46px); height: clamp(48px, 3.3vw, 64px); margin-top: clamp(16px, 1.5vw, 28px); padding: 0 clamp(20px, 1.4vw, 27px); background: var(--deep-2); color: var(--white); font-size: clamp(14px, 0.85vw, 16px); font-weight: 600; transition: background 0.3s; }
.con-send:hover { background: var(--blue); }
.con-send:disabled { opacity: 0.6; cursor: default; }
.con-send svg { width: 18px; fill: none; stroke: currentColor; stroke-width: 1.6; transition: transform 0.4s var(--ease); }
.con-send:hover svg { transform: translateX(4px); }

/* ---------- Планшет ---------- */
@media (max-width: 1000px) {
  .con-top__in { grid-template-columns: 1fr; min-height: 0; }
  .con-info { padding-right: 0; }
  .con-map { position: relative; left: auto; height: clamp(360px, 70vw, 560px); }
  .con-map::before { display: none; }
  .con-req__grid { grid-template-columns: 1fr; row-gap: 56px; }
  .con-req__side { max-width: 640px; }
}
/* ---------- Телефон ---------- */
@media (max-width: 640px) {
  .con-info__row { grid-template-columns: 1fr; gap: 4px; }
  .con-grp { grid-template-columns: 1fr; }
  .con-grp > .con-label { padding: 0 0 12px; }
  .con-grp__fields { grid-column: 1; }
  .con-f input, .con-f textarea { font-size: 16px; }
  .con-map__label { left: auto; right: -8px; bottom: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .con-info__title .split-line > span, .con-map__canvas img, .con-map__halo { animation: none; }
}
</style>
