import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue'), meta: { title: 'Инжиниринг водных систем полного цикла' } },
  { path: '/projects', name: 'projects', component: () => import('@/views/ProjectsView.vue'), meta: { title: 'Проекты', noCta: true } },
  { path: '/projects/:slug', name: 'project', component: () => import('@/views/ProjectView.vue'), meta: { title: 'Проект', noCta: true } },
  { path: '/services', name: 'services', component: () => import('@/views/ServicesView.vue'), meta: { title: 'Услуги', dark: true } },
  { path: '/services/:slug', name: 'service', component: () => import('@/views/ServiceView.vue'), meta: { title: 'Услуга' } },
  { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue'), meta: { title: 'О компании' } },
  { path: '/career', name: 'career', component: () => import('@/views/CareerView.vue'), meta: { title: 'Карьера' } },
  { path: '/career/:id', name: 'vacancy', component: () => import('@/views/VacancyView.vue'), meta: { title: 'Вакансия', noCta: true } },
  { path: '/blog', name: 'blog', component: () => import('@/views/BlogView.vue'), meta: { title: 'Блог' } },
  { path: '/blog/:slug', name: 'post', component: () => import('@/views/PostView.vue'), meta: { title: 'Статья' } },
  { path: '/contacts', name: 'contacts', component: () => import('@/views/ContactsView.vue'), meta: { title: 'Контакты', dark: true, noCta: true } },
  { path: '/privacy', name: 'privacy', component: () => import('@/views/PrivacyView.vue'), meta: { title: 'Политика конфиденциальности' } },
  { path: '/offer', name: 'offer', component: () => import('@/views/OfferView.vue'), meta: { title: 'Публичная оферта' } },
  { path: '/thank-you', name: 'thanks', component: () => import('@/views/ThanksView.vue'), meta: { title: 'Спасибо за заявку', dark: true, bare: true } },
  { path: '/:pathMatch(.*)*', name: 'notfound', component: () => import('@/views/NotFoundView.vue'), meta: { title: 'Страница не найдена', dark: true, bare: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // прокрутку делает переход страниц в App.vue
  scrollBehavior: () => false,
})

router.afterEach((to) => {
  document.title = `${to.meta.title || ''} — Water Engineering-Pro`
})

export default router
