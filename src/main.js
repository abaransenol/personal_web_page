import './assets/main.css'

import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import Index from './pages/Index.vue'
import i18n from './i18n'

const routes = [
  { path: '/', component: Index },
]

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app }) => {
    app.use(i18n)
  },
)
