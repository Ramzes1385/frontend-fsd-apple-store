import App from './App.vue'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createAppRouter } from '@/app/routes'

const app = createApp(App)
const pinia = createPinia()
const router = createAppRouter()

app.use(pinia)
app.use(router)
await router.isReady()
app.mount('#app')
