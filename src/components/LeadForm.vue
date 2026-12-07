<template>
  <form class="lf" @submit.prevent="send" novalidate>
    <div class="lf__grid">
      <div class="field">
        <input :id="`${uid}-name`" v-model.trim="form.name" type="text" placeholder=" " autocomplete="name" required />
        <label :for="`${uid}-name`">Имя *</label>
      </div>
      <div class="field">
        <input :id="`${uid}-phone`" v-model.trim="form.phone" type="tel" placeholder=" " autocomplete="tel" required @input="maskPhone" />
        <label :for="`${uid}-phone`">Телефон *</label>
      </div>

      <!-- анкета кандидата: вакансии, резюме, опыт -->
      <template v-if="job">
        <MultiSelect :id="`${uid}-vac`" v-model="form.positions" :options="positions" label="Интересующая вакансия" class="lf__full" />
        <label class="lf__file lf__full">
          <input type="file" accept=".pdf,.doc,.docx" @change="(e) => (form.file = e.target.files[0]?.name || '')" />
          <span class="lf__file-k">Резюме</span>
          <span class="lf__file-v" :class="{ 'is-set': form.file }">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11.5 5.5 6.3 10.7a1.5 1.5 0 0 0 2.1 2.1l5.6-5.6a3 3 0 0 0-4.2-4.2L4.2 8.6a4.5 4.5 0 0 0 6.4 6.4" /></svg>
            {{ form.file || 'Прикрепить PDF или DOC' }}
          </span>
        </label>
        <div class="field lf__full">
          <textarea :id="`${uid}-msg`" v-model.trim="form.message" placeholder=" " rows="2" />
          <label :for="`${uid}-msg`">Коротко об опыте</label>
        </div>
      </template>

      <template v-else-if="!compact">
        <div class="field">
          <input :id="`${uid}-company`" v-model.trim="form.company" type="text" placeholder=" " autocomplete="organization" />
          <label :for="`${uid}-company`">Организация</label>
        </div>
        <div class="field">
          <input :id="`${uid}-email`" v-model.trim="form.email" type="email" placeholder=" " autocomplete="email" />
          <label :for="`${uid}-email`">E-mail</label>
        </div>
        <MultiSelect :id="`${uid}-topics`" v-model="form.topics" :options="topics" label="Что нужно" class="lf__full" />
        <div class="field lf__full">
          <textarea :id="`${uid}-msg`" v-model.trim="form.message" placeholder=" " rows="2" />
          <label :for="`${uid}-msg`">Опишите задачу или объект</label>
        </div>
      </template>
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
import { vacancies } from '@/data/vacancies'
import MultiSelect from './MultiSelect.vue'

const props = defineProps({
  source: { type: String, default: 'Сайт' },
  compact: Boolean,
  dark: Boolean,
  job: Boolean, // анкета кандидата вместо заявки на проект
  submitText: { type: String, default: 'Отправить заявку' },
  extra: { type: Object, default: () => ({}) },
})

const router = useRouter()
const uid = `lf${Math.random().toString(36).slice(2, 7)}`
const topics = ['ТЭО', 'ПСД', 'Детальный проект', 'Гидравлика', 'ОВОС / ESIA', 'Изыскания', 'SCADA', 'Надзор', 'Тендер']
const positions = [...vacancies.map((v) => v.title), 'Другое']
const form = reactive({ name: '', phone: '+998 ', company: '', email: '', message: '', topics: [], positions: [], file: '', agree: true })
const sending = ref(false)
const error = ref('')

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
    router.push({ name: 'thanks', query: { name: form.name, ...(props.job && { type: 'career' }) } })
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
.lf__err { color: #d9534f; font-size: 14px; }
.lf__agree { opacity: 0.8; }

/* поле «Резюме» — в стиле остальных: строка с подчёркиванием */
.lf__file { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 26px 0 12px; border-bottom: 1px solid var(--line-strong); cursor: pointer; }
.lf__file input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.lf__file-k { font-size: 18px; color: var(--ink-3); }
.lf__file-v { display: inline-flex; align-items: center; gap: 8px; min-width: 0; font-size: 15px; color: var(--blue); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lf__file-v.is-set { color: var(--deep-2); }
.lf__file-v svg { width: 14px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.4; }
.lf__file::after { content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: var(--cyan); transform: scaleX(0); transform-origin: left; transition: transform 0.6s var(--ease); }
.lf__file:hover::after, .lf__file:focus-within::after { transform: scaleX(1); }

@media (max-width: 640px) { .lf__grid { grid-template-columns: 1fr; } }
</style>
