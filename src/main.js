// import { createApp } from 'vue'
// import App from './App.vue'

// createApp(App).mount('#app')


import { createApp } from 'vue'
import App from './App.vue'
import MyForm from './components/MyForm.vue'

const app = createApp(App)

// نسجل الـ component بشكل global
app.component("GlobalForm", MyForm)

app.mount('#app')

