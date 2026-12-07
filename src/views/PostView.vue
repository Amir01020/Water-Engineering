<template>
  <!-- Статья по макету «Блог · Статья»: тёмная шапка с рубрикой и заголовком, широкое фото,
       слева автор и «Поделиться», справа текст (вводный абзац, подзаголовки, цитата, шаги, фото с подписью, метки),
       ниже «Читайте также» на сером фоне. Заявка и вакансии приходят из общего подвала. -->
  <article v-if="post" :key="post.slug" class="art">
    <div class="art-progress" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true" />

    <header class="art-hero dark">
      <div class="container art-hero__in">
        <nav class="art-crumbs" aria-label="Хлебные крошки">
          <router-link to="/">{{ $t('nav.home') }}</router-link>
          <span aria-hidden="true">/</span>
          <router-link to="/blog">{{ $t('page.blog') }}</router-link>
          <span aria-hidden="true">/</span>
          <router-link :to="catLink">{{ post.category }}</router-link>
        </nav>
        <router-link :to="catLink" class="art-chip art-chip--dark">{{ post.category }}</router-link>
        <h1 class="art-hero__title" v-reveal>
          <span class="split-line"><span>{{ post.title }}</span></span>
        </h1>
        <p class="art-hero__meta">
          <time :datetime="post.date">{{ formatDate(post.date) }}</time>
          <span aria-hidden="true">·</span>
          <span>{{ readTime(post) }}</span>
          <span aria-hidden="true">·</span>
          <span>{{ post.author }}</span>
        </p>
      </div>
    </header>

    <div class="container art-cover">
      <AppImage :src="post.image" :alt="post.title" eager />
    </div>

    <section class="art-main">
      <div class="container art-grid">
        <aside class="art-aside">
          <div class="art-aside__in">
            <p class="art-label">Автор</p>
            <p class="art-author">{{ post.author }}<br />{{ site.name }}</p>

            <p class="art-label art-label--share">Поделиться</p>
            <div class="art-share">
              <a :href="`https://t.me/share/url?url=${shareUrl}&text=${shareText}`" target="_blank" rel="noopener" aria-label="Поделиться в Telegram">TG</a>
              <a :href="`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`" target="_blank" rel="noopener" aria-label="Поделиться в LinkedIn">IN</a>
              <button type="button" :aria-label="copied ? 'Ссылка скопирована' : 'Скопировать ссылку'" @click="copy">{{ copied ? 'OK' : 'URL' }}</button>
            </div>
          </div>
        </aside>

        <div class="art-body">
          <template v-for="(b, i) in post.body" :key="i">
            <p v-if="b.type === 'lead'" class="art-lead" v-reveal>{{ b.text }}</p>
            <h2 v-else-if="b.type === 'h2'" class="art-h2" v-reveal>{{ b.text }}</h2>
            <p v-else-if="b.type === 'p'" class="art-p">{{ b.text }}</p>
            <figure v-else-if="b.type === 'quote'" class="art-quote" v-reveal>
              <blockquote>«{{ b.text }}»</blockquote>
              <figcaption v-if="b.cite">{{ b.cite }}</figcaption>
            </figure>
            <ol v-else-if="b.type === 'steps'" class="art-steps">
              <li v-for="(s, k) in b.items" :key="k"><span class="art-steps__no">{{ pad(k + 1) }}</span><span>{{ s }}</span></li>
            </ol>
            <ul v-else-if="b.type === 'list'" class="art-list">
              <li v-for="(s, k) in b.items" :key="k"><strong>{{ s.t }}</strong>: {{ s.p }}</li>
            </ul>
            <figure v-else-if="b.type === 'figure'" class="art-fig">
              <AppImage :src="b.src" :alt="b.caption" ratio="1056 / 520" />
              <figcaption v-if="b.caption">{{ b.caption }}</figcaption>
            </figure>
          </template>

          <router-link v-if="project" :to="`/projects/${project.slug}`" class="art-project">
            Подробнее о проекте: {{ project.short || project.title }}
            <svg viewBox="0 0 20 12" aria-hidden="true"><path d="M0 6h18M13 1l5 5-5 5" /></svg>
          </router-link>

          <ul v-if="post.tags?.length" class="art-tags">
            <li v-for="t in post.tags" :key="t" class="art-chip">{{ t }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="art-more">
      <div class="container">
        <div class="art-more__head">
          <h2 class="art-more__title" v-reveal>Читайте также</h2>
          <router-link to="/blog" class="art-all">
            Все статьи
            <svg viewBox="0 0 20 12" aria-hidden="true"><path d="M0 6h18M13 1l5 5-5 5" /></svg>
          </router-link>
        </div>
        <ul class="art-more__grid">
          <li v-for="p in more" :key="p.slug"><PostCard :post="p" /></li>
        </ul>
      </div>
    </section>
  </article>
  <NotFoundView v-else />
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppImage from '@/components/AppImage.vue'
import PostCard from '@/components/PostCard.vue'
import NotFoundView from './NotFoundView.vue'
import { getPost, relatedPosts, formatDate, readTime } from '@/data/blog'
import { getProject } from '@/data/projects'
import { site } from '@/data/site'

const route = useRoute()
const post = computed(() => getPost(route.params.slug))
const more = computed(() => (post.value ? relatedPosts(post.value) : []))
const project = computed(() => (post.value?.project ? getProject(post.value.project) : null))
const catLink = computed(() => ({ path: '/blog', query: { cat: post.value?.category } }))
const pad = (n) => String(n).padStart(2, '0')

watch(post, (p) => { if (p) document.title = `${p.title} - ${site.name}` }, { immediate: true })

// ---------- поделиться ----------
const shareUrl = computed(() => encodeURIComponent(window.location.origin + route.fullPath))
const shareText = computed(() => encodeURIComponent(post.value?.title || ''))
const copied = ref(false)
let copyTimer
const copy = async () => {
  try {
    await navigator.clipboard.writeText(window.location.origin + route.fullPath)
    copied.value = true
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { copied.value = false }, 2000)
  } catch { /* буфер обмена недоступен */ }
}

// ---------- полоса прочтения ----------
const progress = ref(0)
let raf
const onScroll = () => {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    const h = document.documentElement.scrollHeight - window.innerHeight
    progress.value = h > 0 ? Math.min(1, window.scrollY / h) : 0
  })
}
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(raf)
  clearTimeout(copyTimer)
})
</script>

<style scoped>
.art { --grey: #6b788c; --grey-2: #8a96a8; --hair: #e3e5e9; --chip: #d1d4db; color: var(--deep-2); }
.art-progress { position: fixed; left: 0; right: 0; top: 0; z-index: 101; height: 2px; background: var(--blue); transform-origin: 0 50%; pointer-events: none; }

/* ---------- шапка статьи ---------- */
.art-hero.dark { background: var(--deep); color: var(--white); }
.art-hero__in { display: flex; flex-direction: column; align-items: flex-start; padding-top: calc(var(--header-h) + clamp(48px, 5.4vw, 104px)); padding-bottom: clamp(56px, 5.6vw, 108px); }
.art-crumbs { display: flex; flex-wrap: wrap; gap: 12px; font-size: clamp(12px, 0.75vw, 14px); color: rgba(255, 255, 255, 0.6); }
.art-crumbs a { transition: color 0.3s; }
.art-crumbs a:last-child { color: rgba(255, 255, 255, 0.85); }
.art-crumbs a:hover { color: var(--white); }

.art-chip { display: inline-flex; align-items: center; height: clamp(36px, 2.4vw, 46px); padding: 0 clamp(14px, 1.05vw, 20px); border: 1px solid var(--chip); font-family: var(--font-head); font-size: clamp(13px, 0.83vw, 16px); font-weight: 500; color: var(--deep-2); white-space: nowrap; }
.art-chip--dark { margin-top: clamp(20px, 1.7vw, 32px); border-color: rgba(255, 255, 255, 0.3); color: var(--white); transition: border-color 0.3s; }
.art-chip--dark:hover { border-color: var(--white); }
.art-hero__title { max-width: 16em; margin-top: clamp(24px, 2.2vw, 42px); font-family: var(--font-head); font-size: clamp(32px, 3.9vw, 75px); font-weight: 500; line-height: 1.1; letter-spacing: -0.03em; }
.art-hero__meta { display: flex; flex-wrap: wrap; gap: 6px clamp(12px, 1vw, 18px); margin-top: clamp(20px, 1.9vw, 36px); font-size: clamp(13px, 0.88vw, 17px); color: rgba(255, 255, 255, 0.64); }

/* ---------- фото ---------- */
.art-cover { margin-top: clamp(48px, 6.25vw, 120px); }
.art-cover :deep(.ai) { aspect-ratio: 5 / 2; height: auto; min-height: 0; }

/* ---------- текст ---------- */
.art-main { padding: clamp(48px, 5.3vw, 100px) 0 clamp(64px, 6.25vw, 120px); }
.art-grid { display: grid; grid-template-columns: minmax(0, 550fr) minmax(0, 1056fr) minmax(0, 194fr); }
.art-aside__in { position: sticky; top: calc(var(--header-h) + 32px); }
.art-aside { align-self: stretch; }
.art-label { font-family: var(--font-head); font-size: clamp(11px, 0.73vw, 14px); font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: var(--grey-2); }
.art-author { margin-top: clamp(10px, 0.9vw, 16px); font-family: var(--font-head); font-size: clamp(14px, 0.95vw, 18px); font-weight: 500; line-height: 1.4; }
.art-label--share { margin-top: clamp(32px, 2.9vw, 56px); }
.art-share { display: flex; gap: clamp(12px, 1vw, 20px); margin-top: clamp(14px, 1.2vw, 22px); }
.art-share a, .art-share button { display: grid; place-items: center; width: clamp(44px, 2.7vw, 52px); height: clamp(44px, 2.7vw, 52px); border: 1px solid var(--chip); font-family: var(--font-head); font-size: 12px; font-weight: 500; color: var(--deep-2); transition: background-color 0.3s, border-color 0.3s, color 0.3s; }
.art-share a:hover, .art-share button:hover { background: var(--deep-2); border-color: var(--deep-2); color: var(--white); }

.art-body { grid-column: 2; min-width: 0; }
.art-body > :first-child { margin-top: 0; }
.art-lead { font-size: clamp(18px, 1.3vw, 25px); line-height: 1.52; color: var(--deep-2); }
.art-h2 { margin-top: clamp(48px, 4.6vw, 88px); font-family: var(--font-head); font-size: clamp(24px, 1.95vw, 37px); font-weight: 500; line-height: 1.2; letter-spacing: -0.02em; }
.art-h2 + * { margin-top: clamp(16px, 1.75vw, 34px); }
.art-p { margin-top: clamp(18px, 1.6vw, 30px); font-size: clamp(15px, 1.05vw, 20px); line-height: 1.75; color: #3a4762; }
.art-h2 + .art-p { margin-top: clamp(16px, 1.75vw, 34px); }

.art-quote { margin: clamp(32px, 2.6vw, 50px) 0 0; }
.art-quote blockquote { margin: 0; padding: 0 0 0 clamp(24px, 2.4vw, 46px); border-left: 2px solid #549bd5; font-family: var(--font-head); font-size: clamp(19px, 1.45vw, 28px); line-height: 1.5; color: var(--deep-2); }
.art-quote figcaption { margin-top: clamp(14px, 1.2vw, 22px); padding-left: clamp(26px, 2.5vw, 48px); font-size: clamp(12px, 0.8vw, 15px); color: var(--grey-2); }

.art-steps { list-style: none; margin: clamp(16px, 1.75vw, 34px) 0 0; padding: 0; }
.art-steps li { display: grid; grid-template-columns: clamp(44px, 3.6vw, 69px) minmax(0, 1fr); padding: clamp(14px, 1.2vw, 22px) 0; border-bottom: 1px solid var(--hair); font-size: clamp(15px, 1.05vw, 20px); line-height: 1.6; color: var(--deep-2); }
.art-steps li:first-child { padding-top: 0; }
.art-steps__no { padding-top: 0.15em; font-family: var(--font-head); font-size: clamp(12px, 0.78vw, 15px); font-weight: 500; color: var(--blue); }

.art-list { margin: clamp(16px, 1.75vw, 34px) 0 0; padding: 0; list-style: none; }
.art-list li { position: relative; padding: 0 0 0 26px; font-size: clamp(15px, 1.05vw, 20px); line-height: 1.75; color: #3a4762; }
.art-list li + li { margin-top: 10px; }
.art-list li::before { content: ''; position: absolute; left: 0; top: 0.8em; width: 10px; height: 2px; background: var(--blue); }
.art-list strong { font-weight: 500; color: var(--deep-2); }

.art-fig { margin: clamp(32px, 2.2vw, 42px) 0 0; }
.art-fig figcaption { margin-top: clamp(12px, 1vw, 18px); font-size: clamp(12px, 0.75vw, 14px); line-height: 1.5; color: var(--grey-2); }
.art-fig + .art-p { margin-top: clamp(32px, 2.6vw, 50px); }

.art-project { display: inline-flex; align-items: center; gap: 14px; margin-top: clamp(24px, 2vw, 36px); font-family: var(--font-head); font-size: clamp(14px, 0.95vw, 18px); font-weight: 500; color: var(--blue); }
.art-project svg { flex: none; width: 20px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.4; transition: transform 0.4s var(--ease); }
.art-project:hover svg { transform: translateX(5px); }

.art-tags { list-style: none; display: flex; flex-wrap: wrap; gap: 12px clamp(12px, 1.6vw, 30px); margin: clamp(32px, 2.6vw, 50px) 0 0; padding: clamp(24px, 1.6vw, 30px) 0 0; border-top: 1px solid var(--hair); }

/* ---------- читайте также ---------- */
.art-more { padding: clamp(64px, 7vw, 135px) 0 clamp(72px, 6.8vw, 130px); background: #f4f4f4; }
.art-more__head { display: flex; justify-content: space-between; align-items: center; gap: 24px; margin-bottom: clamp(36px, 3.1vw, 60px); }
.art-more__title { font-family: var(--font-head); font-size: clamp(32px, 3.9vw, 75px); font-weight: 500; line-height: 1.05; letter-spacing: -0.03em; }
.art-all { flex: none; display: inline-flex; align-items: center; gap: clamp(20px, 2vw, 38px); height: clamp(46px, 3.1vw, 60px); padding: 0 clamp(20px, 1.4vw, 28px); border: 1px solid #c4c8cf; font-family: var(--font-head); font-size: clamp(14px, 0.9vw, 17px); font-weight: 500; color: var(--deep-2); transition: background-color 0.3s, border-color 0.3s, color 0.3s; }
.art-all svg { width: 20px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.4; transition: transform 0.4s var(--ease); }
.art-all:hover { background: var(--deep-2); border-color: var(--deep-2); color: var(--white); }
.art-all:hover svg { transform: translateX(4px); }
.art-more__grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(40px, 3.8vw, 72px) clamp(16px, 1.85vw, 36px); }
.art-more__grid li { min-width: 0; }

/* ---------- планшет ---------- */
@media (max-width: 1100px) {
  .art-grid { grid-template-columns: minmax(0, 220px) minmax(0, 1fr); gap: 40px; }
  .art-more__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .art-more__grid li:nth-child(3) { display: none; }
}
/* ---------- телефон ---------- */
@media (max-width: 760px) {
  .art-cover :deep(.ai) { aspect-ratio: 4 / 3; }
  .art-grid { grid-template-columns: 1fr; gap: 0; }
  .art-body { grid-column: 1; }
  /* автор и «Поделиться» уходят под текст */
  .art-aside { order: 2; margin-top: 48px; padding-top: 28px; border-top: 1px solid var(--hair); }
  .art-aside__in { position: static; display: grid; grid-template-columns: 1fr auto; align-items: start; column-gap: 24px; }
  .art-label--share { grid-column: 2; grid-row: 1; margin-top: 0; }
  .art-share { grid-column: 2; grid-row: 2; margin-top: 10px; }
  .art-more__head { align-items: flex-end; }
  .art-more__grid { grid-template-columns: 1fr; }
  .art-more__grid li:nth-child(3) { display: block; }
}
@media (max-width: 420px) {
  .art-all { padding: 0 16px; gap: 12px; }
}
</style>
