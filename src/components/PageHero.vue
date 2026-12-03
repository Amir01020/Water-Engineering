<template>
  <section class="page-hero">
    <div class="container">
      <div class="crumbs" v-if="crumbs?.length">
        <router-link to="/">{{ $t('nav.home') }}</router-link>
        <template v-for="c in crumbs" :key="c.label">
          <span>/</span>
          <router-link v-if="c.to" :to="c.to">{{ c.label }}</router-link>
          <span v-else>{{ c.label }}</span>
        </template>
      </div>
      <h1 class="h1 ph__title" v-reveal>
        <span v-for="(l, i) in lines" :key="i" class="split-line"><span :style="{ transitionDelay: `${200 + i * 90}ms` }" v-html="l" /></span>
      </h1>
      <div class="page-hero__meta">
        <p v-if="text" class="lead ph__text" :class="dark ? 'muted' : 'muted'" v-reveal>{{ text }}</p>
        <slot />
      </div>
    </div>  </section>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ title: String, text: String, crumbs: Array, dark: Boolean })
const lines = computed(() => (props.title || '').split('|'))
</script>

<style scoped>
.ph__marks {
  position: absolute; left: var(--gutter); right: var(--gutter); top: calc(var(--header-h) + 16px); bottom: 24px;
  width: calc(100% - var(--gutter) * 2); height: calc(100% - var(--header-h) - 40px);
  fill: none; stroke: currentColor; opacity: 0.3; pointer-events: none;
}
.ph__marks path { vector-effect: non-scaling-stroke; stroke-width: 1; }
.ph__title { margin-top: 20px; max-width: 20ch; }
.ph__text { max-width: 620px; }
.ph__ruler { position: absolute; left: 0; right: 0; bottom: 0; height: 14px; display: flex; justify-content: space-between; padding: 0 var(--gutter); opacity: 0.35; }
.ph__ruler span { width: 1px; height: 6px; background: currentColor; align-self: flex-end; }
.ph__ruler span.big { height: 14px; }
</style>
