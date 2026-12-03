import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { draw } from './directives/draw'
import { reveal } from './directives/reveal'
import './styles/main.css'
import { t } from './i18n'

const app = createApp(App)
app.config.globalProperties.$t = t
app
  .use(router)
  .directive('draw', draw)
  .directive('reveal', reveal)
  .mount('#app')
