<template>
  <div class="sh" :class="{ 'sh--center': center }">
    <h2 class="h2 sh__title" v-reveal>
      <span v-for="(l, i) in lines" :key="i" class="split-line"><span :style="{ transitionDelay: `${i * 90}ms` }" v-html="l" /></span>
    </h2>
    <p v-if="text" class="lead muted sh__text" v-reveal>{{ text }}</p>
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  no: String,
  label: String,
  title: String, // строки разделяются символом |
  text: String,
  center: Boolean,
})
const lines = computed(() => (props.title || '').split('|'))
</script>

<style scoped>
.sh { display: flex; flex-direction: column; gap: 16px; margin-bottom: clamp(24px, 3vw, 40px); }
.sh__title { max-width: 20ch; }
.sh__text { max-width: 640px; }
.sh--center { align-items: center; text-align: center; }
.sh--center .sh__title { max-width: none; }
</style>
