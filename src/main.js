import './assets/main.css'
import 'lenis/dist/lenis.css'
import { createApp } from 'vue'
import LenisVue from 'lenis/vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

app.mount('#app')
