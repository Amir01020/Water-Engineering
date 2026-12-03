<template>
  <svg ref="svg" class="sd" viewBox="0 0 200 200" v-draw="{ duration: 1100, stagger: 55, delay }" aria-hidden="true">

    <!-- ПСД: план участка -->
    <g v-if="type === 'plan'">
      <rect x="40" y="46" width="120" height="100" />
      <line x1="40" y1="96" x2="110" y2="96" />
      <line x1="110" y1="46" x2="110" y2="146" />
      <path d="M110 120a20 20 0 0 1 20 -20" class="thin" />
      <rect x="125" y="60" width="22" height="22" class="thin" />
      <line x1="40" y1="164" x2="160" y2="164" class="dim" />
      <line x1="40" y1="158" x2="40" y2="170" class="dim" />
      <line x1="160" y1="158" x2="160" y2="170" class="dim" />
      <line x1="24" y1="46" x2="24" y2="146" class="dim" />
    </g>

    <!-- Тендер: стопка листов -->
    <g v-else-if="type === 'docs'">
      <rect x="62" y="40" width="88" height="116" class="thin" />
      <rect x="54" y="48" width="88" height="116" class="thin" />
      <rect x="46" y="56" width="88" height="116" />
      <line x1="58" y1="76" x2="122" y2="76" />
      <line x1="58" y1="90" x2="110" y2="90" class="thin" />
      <line x1="58" y1="102" x2="116" y2="102" class="thin" />
      <line x1="58" y1="114" x2="100" y2="114" class="thin" />
      <rect x="84" y="134" width="40" height="28" class="thin" />
      <path d="M90 148l8 7 18-16" class="accent" />
    </g>

    <!-- ТЭО: график окупаемости -->
    <g v-else-if="type === 'chart'">
      <path d="M36 40V160H170" />
      <path d="M36 140C70 140 80 128 100 100S140 52 168 46" class="accent" />
      <path d="M36 70H168" class="dim" />
      <line x1="100" y1="100" x2="100" y2="160" class="thin" />
      <circle cx="100" cy="100" r="5" />
      <path d="M50 160v-16M70 160v-26M90 160v-34M110 160v-46M130 160v-58M150 160v-72" class="thin" />
    </g>

    <!-- Детальный проект: разрез резервуара -->
    <g v-else-if="type === 'section'">
      <path d="M30 150H170" />
      <path d="M50 150V70H150V150" />
      <path d="M44 70H156" />
      <line x1="50" y1="88" x2="150" y2="88" class="accent" />
      <path d="M58 150V78M142 150V78" class="thin" />
      <path d="M150 128H178" />
      <circle cx="100" cy="118" r="14" class="thin" />
      <line x1="30" y1="166" x2="170" y2="166" class="hatchline" />
      <line x1="170" y1="70" x2="186" y2="70" class="dim" />
      <line x1="182" y1="70" x2="182" y2="150" class="dim" />
    </g>

    <!-- Гидравлика: граф сети -->
    <g v-else-if="type === 'network'">
      <path d="M40 60L100 44L160 70L140 130L80 150L46 112Z" />
      <path d="M100 44L100 100L160 70M100 100L140 130M100 100L80 150M100 100L46 112M100 100L40 60" class="thin" />
      <circle cx="40" cy="60" r="6" /><circle cx="100" cy="44" r="6" /><circle cx="160" cy="70" r="6" />
      <circle cx="140" cy="130" r="6" /><circle cx="80" cy="150" r="6" /><circle cx="46" cy="112" r="6" />
      <circle cx="100" cy="100" r="9" class="accent" />
    </g>

    <!-- Экология: лист и водоток -->
    <g v-else-if="type === 'leaf'">
      <path d="M100 40C150 60 160 120 100 160C40 120 50 60 100 40Z" />
      <path d="M100 52V156" class="thin" />
      <path d="M100 80L124 68M100 100L130 86M100 120L128 108M100 80L76 68M100 100L70 86M100 120L72 108" class="thin" />
      <path d="M30 172c14-8 28 8 42 0s28 8 42 0 28 8 42 0 28 8 14 0" class="accent" />
    </g>

    <!-- Изыскания: рельеф и тахеометр -->
    <g v-else-if="type === 'terrain'">
      <path d="M24 150C50 130 70 140 92 118S140 92 176 100" />
      <path d="M24 162C54 146 78 152 100 134S148 112 176 118" class="thin" />
      <path d="M24 174C58 162 86 166 108 152S156 134 176 138" class="thin" />
      <path d="M60 136L70 60L80 136M70 60V44" />
      <rect x="60" y="34" width="20" height="14" />
      <path d="M80 41L160 72" class="dim" />
      <circle cx="160" cy="72" r="4" class="accent" />
    </g>

    <!-- SCADA: экран и узлы -->
    <g v-else-if="type === 'scada'">
      <rect x="40" y="40" width="120" height="80" />
      <path d="M90 120L84 140H116L110 120M76 140H124" />
      <path d="M52 100L72 84L92 92L112 64L132 74L148 56" class="accent" />
      <path d="M40 160H160" class="thin" />
      <circle cx="56" cy="160" r="6" /><circle cx="100" cy="160" r="6" /><circle cx="144" cy="160" r="6" />
      <path d="M56 154V146M144 154V146" class="thin" />
    </g>

    <!-- Надзор: каска -->
    <g v-else>
      <path d="M44 130C44 84 70 60 100 60S156 84 156 130" />
      <path d="M30 130H170V142H30Z" />
      <path d="M88 60V46H112V60" />
      <path d="M100 46V130" class="thin" />
      <path d="M70 72C64 90 62 110 64 130M130 72C136 90 138 110 136 130" class="thin" />
      <path d="M64 166l20 12 52-30" class="accent" />
    </g>
  </svg>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { replayDraw } from '@/directives/draw'

defineProps({
  type: { type: String, default: 'plan' },
  delay: { type: Number, default: 0 },
})

// при наведении на карточку схема прорисовывается заново
const svg = ref(null)
let host
const redraw = () => replayDraw(svg.value, { duration: 900, stagger: 45 })
onMounted(() => {
  host = svg.value?.closest('a, .card')
  host?.addEventListener('mouseenter', redraw)
})
onBeforeUnmount(() => host?.removeEventListener('mouseenter', redraw))
</script>

<style scoped>
.sd { width: 100%; height: auto; display: block; overflow: visible; }
.sd :deep(*) { fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
.sd .thin { stroke-width: 0.8; opacity: 0.55; }
.sd .accent { stroke: var(--cyan); stroke-width: 2; }
.sd .dim { stroke: var(--teal); stroke-width: 0.8; stroke-dasharray: none; }
.sd .corner { stroke-width: 1; opacity: 0.4; }
.sd .hatchline { stroke-width: 6; opacity: 0.15; }
.sd text { fill: currentColor; stroke: none; font-family: var(--mono); font-size: 13px; opacity: 0.7; }
</style>
