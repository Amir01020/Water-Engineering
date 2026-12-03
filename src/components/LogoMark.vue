<template>
  <!-- Оригинальный логотип WEP (PNG как маска — цвет берётся из currentColor) -->
  <span class="logo" :class="`logo--${variant}`" role="img" aria-label="Water Engineering-Pro" />
</template>

<script setup>
defineProps({ variant: { type: String, default: 'mark' } }) // mark | full
</script>

<style scoped>
.logo {
  display: inline-block;
  background: currentColor;
  -webkit-mask: var(--src) center / contain no-repeat;
  mask: var(--src) center / contain no-repeat;
}
.logo--mark { --src: url('/images/brand/logo-mark.png'); width: 52px; height: 53px; }
.logo--full { --src: url('/images/brand/logo-full.png'); width: 170px; height: 121px; }
</style>
