import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import { useStorage } from '@vueuse/core'
import en from '@/locales/eng'
import ru from '@/locales/ru'
import App from './App.vue'
import router from './router'

const locale = useStorage('app-locale')

const i18n = createI18n({
  legacy: false,
  locale: locale.value || 'ru',
  messages: {
    en,
    ru,
  },
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)

app.mount('#app')
