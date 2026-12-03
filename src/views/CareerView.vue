<template>
  <div>
    <PageHero
      :title="$t('page.career')"
      :text="$t('page.career.text')"
      :crumbs="[{ label: 'Карьера' }]"
    >
      <a href="#vacancies" class="btn" @click.prevent="scrollTo('#vacancies')">
        Открытые вакансии · {{ vacancies.length }}
      </a>
    </PageHero>

    <section class="section--tight">
      <div class="container cgal">
        <AppImage src="/images/gen/career-office.jpg" fallback="/images/projects/yangiyer-supervision.jpg" alt="Инженеры за работой" ratio="4 / 3" />
        <AppImage src="/images/gen/career-site.jpg" fallback="/images/projects/kashkadarya.jpg" alt="Команда на объекте" ratio="3 / 4" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <SectionHead no="1.0" label="Почему мы" title="Что вы получите" />
        <div class="perks">
          <div v-for="(p, i) in perks" :key="p.title" class="perk" v-reveal :style="{ transitionDelay: `${i * 80}ms` }">
            <h3 class="h3">{{ p.title }}</h3>
            <p class="muted">{{ p.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="vacancies" class="section paper-grid">
      <div class="container">
        <SectionHead no="2.0" label="Вакансии" title="Вакансии" />
        <div class="vac">
          <article v-for="v in vacancies" :key="v.id" class="vac__item" :class="{ 'is-open': open === v.id }">
            <button class="vac__head" :aria-expanded="open === v.id" @click="open = open === v.id ? null : v.id">
              <span class="vac__title">{{ v.title }}</span>
              <span class="vac__meta mono"><span>{{ v.dept }}</span><span>{{ v.city }}</span><span>{{ v.exp }}</span></span>
              <span class="vac__plus" aria-hidden="true"><i /><i /></span>
            </button>
            <div class="vac__body">
              <div class="vac__inner">
                <div>
                  <p class="sec-no">Задачи</p>
                  <ul><li v-for="t in v.tasks" :key="t">{{ t }}</li></ul>
                </div>
                <div>
                  <p class="sec-no">Требования</p>
                  <ul><li v-for="t in v.reqs" :key="t">{{ t }}</li></ul>
                </div>
                <div class="vac__cta">
                  <span class="tag">{{ v.type }}</span>
                  <button class="btn btn--sm" @click="apply(v)">Откликнуться</button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="apply" class="section dark">
      <div class="container apply">
        <div>
          <SectionHead no="3.0" label="Отклик" title="Не нашли вакансию?" text="Пришлите резюме — мы свяжемся с вами." />
        </div>
        <form class="apply__form" @submit.prevent="send">
          <div class="field">
            <input id="c-name" v-model.trim="form.name" placeholder=" " required />
            <label for="c-name">Имя и фамилия *</label>
          </div>
          <div class="field">
            <input id="c-phone" v-model.trim="form.phone" type="tel" placeholder=" " required />
            <label for="c-phone">Телефон *</label>
          </div>
          <div class="field">
            <input id="c-pos" v-model.trim="form.position" placeholder=" " />
            <label for="c-pos">Желаемая позиция</label>
          </div>
          <label class="file" :class="{ 'has-file': form.file }">
            <input type="file" accept=".pdf,.doc,.docx" @change="(e) => (form.file = e.target.files[0]?.name || '')" />
            <span class="mono">{{ form.file || 'Прикрепить резюме · PDF, DOC' }}</span>
            <svg viewBox="0 0 18 18"><path d="M9 14V2M4 7l5-5 5 5M2 16h14" fill="none" stroke="currentColor" stroke-width="1.4" /></svg>
          </label>
          <label class="check">
            <input v-model="form.agree" type="checkbox" required />
            <span>Согласен(на) с <router-link to="/privacy">политикой конфиденциальности</router-link></span>
          </label>
          <button class="btn btn--cyan" type="submit" :disabled="sending">{{ sending ? 'Отправляем…' : 'Отправить резюме' }}</button>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import PageHero from '@/components/PageHero.vue'
import SectionHead from '@/components/SectionHead.vue'
import AppImage from '@/components/AppImage.vue'
import { vacancies, perks } from '@/data/vacancies'
import { getLenis, submitLead } from '@/composables/ui'

const router = useRouter()
const open = ref(vacancies[0].id)
const form = reactive({ name: '', phone: '', position: '', file: '', agree: true })
const sending = ref(false)

const scrollTo = (sel) => {
  const l = getLenis()
  l ? l.scrollTo(sel, { offset: -80 }) : document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' })
}
const apply = (v) => {
  form.position = v.title
  scrollTo('#apply')
}
async function send() {
  sending.value = true
  await submitLead({ ...form, source: 'Карьера' })
  sending.value = false
  router.push({ name: 'thanks', query: { name: form.name, type: 'career' } })
}
</script>

<style scoped>
.cgal { display: grid; grid-template-columns: 1.6fr 1fr; gap: 24px; align-items: end; }
.perks { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--gap); }
.perk { display: flex; flex-direction: column; gap: 12px; padding: 24px; background: var(--surface); border: 1px solid var(--line); border-radius: 0; }
.perk__draw { width: 56px; fill: none; stroke: var(--navy); stroke-width: 1.2; }
.perk__draw .ax { stroke: var(--teal); stroke-width: .6; opacity: .5; }
.perk__draw .c { stroke: var(--cyan); stroke-width: 2; }
.perk .h3 { font-size: 19px; font-weight: 600; }
.perk p { font-size: 15px; }

.vac { display: flex; flex-direction: column; gap: 8px; }
.vac__item { background: var(--white); border: 1px solid var(--line); border-radius: 0; padding: 0 24px; transition: border-color .3s; }
.vac__item.is-open { border-color: var(--cyan); }
.vac__head { width: 100%; display: grid; grid-template-columns: 1.3fr 1fr 40px; gap: 24px; align-items: center; padding: 22px 0; text-align: left; }
.vac__title { font-size: clamp(18px, 1.6vw, 22px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.2; transition: color .3s; }

.vac__meta { display: flex; gap: 16px; flex-wrap: wrap; color: var(--ink-3); font-size: 13px; }
.vac__plus { position: relative; width: 40px; height: 40px; border: 1px solid var(--line-strong); border-radius: 0; }
.vac__plus i { position: absolute; left: 12px; right: 12px; top: 50%; height: 1.5px; background: currentColor; transition: transform .5s var(--ease); }
.vac__plus i:last-child { transform: rotate(90deg); }
.is-open .vac__plus i:last-child { transform: rotate(0); }
.vac__body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .6s var(--ease); }
.is-open .vac__body { grid-template-rows: 1fr; }
.vac__inner { overflow: hidden; display: grid; grid-template-columns: 1fr 1fr auto; gap: 40px; }
.is-open .vac__inner { padding-bottom: 36px; }
.vac__inner ul { margin: 14px 0 0; padding-left: 18px; color: var(--ink-2); }
.vac__inner li { margin-bottom: 6px; }
.vac__inner li::marker { color: var(--teal); }
.vac__cta { display: flex; flex-direction: column; gap: 16px; align-items: flex-end; }

.apply { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(40px, 6vw, 110px); }
.apply__form { display: flex; flex-direction: column; gap: 22px; align-items: flex-start; }
.apply__form .field { width: 100%; }
.file { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 20px; border: 1px dashed rgba(255,255,255,.35); border-radius: 0; cursor: pointer; transition: border-color .3s; }
.file:hover, .file.has-file { border-color: var(--cyan); color: var(--cyan); }
.file input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.file svg { width: 18px; }

@media (max-width: 1000px) { .perks { grid-template-columns: 1fr 1fr; } }
@media (max-width: 800px) {
  .cgal, .apply { grid-template-columns: 1fr; }
  .vac__head { grid-template-columns: 1fr 40px; }
  .vac__meta { grid-column: 1; grid-row: 2; }
  .vac__plus { grid-row: 1 / span 2; grid-column: 2; }
  .vac__inner { grid-template-columns: 1fr; gap: 24px; }
  .vac__cta { align-items: flex-start; }
  .perks { grid-template-columns: 1fr; }
}
</style>
