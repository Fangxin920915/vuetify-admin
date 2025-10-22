<template>
  <v-app>
    <!-- 侧边栏 -->
    <AppSidebar
      v-model:collapsed="sidebarCollapsed"
      v-model:mobile-open="mobileSidebarOpen"
      :mobile="mobile"
    />

    <!-- 顶部导航栏 -->
    <AppHeader
      :mobile="mobile"
      @toggle-sidebar="toggleSidebar"
      @toggle-mobile-sidebar="toggleMobileSidebar"
    />

    <!-- 主内容区域 -->
    <v-main class="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 min-h-screen">
      <div class="min-h-full flex flex-col">
        <v-container fluid class="pa-6 flex-1">
          <!-- 面包屑导航 -->
          <AppBreadcrumb class="mb-6" />

          <!-- 页面内容 -->
          <div class="pb-20">
            <router-view />
          </div>
        </v-container>

        <!-- 底部 -->
        <AppFooter />
      </div>
    </v-main>

    <!-- 移动端蒙层 -->
    <v-overlay
      v-if="mobile && mobileSidebarOpen"
      class="d-md-none"
      @click="mobileSidebarOpen = false"
    />
  </v-app>
</template>

<script setup lang="ts">
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import { ref, watch } from 'vue'
import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()

// 侧边栏状态
const sidebarCollapsed = ref(false)
const mobileSidebarOpen = ref(false)

// 切换桌面端侧边栏折叠状态
const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

// 切换移动端侧边栏开关状态
const toggleMobileSidebar = () => {
  mobileSidebarOpen.value = !mobileSidebarOpen.value
}

// 保存侧边栏状态到本地存储
const saveSidebarState = () => {
  localStorage.setItem('sidebarCollapsed', JSON.stringify(sidebarCollapsed.value))
}

// 从本地存储恢复侧边栏状态
const restoreSidebarState = () => {
  const saved = localStorage.getItem('sidebarCollapsed')
  if (saved !== null) {
    sidebarCollapsed.value = JSON.parse(saved)
  }
}

// 页面加载时恢复状态
restoreSidebarState()

// 监听状态变化并保存
watch(sidebarCollapsed, saveSidebarState)
</script>

<style scoped>
/* Vuetify 布局样式已由组件内置处理 */
@media (max-width: 960px) {
  :deep(.v-container) {
    @apply px-4;
  }
}
</style>
