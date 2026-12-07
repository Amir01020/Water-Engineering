<template>
  <!-- Блог по макету «Блог»: тёмный первый экран на фото офиса, рубрики и сортировка,
       карточки в три колонки, «Показано N из M», «Показать ещё» и номера страниц.
       Заявка и вакансии внизу приходят из общего подвала. -->
  <div class="blog">
    <section class="bl-hero dark">
      <img class="bl-hero__bg" src="/images/blog/hero-office.jpg" alt="" />
      <div class="container bl-hero__in">
        <nav class="bl-crumbs" aria-label="Хлебные крошки">
          <router-link to="/">{{ $t('nav.home') }}</router-link>
          <span aria-hidden="true">/</span>
          <span>{{ $t('page.blog') }}</span>
        </nav>
        <div class="bl-hero__head">
          <h1 class="bl-hero__title" v-reveal>
            <span class="split-line"><span>{{ $t('page.blog') }}</span></span>
          </h1>
          <p class="bl-hero__lead" v-reveal>Новости компании, разборы норм<br class="bl-br" /> и инженерные решения из наших проектов.</p>
        </div>
        <div class="bl-hero__foot">
          <span>{{ posts.length }} {{ plural(posts.length, 'материал', 'материала', 'материалов') }}</span>
          <span>Обновляется каждые две недели</span>
        </div>
      </div>
    </section>

    <section ref="listEl" class="bl-list">
      <div class="container">
        <div class="bl-bar">
          <div class="bl-cats" role="group" aria-label="Рубрики">
            <button
              v-for="c in cats"
              :key="c.v"
              type="button"
              class="bl-chip"
              :class="{ 'is-on': cat === c.v }"
              :aria-pressed="cat === c.v"
              @click="setCat(c.v)"
            >{{ c.l }}</button>
          </div>
          <label class="bl-sort">
            <span class="sr-only">Сортировка</span>
            <select v-model="order" @change="go(1)">
              <option value="new">Сначала новые</option>
              <option value="old">Сначала старые</option>
            </select>
            <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" /></svg>
          </label>
        </div>

        <TransitionGroup name="bl" tag="ul" class="bl-grid">
          <li v-for="p in visible" :key="p.slug" class="bl-item">
            <PostCard :post="p" />
          </li>
        </TransitionGroup>

        <p v-if="!list.length" class="bl-empty">В этой рубрике пока нет материалов.</p>

        <div class="bl-pager">
          <p class="bl-shown">Показано {{ visible.length }} из {{ list.length }}</p>
          <button v-if="to < list.length" type="button" class="bl-more" @click="more">Показать ещё</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PostCard from '@/components/PostCard.vue'
import { posts, categories, plural } from '@/data/blog'

const PER = 6
const route = useRoute()
const router = useRouter()

const cats = [{ v: '', l: 'Все' }, ...categories.filter((c) => posts.some((p) => p.category === c)).map((c) => ({ v: c, l: c }))]
// рубрику можно открыть ссылкой /blog?cat=Технологии (так ведут крошки статьи)
const fromQuery = () => (categories.includes(route.query.cat) ? route.query.cat : '')
const cat = ref(fromQuery())
const order = ref('new')

const list = computed(() => {
  const l = posts.filter((p) => !cat.value || p.category === cat.value)
  return order.value === 'old' ? [...l].reverse() : l
})

// показываем отрезок from…to: «Показать ещё» дописывает следующие статьи (номеров страниц нет)
const from = ref(0)
const to = ref(PER)
const visible = computed(() => list.value.slice(from.value, to.value))

const listEl = ref(null)
function go(n, scroll) {
  from.value = (n - 1) * PER
  to.value = n * PER
  if (scroll && listEl.value) window.scrollTo({ top: listEl.value.getBoundingClientRect().top + window.scrollY - 40, behavior: 'smooth' })
}
const more = () => { to.value += PER }

function setCat(v) {
  cat.value = v
  go(1)
  router.replace({ query: v ? { ...route.query, cat: v } : {} })
}
watch(() => route.query.cat, () => { if (fromQuery() !== cat.value) { cat.value = fromQuery(); go(1) } })
</script>

<style scoped>
.blog { --grey: #6b788c; --grey-2: #8a96a8; --hair: #e3e5e9; --chip: #d1d4db; color: var(--deep-2); }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* ---------- первый экран ---------- */
.bl-hero.dark { position: relative; overflow: hidden; background: var(--deep); color: var(--white); }
.bl-hero__bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; animation: blZoom 2.4s var(--ease-out) both; }
.bl-hero::before { content: ''; position: absolute; inset: 0; z-index: 1; background: rgba(19, 33, 61, 0.8); }
@keyframes blZoom { from { transform: scale(1.08); } }
.bl-hero__in { position: relative; z-index: 2; display: flex; flex-direction: column; min-height: clamp(520px, 45.8vw, 880px); padding-top: calc(var(--header-h) + clamp(80px, 13vw, 250px)); padding-bottom: clamp(36px, 3.6vw, 70px); }
.bl-crumbs { display: flex; gap: 12px; font-size: clamp(12px, 0.75vw, 14px); color: rgba(255, 255, 255, 0.6); }
.bl-crumbs a { transition: color 0.3s; }
.bl-crumbs a:hover { color: var(--white); }
.bl-hero__head { display: grid; grid-template-columns: minmax(0, 63fr) minmax(0, 37fr); align-items: start; gap: 24px; margin-top: clamp(20px, 2.1vw, 40px); }
.bl-hero__title { font-family: var(--font-head); font-size: clamp(48px, 5.3vw, 100px); font-weight: 500; line-height: 1; letter-spacing: -0.035em; }
.bl-hero__lead { margin-top: clamp(4px, 1.6vw, 30px); font-size: clamp(16px, 1.2vw, 23px); line-height: 1.45; color: rgba(255, 255, 255, 0.86); }
.bl-hero__foot { display: grid; grid-template-columns: minmax(0, 63fr) minmax(0, 37fr); gap: 24px; margin-top: auto; padding-top: clamp(18px, 1.25vw, 24px); border-top: 1px solid rgba(255, 255, 255, 0.2); font-size: clamp(12px, 0.75vw, 14px); color: rgba(255, 255, 255, 0.6); }

/* ---------- рубрики и сортировка ---------- */
.bl-list { padding: clamp(56px, 6.25vw, 120px) 0 clamp(72px, 7.3vw, 140px); }
.bl-bar { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; }
.bl-cats { display: flex; flex-wrap: wrap; gap: 10px clamp(10px, 1.3vw, 26px); }
.bl-chip { height: clamp(38px, 2.4vw, 46px); padding: 0 clamp(14px, 1.1vw, 21px); border: 1px solid var(--chip); background: var(--white); font-family: var(--font-head); font-size: clamp(13px, 0.83vw, 16px); font-weight: 500; color: var(--deep-2); white-space: nowrap; transition: background-color 0.3s, border-color 0.3s, color 0.3s; }
.bl-chip:hover { border-color: var(--deep-2); }
.bl-chip.is-on { background: var(--deep-2); border-color: var(--deep-2); color: var(--white); }
.bl-sort { position: relative; flex: none; width: clamp(200px, 16.8vw, 322px); }
.bl-sort select { width: 100%; height: clamp(40px, 2.6vw, 50px); padding: 0 44px 0 clamp(14px, 1.05vw, 20px); border: 1px solid var(--chip); border-radius: 0; background: var(--white); appearance: none; font-family: var(--font-head); font-size: clamp(13px, 0.83vw, 16px); font-weight: 500; color: var(--deep-2); cursor: pointer; transition: border-color 0.3s; }
.bl-sort select:hover, .bl-sort select:focus-visible { border-color: var(--deep-2); outline: none; }
.bl-sort svg { position: absolute; right: clamp(14px, 1.05vw, 20px); top: 50%; width: 11px; height: 8px; margin-top: -4px; fill: none; stroke: var(--deep-2); stroke-width: 1.5; pointer-events: none; }

/* ---------- карточки ---------- */
.bl-grid { position: relative; list-style: none; margin: clamp(32px, 2.5vw, 48px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(40px, 3.8vw, 72px) clamp(16px, 1.85vw, 36px); }
.bl-item { min-width: 0; }
.bl-empty { padding: 48px 0; color: var(--grey); }

.bl-enter-active, .bl-leave-active { transition: opacity 0.4s, transform 0.5s var(--ease-out); }
.bl-enter-from, .bl-leave-to { opacity: 0; transform: translateY(30px); }
.bl-leave-active { position: absolute; visibility: hidden; }
.bl-move { transition: transform 0.6s var(--ease-out); }

/* ---------- «Показано», «Показать ещё», страницы ---------- */
.bl-pager { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; margin-top: clamp(48px, 4.2vw, 80px); padding-top: clamp(24px, 2.1vw, 40px); border-top: 1px solid var(--hair); }
.bl-shown { font-size: clamp(12px, 0.75vw, 14px); color: var(--grey-2); }
.bl-more { grid-column: 2; height: clamp(46px, 3.1vw, 60px); padding: 0 clamp(24px, 1.5vw, 28px); min-width: clamp(160px, 10.7vw, 206px); border: 1px solid var(--chip); background: var(--white); font-family: var(--font-head); font-size: clamp(14px, 0.9vw, 17px); font-weight: 500; color: var(--deep-2); transition: background-color 0.3s, border-color 0.3s, color 0.3s; }
.bl-more:hover { background: var(--deep-2); border-color: var(--deep-2); color: var(--white); }

/* ---------- планшет ---------- */
@media (max-width: 1100px) {
  .bl-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .bl-bar { flex-direction: column; }
}
/* ---------- телефон ---------- */
@media (max-width: 700px) {
  .bl-hero__in { min-height: 0; padding-top: calc(var(--header-h) + 56px); }
  .bl-hero__head, .bl-hero__foot { grid-template-columns: 1fr; gap: 16px; }
  .bl-hero__foot { gap: 6px; margin-top: 56px; }
  .bl-br { display: none; }
  /* рубрики листаются вбок */
  .bl-cats { flex-wrap: nowrap; width: calc(100% + var(--gutter) * 2); margin: 0 calc(var(--gutter) * -1); padding: 0 var(--gutter); overflow-x: auto; scrollbar-width: none; }
  .bl-cats::-webkit-scrollbar { display: none; }
  .bl-chip { flex: none; }
  .bl-sort { width: 100%; }
  .bl-grid { grid-template-columns: 1fr; }
  .bl-pager { grid-template-columns: 1fr auto; }
  .bl-more { grid-column: 1 / -1; grid-row: 1; width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .bl-hero__bg { animation: none; }
}
</style>
