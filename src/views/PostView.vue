<template>
  <article v-if="post">
    <header class="post-hero">
      <div class="container post-hero__in">
        <div class="crumbs">
          <router-link to="/">Главная</router-link><span>/</span><router-link to="/blog">Блог</router-link><span>/</span><span>{{ post.category }}</span>
        </div>
        <h1 class="h1 post-hero__title" v-reveal>
          <span class="split-line"><span>{{ post.title }}</span></span>
        </h1>
        <div class="mono post-hero__meta"><span class="accent">{{ post.category }}</span><span>{{ formatDate(post.date) }}</span><span>{{ post.read }} чтения</span></div>
      </div>
    </header>

    <div class="container">
      <AppImage :src="post.image" :alt="post.title" ratio="21 / 9" eager />
    </div>

    <div class="progress" :style="{ transform: `scaleX(${progress})` }" />

    <section class="section">
      <div class="container post-body">
        <aside class="post-aside mono">
          <span>Поделиться</span>
          <a :href="`https://t.me/share/url?url=${url}`" target="_blank" rel="noopener">Telegram</a>
          <a :href="`https://www.linkedin.com/sharing/share-offsite/?url=${url}`" target="_blank" rel="noopener">LinkedIn</a>
          <button @click="copy">{{ copied ? 'Скопировано' : 'Копировать ссылку' }}</button>
        </aside>
        <div class="prose" v-html="post.body" />
      </div>
    </section>

    <section class="section paper-grid">
      <div class="container">
        <div class="more__head">
          <p class="h3">Читайте также</p>
          <router-link to="/blog" class="link-line">Все статьи</router-link>
        </div>
        <div class="more">
          <PostCard v-for="p in more" :key="p.slug" :post="p" />
        </div>
      </div>
    </section>
  </article>
  <NotFoundView v-else />
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppImage from '@/components/AppImage.vue'
import PostCard from '@/components/PostCard.vue'
import NotFoundView from './NotFoundView.vue'
import { posts, getPost, formatDate } from '@/data/blog'

const route = useRoute()
const post = computed(() => getPost(route.params.slug))
const more = computed(() => posts.filter((p) => p.slug !== route.params.slug).slice(0, 3))
const url = encodeURIComponent(window.location.href)
const copied = ref(false)
const progress = ref(0)

const copy = async () => {
  try { await navigator.clipboard.writeText(window.location.href); copied.value = true } catch { /* ignore */ }
}
const onScroll = () => {
  const h = document.documentElement.scrollHeight - window.innerHeight
  progress.value = h > 0 ? window.scrollY / h : 0
}
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.post-hero { padding: calc(var(--header-h) + clamp(50px, 7vw, 110px)) 0 clamp(40px, 5vw, 70px); }
.post-hero__in { display: flex; flex-direction: column; gap: 28px; }
.post-hero__title { font-size: clamp(30px, 3.8vw, 54px); max-width: 22ch; }
.post-hero__meta { display: flex; gap: 20px; color: var(--ink-3); font-size: 12px; }
.progress { position: fixed; left: 0; right: 0; top: 0; height: 2px; background: var(--cyan); transform-origin: left; z-index: 101; }
.post-body { display: grid; grid-template-columns: 200px 1fr; gap: clamp(32px, 6vw, 110px); }
.post-aside { position: sticky; top: calc(var(--header-h) + 30px); align-self: start; display: flex; flex-direction: column; gap: 12px; font-size: 13px; }
.post-aside span { color: var(--ink-3); }
.post-aside a, .post-aside button { text-align: left; font-size: 14px; }
.post-aside a:hover, .post-aside button:hover { color: var(--teal); }
.more__head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; }
.more { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--gap); }
@media (max-width: 900px) {
  .post-body { grid-template-columns: 1fr; }
  .post-aside { position: static; flex-direction: row; flex-wrap: wrap; order: 2; }
  .more { grid-template-columns: 1fr; }
}
</style>
