<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- 头部 -->
      <div class="text-center">
        <h2 class="mt-6 text-3xl font-extrabold text-gray-900">登录到 {{ appTitle }}</h2>
        <p class="mt-2 text-sm text-gray-600">现代化的后台管理系统</p>
      </div>

      <!-- 登录表单 -->
      <v-card class="!shadow-material-lg">
        <v-card-text class="p-8">
          <v-form v-model="formValid" @submit.prevent="handleLogin">
            <div class="space-y-4">
              <v-text-field
                v-model="loginForm.email"
                label="邮箱地址"
                type="email"
                variant="outlined"
                prepend-inner-icon="mdi-email"
                :rules="emailRules"
                required
              />

              <v-text-field
                v-model="loginForm.password"
                label="密码"
                :type="showPassword ? 'text' : 'password'"
                variant="outlined"
                prepend-inner-icon="mdi-lock"
                :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                :rules="passwordRules"
                required
                @click:append-inner="showPassword = !showPassword"
              />

              <div class="flex items-center justify-between">
                <v-checkbox
                  v-model="loginForm.remember"
                  label="记住我"
                  density="compact"
                  hide-details
                />
                <a href="#" class="text-sm text-primary hover:underline"> 忘记密码？ </a>
              </div>
            </div>

            <v-btn
              type="submit"
              color="primary"
              variant="elevated"
              size="large"
              block
              class="mt-6"
              :loading="loading"
              :disabled="!formValid"
            >
              登录
            </v-btn>
          </v-form>
        </v-card-text>
      </v-card>

      <!-- 底部 -->
      <div class="text-center">
        <p class="text-sm text-gray-600">© 2025 {{ appTitle }}. Powered by Vuetify</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const appTitle = import.meta.env.VITE_APP_TITLE || 'Vuetify Admin'

// 表单状态
const formValid = ref(false)
const loading = ref(false)
const showPassword = ref(false)

// 登录表单
const loginForm = ref({
  email: 'admin@example.com',
  password: '123456',
  remember: false,
})

// 验证规则
const emailRules = [
  (v: string) => !!v || '邮箱不能为空',
  (v: string) => /.+@.+\..+/.test(v) || '邮箱格式不正确',
]

const passwordRules = [
  (v: string) => !!v || '密码不能为空',
  (v: string) => v.length >= 6 || '密码至少6位',
]

// 登录处理
const handleLogin = async () => {
  if (!formValid.value) return

  loading.value = true

  try {
    // 模拟登录
    await new Promise(resolve => setTimeout(resolve, 1000))

    // 保存 token
    localStorage.setItem('auth_token', 'mock-token')

    // 跳转到主页
    router.push('/')
  } catch (error) {
    console.error('登录失败:', error)
  } finally {
    loading.value = false
  }
}
</script>
