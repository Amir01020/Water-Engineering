<template>
  <footer class="site-ftr">
  <!-- Заявка -->
  <section class="cta">
    <div class="container cta__box">
      <div class="cta__l">
        <h2 class="h2" v-reveal>{{ $t('cta.title') }}</h2>
        <p class="muted cta__text">{{ $t('cta.text') }}</p>
      </div>
      <div class="cta__r">
        <a :href="site.phoneHref" class="cta__phone">{{ site.phone }}</a>
        <button class="btn" @click="openLead('Футер')">
          {{ $t('cta.btn') }}
          <svg class="arr" viewBox="0 0 18 18"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" /></svg>
        </button>
      </div>
    </div>
  </section>

  <div class="ftr dark">
    <!-- Штамп чертежа -->
    <div class="container">
      <div class="stamp">
        <div class="stamp__cell stamp__logo">
          <router-link to="/" aria-label="На главную"><LogoMark variant="full" /></router-link>
          <p class="muted stamp__note">{{ $t('ftr.note') }}</p>
        </div>

        <div class="stamp__cell">
          <p class="mono stamp__k">{{ $t('ftr.sections') }}</p>
          <router-link v-for="n in nav" :key="n.to" :to="n.to" class="stamp__a">{{ $t(n.key) }}</router-link>
        </div>

        <div class="stamp__cell">
          <p class="mono stamp__k">{{ $t('ftr.contacts') }}</p>
          <a :href="site.phoneHref" class="stamp__a stamp__big">{{ site.phone }}</a>
          <a :href="`mailto:${site.email}`" class="stamp__a">{{ site.email }}</a>
          <p class="stamp__t muted">{{ $t('ftr.address') }}</p>
          <div class="stamp__soc">
            <a v-for="s in site.socials" :key="s.name" :href="s.href" target="_blank" rel="noopener" class="tag">{{ s.name }}</a>
          </div>
        </div>

        <div class="stamp__cell stamp__legal">
          <p class="mono stamp__k">{{ $t('ftr.legal') }}</p>
          <dl>
            <dt>Юр. наименование</dt><dd>{{ site.legalName }}</dd>
            <dt>Регистрация</dt><dd>{{ site.registration }}</dd>
            <dt>Лицензия</dt><dd>{{ site.license }}</dd>
          </dl>
        </div>

        <div class="stamp__row mono">
          <span>© {{ year }} Water Engineering-Pro</span>
          <router-link to="/privacy">{{ $t('ftr.privacy') }}</router-link>
          <router-link to="/offer">{{ $t('ftr.offer') }}</router-link>        </div>
      </div>
    </div>
  </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import LogoMark from './LogoMark.vue'
import { nav, site } from '@/data/site'
import { openLead } from '@/composables/ui'

const route = useRoute()
const year = new Date().getFullYear()
const sheet = computed(() => {
  const i = nav.findIndex((n) => route.path.startsWith(n.to))
  return String(i + 2).padStart(2, '0')
})
</script>

<style scoped>
.cta { padding: 0 var(--gap) var(--gap); }
.cta__box { display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; flex-wrap: wrap;
  max-width: none; padding-top: clamp(40px, 5vw, 72px); padding-bottom: clamp(40px, 5vw, 72px);
  background: var(--surface); border: 1px solid var(--line); }
.cta__text { margin-top: 14px; font-size: 17px; }
.cta__r { display: flex; align-items: center; gap: 28px; flex-wrap: wrap; }
.cta__phone { font-size: clamp(20px, 1.8vw, 26px); font-weight: 600; letter-spacing: -0.01em; transition: color .3s; }
.cta__phone:hover { color: var(--cyan); }
.ftr { color: var(--white); margin: 0 var(--gap) var(--gap); padding-top: 24px; padding-bottom: 24px; overflow: hidden; }

.stamp {
  margin-top: 0;
  display: grid;
  grid-template-columns: 1.4fr 0.8fr 1.1fr 1.2fr;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 0;
  overflow: hidden;
}
.stamp__cell { padding: 28px; border-right: 1px solid rgba(247, 248, 250, 0.22); display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }
.stamp__cell:nth-child(4) { border-right: 0; }
.stamp__k { color: var(--cyan); margin-bottom: 8px; }
.stamp__note { font-size: 14px; max-width: 300px; margin-top: 18px; }
.stamp__a { font-size: 15px; transition: color 0.3s; }
.stamp__a:hover { color: var(--cyan); }
.stamp__big { font-size: 20px; font-weight: 600; }
.stamp__t { font-size: 14px; }
.stamp__soc { display: flex; gap: 8px; margin-top: 6px; flex-wrap: wrap; }
.stamp__legal dl { margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 8px 16px; font-size: 13px; }
.stamp__legal dt { color: rgba(247, 248, 250, 0.5); }
.stamp__legal dd { margin: 0; }
.stamp__row {
  grid-column: 1 / -1;
  display: flex; gap: 28px; flex-wrap: wrap; align-items: center;
  padding: 16px 28px; border-top: 1px solid rgba(247, 248, 250, 0.22);
  font-size: 13px; color: rgba(247, 248, 250, 0.6);
}
.stamp__row a:hover { color: var(--cyan); }
.stamp__sheet { margin-left: auto; }
.stamp__sheet b { color: var(--cyan); font-weight: 500; }

@media (max-width: 1080px) {
  .stamp { grid-template-columns: 1fr 1fr; }
  .stamp__cell:nth-child(2) { border-right: 0; }
  .stamp__cell:nth-child(-n + 2) { border-bottom: 1px solid rgba(247, 248, 250, 0.22); }
}
@media (max-width: 640px) {
  .stamp { grid-template-columns: 1fr; }
  .stamp__cell { border-right: 0; border-bottom: 1px solid rgba(247, 248, 250, 0.22); }
  .stamp__cell:nth-child(4) { border-bottom: 0; }
  .stamp__sheet { margin-left: 0; }
}
</style>
