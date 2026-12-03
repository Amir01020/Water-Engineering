<template>
  <span ref="el">{{ display }}</span>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
const props = defineProps({ value: Number, suffix: { type: String, default: '' }, duration: { type: Number, default: 1800 } })
const el = ref(null)
const n = ref(0)
const display = computed(() => fmt(n.value) + props.suffix)
let io

const fmt = (n) => n.toLocaleString('ru-RU')
onMounted(() => {
  io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    io.disconnect()
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - start) / props.duration)
      const eased = 1 - Math.pow(1 - p, 4)
      n.value = Math.round(props.value * eased)
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.4 })
  io.observe(el.value)
})
onBeforeUnmount(() => io?.disconnect())
</script>
