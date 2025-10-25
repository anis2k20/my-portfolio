import { createApp } from 'vue'
import "./assets/css/tailwind.css"
import 'aos/dist/aos.css' // AOS styles
import AOS from 'aos'
import router from './router'
import App from './App.vue'

const app = createApp(App);

app.use(router)

app.mixin({
  mounted() {
    AOS.init({
      once: true, // animation happens only once when scrolling
      duration: 800, // global animation duration in ms
      easing: 'ease-out-cubic', // easing function
    })
  }
})
app.mount('#app')
