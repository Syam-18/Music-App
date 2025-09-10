<<<<<<< HEAD
import './assets/main.css'

=======
>>>>>>> master
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
<<<<<<< HEAD
// import router from './router'
=======
import router from './router'
>>>>>>> master

const app = createApp(App)

app.use(createPinia())
<<<<<<< HEAD
// app.use(router)
=======
app.use(router)
>>>>>>> master

app.mount('#app')
