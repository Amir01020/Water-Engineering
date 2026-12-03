<template>
  <div>
    <PageHero
      :title="$t('page.blog')"
      :text="$t('page.blog.text')"
      :crumbs="[{ label: 'Блог' }]"
    />

    <section class="section--tight">
      <div class="container">
        <div class="cats">
          <button v-for="c in cats" :key="c" class="tag cats__btn" :class="{ 'is-on': cat === c }" @click="cat = c">{{ c }}</button>
        </div>

        <router-link v-if="lead" :to="`/blog/${lead.slug}`" class="lead-post" data-cursor>
          <AppImage :src="lead.image" :alt="lead.title" ratio="16 / 10" />
          <div class="lead-post__body">
            <div class="mono lead-post__meta"><span class="accent">{{ lead.category }}</span><span>{{ formatDate(lead.date) }}</span><span>{{ lead.read }}</span></div>
            <h2 class="h2 lead-post__title">{{ lead.title }}</h2>
            <p class="muted lead">{{ lead.excerpt }}</p>
            <span class="link-line">Читать статью</span>
          </div>
        </router-link>

        <div class="grid">
          <PostCard v-for="p in rest" :key="p.slug" :post="p" v-reveal />
        </div>
      </div>
    </section>

    <section class="section--tight">
      <div class="container"><div class="sub dark">
        <div>
          <p class="sec-no">Рассылка</p>
          <h3 class="h3 sub__title">Новые статьи — раз в месяц</h3>
        </div>
        <form class="sub__form" @submit.prevent="subscribed = true">
          <template v-if="!subscribed">
            <div class="field"><input id="sub" type="email" placeholder=" " required /><label for="sub">E-mail</label></div>
            <button class="btn btn--cyan" type="submit">Подписаться</button>
          </template>
          <p v-else class="lead">Спасибо! Вы подписаны.</p>
        </form>
      </div></div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import PageHero from '@/components/PageHero.vue'
import PostCard from '@/components/PostCard.vue'
import AppImage from '@/components/AppImage.vue'
import { posts, formatDate } from '@/data/blog'

const cats = ['Все', ...new Set(posts.map((p) => p.category))]
const cat = ref('Все')
const subscribed = ref(false)
const list = computed(() => posts.filter((p) => cat.value === 'Все' || p.category === cat.value))
const lead = computed(() => list.value[0])
const rest = computed(() => list.value.slice(1))
</script>

<style scoped>
.cats { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px; }
.cats__btn { cursor: pointer; height: 36px; padding: 0 16px; transition: all .3s; }
.cats__btn.is-on { background: var(--navy); color: var(--paper); border-color: var(--navy); }
.lead-post { display: grid; grid-template-columns: 1.3fr 1fr; gap: clamp(24px, 4vw, 56px); align-items: center; margin-bottom: var(--gap); padding: 10px; background: var(--surface); border: 1px solid var(--line); border-radius: 0; }
.lead-post :deep(.ai) { border-radius: 0; }
.lead-post :deep(img) { transition: transform 1.2s var(--ease-out); }
.lead-post:hover :deep(img) { transform: scale(1.04); }
.lead-post__body { display: flex; flex-direction: column; gap: 22px; align-items: flex-start; }
.lead-post__meta { display: flex; gap: 16px; font-size: 13px; color: var(--ink-3); }
.lead-post__title { font-size: clamp(24px, 2.4vw, 34px); }
.lead-post__body { padding-right: 24px; }
.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--gap); }
.sub { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: end; padding: clamp(28px, 4vw, 56px); border-radius: 0; }
.sub__title { margin-top: 14px; }
.sub__form { display: flex; gap: 20px; align-items: flex-end; }
.sub__form .field { flex: 1; }
@media (max-width: 900px) {
  .lead-post, .sub { grid-template-columns: 1fr; }
  .grid { grid-template-columns: 1fr; }
  .sub__form { flex-direction: column; align-items: stretch; }
}
</style>
