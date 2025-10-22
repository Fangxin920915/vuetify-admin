import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import router from './router'

// 全局样式
import './styles/main.scss'

const app = createApp(App)

// 插件注册
app.use(createPinia())
app.use(router)
app.use(vuetify)

// 挂载应用
app.mount('#app')

// 开发环境调试
if (import.meta.env.DEV) {
  console.log('🚀 Vuetify Admin 开发模式已启动')
  console.log('🔧 环境变量:', import.meta.env)
}
