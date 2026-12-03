<template>
  <!-- Технологическая схема: скважина → водонапорная башня → город → КНС → КОС -->
  <svg ref="root" class="hd" viewBox="0 60 1200 610" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="10" class="hatch" />
      </pattern>
    </defs>

    <g class="ln">

      <!-- уровень земли -->
      <line x1="0" y1="470" x2="1200" y2="470" class="ground" />

      <!-- 1. скважина -->
      <rect x="80" y="470" width="20" height="190" />
      <line x1="90" y1="480" x2="90" y2="650" class="thin" />
      <rect x="66" y="436" width="48" height="34" />
      <circle cx="90" cy="453" r="9" />
      

      <!-- трубопровод к башне -->
      <path d="M114 452H270" class="pipe" />

      <!-- 2. водонапорная башня -->
      <path d="M262 470L284 262M338 470L316 262" />
      <path d="M268 410L332 410M274 350L326 350M279 300L321 300" class="thin" />
      <path d="M268 410L326 350M332 410L274 350M274 350L321 300M326 350L279 300" class="thin" />
      <path d="M250 262h100v-74c0-14-22-24-50-24s-50 10-50 24z" />
      <line x1="250" y1="200" x2="350" y2="200" class="water" />
      <line x1="300" y1="140" x2="300" y2="164" class="thin" />

      <!-- подача в город -->
      <path d="M300 262V520H520" class="pipe" />

      <!-- 3. городская застройка -->
      <rect x="470" y="330" width="70" height="140" />
      <rect x="555" y="270" width="90" height="200" />
      <rect x="660" y="360" width="60" height="110" />
      <path d="M485 350h40M485 375h40M485 400h40M485 425h40" class="thin" />
      <path d="M572 295h56M572 320h56M572 345h56M572 370h56M572 395h56M572 420h56" class="thin" />
      <path d="M675 385h30M675 410h30M675 435h30" class="thin" />
      <path d="M520 520H700V470" class="pipe" />

      <!-- самотечная канализация -->
      <path d="M600 470V560L860 590" class="sewer" />

      <!-- 4. КНС -->
      <rect x="860" y="520" width="80" height="120" />
      <rect x="860" y="470" width="80" height="50" class="thin" />
      <circle cx="900" cy="600" r="18" />
      <path d="M900 582v-20M882 600h-14" class="thin" />
      <!-- напорный трубопровод -->
      <path d="M918 600H960V440H990" class="pipe" />

      <!-- 5. КОС: аэротенк + вторичный отстойник -->
      <rect x="990" y="400" width="96" height="70" />
      <line x1="990" y1="414" x2="1086" y2="414" class="water" />
      <circle cx="1012" cy="452" r="3" class="thin" /><circle cx="1030" cy="446" r="3" class="thin" />
      <circle cx="1048" cy="455" r="3" class="thin" /><circle cx="1066" cy="447" r="3" class="thin" />
      <path d="M1086 440H1100" class="pipe" />
      <path d="M1100 400H1180V440L1150 470H1130L1100 440Z" />
      <line x1="1100" y1="414" x2="1180" y2="414" class="water" />
      

      <!-- выноски -->
      <path d="M90 436V300H40" class="leader" />
      <path d="M300 164V120H200" class="leader" />
      <path d="M600 270V220H520" class="leader" />
      <path d="M900 520V380H820" class="leader" />
      <path d="M1140 400V300H1060" class="leader" />
    </g>

    <!-- поток воды (появляется после прорисовки) -->
    <g class="flow" data-nodraw>
      <path d="M114 452H270" />
      <path d="M300 262V520H520" />
      <path d="M520 520H700V470" />
      <path d="M600 470V560L860 590" class="flow--sewer" />
      <path d="M918 600H960V440H990" class="flow--sewer" />
    </g>

    <g class="labels" data-nodraw>
      <text x="40" y="292">Скважина</text>
      <text x="200" y="112">Водонапорная башня</text>
      <text x="520" y="212">Распределительная сеть</text>
      <text x="820" y="372">Насосная станция</text>
      <text x="1060" y="292">Очистные сооружения</text>
    </g>
  </svg>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const props = defineProps({ delay: { type: Number, default: 0 } })
const root = ref(null)
defineExpose({ root })

onMounted(() => {
  const svg = root.value
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const shapes = [...svg.querySelectorAll('.ln > *')]
  const labels = svg.querySelectorAll('.labels text')
  const flow = svg.querySelector('.flow')
  if (reduce) {
    flow.classList.add('is-on')
    return
  }
  shapes.forEach((s) => {
    const l = s.getTotalLength?.() || 400
    s.style.strokeDasharray = l
    s.style.strokeDashoffset = l
  })
  labels.forEach((t) => (t.style.opacity = 0))
  requestAnimationFrame(() => {
    shapes.forEach((s, i) => {
      s.style.transition = `stroke-dashoffset 1.6s cubic-bezier(.65,.05,.36,1) ${props.delay + i * 35}ms`
      s.style.strokeDashoffset = 0
    })
    const end = props.delay + shapes.length * 35 + 800
    labels.forEach((t, i) => {
      t.style.transition = `opacity .6s ease ${end + i * 90}ms`
      t.style.opacity = 1
    })
    setTimeout(() => flow.classList.add('is-on'), end + 400)
  })
})
</script>

<style scoped>
.hd { width: 100%; height: 100%; overflow: visible; }
.ln * { fill: none; stroke: rgba(247, 248, 250, 0.82); stroke-width: 1.3; vector-effect: non-scaling-stroke; }
.ln .thin { stroke-width: 0.7; stroke: rgba(247, 248, 250, 0.45); }
.ln .dim { stroke: var(--cyan); stroke-width: 0.8; }
.ln path.dim { fill: none; }
.ln .axis { stroke: var(--cyan); stroke-width: 0.6; opacity: 0.6; }
.ln .ground { stroke-width: 1.6; }
.ln .pipe { stroke: rgba(247, 248, 250, 0.95); stroke-width: 3.2; stroke-linejoin: round; }
.ln .sewer { stroke: rgba(247, 248, 250, 0.7); stroke-width: 3.2; stroke-linejoin: round; }
.ln .water { stroke: var(--cyan); stroke-width: 0.8; stroke-dasharray: 6 4 !important; }
.ln .leader { stroke: rgba(247, 248, 250, 0.4); stroke-width: 0.7; }
.hatch { stroke: rgba(247, 248, 250, 0.2); stroke-width: 1; }

.flow path { fill: none; stroke: var(--cyan); stroke-width: 3.2; stroke-dasharray: 4 14; stroke-linecap: round; opacity: 0; transition: opacity 1s ease; vector-effect: non-scaling-stroke; }
.flow .flow--sewer { stroke: #7fe9f0; }
.flow.is-on path { opacity: 1; animation: flow 1.2s linear infinite; }
@keyframes flow { to { stroke-dashoffset: -36; } }

.labels text { font-family: var(--font); font-size: 15px; font-weight: 500; fill: rgba(247, 248, 250, 0.85); }
</style>
