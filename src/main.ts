import './assets/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { setPrimeVue } from './modules/primevue.module'


import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
setPrimeVue(app)
app.use(router)

app.mount('#app')
