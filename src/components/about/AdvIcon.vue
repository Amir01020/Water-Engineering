<template>
  <!-- линейные иконки преимуществ в стиле чертежа, как в макете «О компании»: тёмные линии + синий акцент -->
  <svg class="adv-ico" viewBox="0 0 96 64" fill="none" stroke-width="1.5" aria-hidden="true">
    <!-- 01 один подрядчик: трубопровод с тремя фланцами и общая скобка с узлом -->
    <template v-if="n === 1">
      <path class="d" d="M12 44H84M12 50H84" />
      <rect class="d f" x="6" y="40" width="7" height="14" /><rect class="d f" x="44.5" y="40" width="7" height="14" /><rect class="d f" x="83" y="40" width="7" height="14" />
      <path class="b" d="M9.5 32V25H86.5V32M48 25V18" /><circle class="b f" cx="48" cy="14.5" r="3.5" />
    </template>
    <!-- 02 экспертиза: лист чертежа с узлом, осями и штампом -->
    <template v-else-if="n === 2">
      <rect class="d" x="8" y="6" width="80" height="54" />
      <circle class="d" cx="32" cy="28" r="12" /><circle class="b" cx="32" cy="28" r="6" />
      <path class="b" d="M14 28H50M32 10V46" stroke-dasharray="2 3" />
      <path class="d" d="M60 44H88M60 44V60M60 52H88" />
      <path class="b" d="M14 53H42M14 50V56M42 50V56" />
    </template>
    <!-- 03 затраты: падающая кривая на графике -->
    <template v-else-if="n === 3">
      <path class="d" d="M10 4V58H90" />
      <path class="b" d="M12 10Q36 36 88 44" />
      <path class="d" d="M10 31.5H88" stroke-dasharray="2 3" />
      <path class="d" d="M43 34V58M55 38V58M68 42V58" />
      <circle class="d f" cx="43" cy="31.5" r="3" />
    </template>
    <!-- 04 контроль: лупа с галочкой над трубой с задвижкой -->
    <template v-else-if="n === 4">
      <path class="d" d="M6 46H58M6 52H58" />
      <rect class="d f" x="28" y="41" width="7" height="16" />
      <circle class="d f" cx="66" cy="21" r="13" />
      <path class="b" d="M59.5 21.5L64 26L73 16" />
      <path class="d" d="M75.5 30.5L86 41" />
    </template>
    <!-- 05 стандарты: пачка документов с отметкой -->
    <template v-else-if="n === 5">
      <path class="d" d="M34 6H70V52M28 10H64V56" />
      <rect class="d f" x="22" y="14" width="36" height="46" />
      <path class="d" d="M28 22H52M28 28H52M28 34H46M28 40H50" />
      <rect class="b f" x="41" y="46" width="11" height="9" />
      <path class="b" d="M43.5 50.5L46 53L50 48" />
    </template>
    <!-- 06 сроки: диаграмма Ганта с отметкой «сегодня» -->
    <template v-else>
      <path class="d" d="M8 58H90" />
      <path class="d" d="M24 6V58M44 6V58M74 6V58" stroke-dasharray="2 3" />
      <rect class="d f" x="10" y="12" width="26" height="7" />
      <rect class="d f" x="28" y="27" width="30" height="7" />
      <rect class="b f" x="50" y="42" width="26" height="7" />
      <path class="b" d="M62 4V58M58 4H66" />
    </template>
  </svg>
</template>

<script setup>
defineProps({ n: { type: Number, required: true } })
</script>

<style scoped>
.adv-ico { display: block; width: clamp(84px, 6.8vw, 130px); height: auto; overflow: visible; }
.d { stroke: var(--deep-2); }
.b { stroke: var(--blue); }
.f { fill: var(--card-bg, #fff); transition: fill 0.4s; }
</style>
