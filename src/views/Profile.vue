<template>
  <div class="space-y-6">
    <!-- 页面标题 -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900 mb-2">个人中心</h1>
      <p class="text-gray-600">管理您的个人信息和账户设置。</p>
    </div>

    <!-- 个人信息卡片 -->
    <v-card
      class="!rounded-2xl !shadow-lg hover:!shadow-xl border border-slate-100 transition-all duration-300"
    >
      <v-card-title class="px-6 py-4 border-b border-slate-50">
        <div class="flex items-center space-x-3">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center"
          >
            <v-icon icon="mdi-account" color="white" size="small" />
          </div>
          <span class="text-xl font-semibold text-gray-800">个人信息</span>
        </div>
      </v-card-title>
      <v-card-text>
        <v-form>
          <v-row>
            <v-col cols="12" class="text-center mb-4">
              <v-avatar size="100" class="mb-4">
                <v-img :src="userInfo.avatar || '/avatar-placeholder.jpg'" :alt="userInfo.name" />
              </v-avatar>
              <div>
                <v-btn color="primary" variant="outlined" size="small"> 更换头像 </v-btn>
              </div>
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field v-model="userInfo.name" label="姓名" variant="outlined" />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field v-model="userInfo.email" label="邮箱" variant="outlined" readonly />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field v-model="userInfo.phone" label="手机号" variant="outlined" />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field v-model="userInfo.department" label="部门" variant="outlined" />
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
      <v-card-actions class="justify-end px-6 pb-6">
        <v-btn color="primary" variant="elevated"> 保存修改 </v-btn>
      </v-card-actions>
    </v-card>

    <!-- 修改密码 -->
    <v-card
      class="!rounded-2xl !shadow-lg hover:!shadow-xl border border-slate-100 transition-all duration-300"
    >
      <v-card-title class="px-6 py-4 border-b border-slate-50">
        <div class="flex items-center space-x-3">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 flex items-center justify-center"
          >
            <v-icon icon="mdi-lock" color="white" size="small" />
          </div>
          <span class="text-xl font-semibold text-gray-800">修改密码</span>
        </div>
      </v-card-title>
      <v-card-text>
        <v-form>
          <v-row>
            <v-col cols="12" md="4">
              <v-text-field
                v-model="passwordForm.oldPassword"
                label="当前密码"
                type="password"
                variant="outlined"
              />
            </v-col>

            <v-col cols="12" md="4">
              <v-text-field
                v-model="passwordForm.newPassword"
                label="新密码"
                type="password"
                variant="outlined"
              />
            </v-col>

            <v-col cols="12" md="4">
              <v-text-field
                v-model="passwordForm.confirmPassword"
                label="确认密码"
                type="password"
                variant="outlined"
              />
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
      <v-card-actions class="justify-end px-6 pb-6">
        <v-btn color="warning" variant="elevated"> 修改密码 </v-btn>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 用户信息
const userInfo = ref({
  name: '管理员',
  email: 'admin@example.com',
  phone: '13800138000',
  department: '技术部',
  avatar: '',
})

// 密码表单
const passwordForm = ref({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
})
</script>
