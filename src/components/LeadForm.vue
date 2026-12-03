<template>
  <form class="lf" @submit.prevent="send" novalidate>
    <div class="lf__grid">
      <div class="field">
        <input id="lf-name" v-model.trim="form.name" type="text" placeholder=" " autocomplete="name" required />
        <label for="lf-name">Имя *</label>
      </div>
      <div class="field">
        <input id="lf-phone" v-model.trim="form.phone" type="tel" placeholder=" " autocomplete="tel" required @input="maskPhone" />
        <label for="lf-phone">Телефон *</label>
      </div>
      <div v-if="!compact" class="field">
        <input id="lf-company" v-model.trim="form.company" type="text" placeholder=" " autocomplete="organization" />
        <label for="lf-company">Организация</label>
      </div>
      <div v-if="!compact" class="field">
        <input id="lf-email" v-model.trim="form.email" type="email" placeholder=" " autocomplete="email" />
        <label for="lf-email">E-mail</label>
      </div>
      <div v-if="!compact" class="field lf__full">
        <textarea id="lf-msg" v-model.trim="form.message" placeholder=" " rows="3" />
        <label for="lf-msg">Опишите задачу или объект</label>
      </div>
    </div>

    <div v-if="!compact" class="lf__chips">
      <p class="mono lf__chips-k">Что нужно</p>
      <button
        v-for="s in topics"
        :key="s"
        type="button"
        class="tag lf__chip"
        :class="{ 'is-on': form.topics.includes(s) }"
        @click="toggle(s)"
      >{{ s }}</button>
    </div>

    <label class="check lf__agree">
      <input v-model="form.agree" type="checkbox" required />
      <span>Согласен(на) с <router-link to="/privacy" target="_blank">политикой конфиденциальности</router-link> и обработкой персональных данных</span>
    </label>

    <p v-if="error" class="lf__err" role="alert">{{ error }}</p>

    <button class="btn" :class="dark ? 'btn--cyan' : ''" type="submit" :disabled="sending">
      {{ sending ? 'Отправляем…' : submitText }}
      <svg class="arr" viewBox="0 0 18 18"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" /></svg>
    </button>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { submitLead, closeLead } from '@/composables/ui'

const props = defineProps({
  source: { type: String, default: 'Сайт' },
  compact: Boolean,
  dark: Boolean,
  submitText: { type: String, default: 'Отправить заявку' },
  extra: { type: Object, default: () => ({}) },
})

const router = useRouter()
const topics = ['ТЭО', 'ПСД', 'Детальный проект', 'Гидравлика', 'ОВОС / ESIA', 'Изыскания', 'SCADA', 'Надзор', 'Тендер']
const form = reactive({ name: '', phone: '+998 ', company: '', email: '', message: '', topics: [], agree: true })
const sending = ref(false)
const error = ref('')

const toggle = (s) => {
  const i = form.topics.indexOf(s)
  i === -1 ? form.topics.push(s) : form.topics.splice(i, 1)
}

const maskPhone = () => {
  let d = form.phone.replace(/\D/g, '')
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
    await submitLead({ ...form, ...props.extra, source: props.source })
    closeLead()
    router.push({ name: 'thanks', query: { name: form.name } })
  } catch {
    error.value = 'Не удалось отправить. Позвоните нам: +998 97 423 78 99'
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.lf { display: flex; flex-direction: column; gap: 28px; align-items: flex-start; width: 100%; }
.lf__grid { width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 8px 32px; }
.lf__full { grid-column: 1 / -1; }
.lf__chips { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.lf__chips-k { width: 100%; opacity: 0.6; margin-bottom: 4px; }
.lf__chip { cursor: pointer; transition: background 0.3s, color 0.3s, border-color 0.3s; }
.lf__chip.is-on { background: var(--cyan); border-color: var(--cyan); color: var(--navy); }
.lf__err { color: #d9534f; font-size: 14px; }
.lf__agree { opacity: 0.8; }
@media (max-width: 640px) { .lf__grid { grid-template-columns: 1fr; } }
</style>
