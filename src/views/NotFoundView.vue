<template>
  <!-- 404 по макету: тёмная сетка чертежа, разорванная труба, из разрыва капает вода -->
  <section class="nf dark">
    <div class="nf__frame" aria-hidden="true"><i /><i /><i /><i /></div>

    <div class="nf__pipe nf__pipe--l" aria-hidden="true">
      <span class="nf__flange" style="right: 45%" />
      <span class="nf__flange" style="right: 12%" />
      <svg class="nf__break" viewBox="0 0 14 48" preserveAspectRatio="none"><path d="M0 0h6l4 9-6 6 8 6-6 7 8 7-6 6 4 7H0" /></svg>
    </div>
    <div class="nf__pipe nf__pipe--r" aria-hidden="true">
      <span class="nf__flange" style="left: 45%" />
      <span class="nf__flange" style="left: 12%" />
      <svg class="nf__break" viewBox="0 0 14 48" preserveAspectRatio="none"><path d="M14 0H8L3 7l7 6-8 7 6 6-7 7 7 6-3 9h11" /></svg>
    </div>

    <!-- капли из разрыва -->
    <div class="nf__drops" aria-hidden="true">
      <svg v-for="n in 3" :key="n" class="nf__drop" :style="{ animationDelay: `${(n - 1) * 0.6}s` }" viewBox="0 0 10 16"><path d="M5 0C3 5 0 8 0 11a5 5 0 0 0 10 0C10 8 7 5 5 0Z" /></svg>
      <svg class="nf__ripple" viewBox="0 0 90 14"><ellipse cx="45" cy="7" rx="44" ry="6" /><ellipse cx="45" cy="7" rx="22" ry="3" /></svg>
    </div>

    <div class="container nf__in">
      <h1 class="nf__code">404</h1>
      <h2 class="nf__title">Страница не найдена</h2>
      <p class="nf__text">Возможно, её удалили<br />или адрес введён с ошибкой.</p>
      <router-link to="/" class="nf__btn">
        На главную
        <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 9h15M10 3l6 6-6 6" /></svg>
      </router-link>
    </div>
  </section>
</template>

<style scoped>
.nf {
  --pipe: #7fb2e5;
  --cell: clamp(120px, 15.6vw, 300px);
  --pipe-y: 43.5%;
  --pipe-h: clamp(40px, 3.6vw, 70px);
  position: relative; display: flex; align-items: center; justify-content: center; min-height: 100svh; overflow: hidden;
  background-color: var(--deep);
  /* тонкая сетка чертежа */
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: var(--cell) var(--cell);
  background-position: calc(50% + var(--cell) / 2) 50%;
}

.nf__frame { position: absolute; left: var(--gutter); right: var(--gutter); top: calc(var(--header-h) + clamp(16px, 1.8vw, 34px)); bottom: clamp(20px, 2vw, 40px); pointer-events: none; }
.nf__frame i { position: absolute; width: 11px; height: 11px; margin: -5px; opacity: 0.45; }
.nf__frame i::before, .nf__frame i::after { content: ''; position: absolute; background: var(--white); }
.nf__frame i::before { left: 5px; top: 0; width: 1px; height: 11px; }
.nf__frame i::after { left: 0; top: 5px; width: 11px; height: 1px; }
.nf__frame i:nth-child(1) { left: 0; top: 0; }
.nf__frame i:nth-child(2) { right: 0; top: 0; }
.nf__frame i:nth-child(3) { left: 0; bottom: 0; }
.nf__frame i:nth-child(4) { right: 0; bottom: 0; }

/* ---------- труба ---------- */
.nf__pipe { position: absolute; top: var(--pipe-y); width: 33%; height: var(--pipe-h); margin-top: calc(var(--pipe-h) / -2); border-top: 1.5px solid var(--pipe); border-bottom: 1.5px solid var(--pipe); background: rgba(127, 178, 229, 0.06); }
/* осевая штрихпунктирная */
.nf__pipe::before { content: ''; position: absolute; left: 0; right: 18px; top: 50%; height: 1px; background: repeating-linear-gradient(90deg, rgba(127, 178, 229, 0.45) 0 22px, transparent 22px 28px, rgba(127, 178, 229, 0.45) 28px 31px, transparent 31px 37px); }
.nf__pipe--l { left: 0; border-right: 0; animation: inL 1.2s var(--ease-out) 0.2s both; }
.nf__pipe--r { right: 0; animation: inR 1.2s var(--ease-out) 0.2s both; }
.nf__pipe--r::before { left: 18px; right: 0; }
@keyframes inL { from { transform: translateX(-100%); } }
@keyframes inR { from { transform: translateX(100%); } }
.nf__flange { position: absolute; top: -9px; bottom: -9px; width: clamp(5px, 0.4vw, 8px); background: var(--pipe); }
.nf__break { position: absolute; top: -1.5px; height: calc(100% + 3px); width: 14px; fill: var(--deep); stroke: var(--pipe); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
.nf__break path { vector-effect: non-scaling-stroke; }
.nf__pipe--l .nf__break { right: -13px; }
.nf__pipe--r .nf__break { left: -13px; }

/* ---------- капли ---------- */
.nf__drops { position: absolute; left: calc(33% - 6px); top: calc(var(--pipe-y) + var(--pipe-h) / 2 + 8px); width: 0; height: clamp(150px, 12vw, 230px); }
.nf__drop { position: absolute; left: -5px; top: 0; width: clamp(8px, 0.55vw, 11px); fill: var(--pipe); opacity: 0; animation: drip 1.8s cubic-bezier(0.55, 0, 0.9, 0.5) infinite; }
@keyframes drip {
  0% { opacity: 0; transform: translateY(0) scale(0.6); }
  12% { opacity: 1; transform: translateY(0) scale(1); }
  85% { opacity: 1; }
  100% { opacity: 0; transform: translateY(clamp(130px, 11vw, 210px)) scale(0.8); }
}
.nf__ripple { position: absolute; left: clamp(-45px, -2.3vw, -30px); bottom: 0; width: clamp(60px, 4.7vw, 90px); fill: none; stroke: var(--pipe); stroke-width: 0.8; opacity: 0.6; transform-origin: 50% 50%; animation: ripple 1.8s ease-out 1.5s infinite; }
@keyframes ripple { 0% { transform: scale(0.4); opacity: 0.8; } 100% { transform: scale(1.15); opacity: 0; } }

/* ---------- текст ---------- */
.nf__in { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; text-align: center; padding-top: calc(var(--header-h) + 20px); }
.nf__code { font-size: clamp(120px, 13.5vw, 260px); font-weight: 300; letter-spacing: -0.02em; line-height: 0.9; color: var(--white); animation: fade 1s var(--ease-out) 0.3s both; }
.nf__title { margin-top: clamp(40px, 4.4vw, 84px); font-size: clamp(26px, 2.4vw, 46px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.2; color: var(--white); animation: fade 1s var(--ease-out) 0.5s both; }
.nf__text { margin: clamp(14px, 1.3vw, 24px) 0 0; font-size: clamp(16px, 1.2vw, 23px); line-height: 1.55; color: rgba(255, 255, 255, 0.6); animation: fade 1s var(--ease-out) 0.65s both; }
.nf__btn { display: inline-flex; align-items: center; gap: clamp(24px, 2.2vw, 42px); height: clamp(50px, 3.4vw, 64px); margin-top: clamp(24px, 2.2vw, 42px); padding: 0 clamp(20px, 1.6vw, 30px); background: var(--white); color: var(--deep-2); font-size: 16px; font-weight: 500; transition: background 0.3s, color 0.3s; animation: fade 1s var(--ease-out) 0.8s both; }
.nf__btn svg { width: 18px; fill: none; stroke: currentColor; stroke-width: 1.6; transition: transform 0.4s var(--ease); }
.nf__btn:hover { background: var(--blue); color: var(--white); }
.nf__btn:hover svg { transform: translateX(4px); }
@keyframes fade { from { opacity: 0; transform: translateY(14px); } }

@media (max-width: 900px) {
  .nf__pipe { width: 22%; }
  .nf__drops { left: calc(22% - 6px); }
}
@media (max-width: 640px) {
  .nf { --pipe-y: 24%; }
  .nf__pipe { width: 26%; }
  .nf__drops { display: none; }
  .nf__in { padding-top: calc(var(--header-h) + 120px); }
}
@media (prefers-reduced-motion: reduce) {
  .nf__pipe, .nf__code, .nf__title, .nf__text, .nf__btn { animation: none; }
  .nf__drop, .nf__ripple { animation: none; opacity: 1; }
}
</style>
