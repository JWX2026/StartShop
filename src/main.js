import { createApp } from 'vue'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import router from './router'
import { useUserStore } from '@/store/userStore'
import '@/assets/styles/reset.scss'
import '@/assets/styles/motion.scss'
import '@fortawesome/fontawesome-free/css/all.min.css'

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
const pinia = createPinia()
// 挂载持久化插件
pinia.use(piniaPluginPersistedstate)

app.use(pinia)
app.use(router)

useUserStore(pinia)

app.use(ElementPlus)
app.mount('#app')
