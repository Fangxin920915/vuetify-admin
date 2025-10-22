<template>
  <v-app-bar
    elevation="0"
    color="surface"
    height="72"
    app
    class="header !bg-white/95 backdrop-blur-md !shadow-sm !border-b !border-gray-100"
  >
    <!-- 左侧菜单按钮 -->
    <template #prepend>
      <div class="px-4">
        <v-btn
          :icon="mobile ? 'mdi-menu' : 'mdi-menu-open'"
          variant="text"
          size="small"
          class="!w-10 !h-10 !rounded-xl hover:bg-slate-50 transition-all duration-200"
          @click="handleToggleSidebar"
        />
      </div>
    </template>

    <!-- 面包屑导航 (桌面端显示) -->
    <div class="d-none d-md-flex align-center flex-1 px-4">
      <v-breadcrumbs :items="breadcrumbItems" density="compact" class="pa-0">
        <template #item="{ item }">
          <v-breadcrumbs-item :to="item.href" :disabled="item.disabled" class="text-body-2">
            {{ item.title }}
          </v-breadcrumbs-item>
        </template>
        <template #divider>
          <v-icon icon="mdi-chevron-right" size="small" />
        </template>
      </v-breadcrumbs>
    </div>

    <!-- 右侧操作区域 -->
    <template #append>
      <div class="flex items-center space-x-4 px-4">
        <!-- 功能按钮组 -->
        <div class="flex items-center space-x-3">
          <!-- 搜索按钮 -->
          <v-btn
            icon="mdi-magnify"
            variant="text"
            size="small"
            class="!w-10 !h-10 !rounded-xl hover:bg-blue-50/80 hover:text-blue-500 transition-all duration-200"
            @click="showSearchDialog = true"
          />

          <!-- 全屏按钮 -->
          <v-btn
            :icon="isFullscreen ? 'mdi-fullscreen-exit' : 'mdi-fullscreen'"
            variant="text"
            size="small"
            class="!w-10 !h-10 !rounded-xl hover:bg-emerald-50/80 hover:text-emerald-500 transition-all duration-200"
            @click="toggleFullscreen"
          />

          <!-- 主题切换 -->
          <v-btn
            :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
            variant="text"
            size="small"
            class="!w-10 !h-10 !rounded-xl hover:bg-amber-50/80 hover:text-amber-500 transition-all duration-200"
            @click="toggleTheme"
          />

          <!-- 通知按钮 -->
          <div class="relative">
            <v-btn
              icon="mdi-bell-outline"
              variant="text"
              size="small"
              class="!w-10 !h-10 !rounded-xl hover:bg-red-50/80 hover:text-red-500 transition-all duration-200"
            >
              <v-icon>mdi-bell-outline</v-icon>
            </v-btn>
            <div
              class="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-md animate-bounce border-2 border-white"
            >
              3
            </div>
          </div>
        </div>

        <!-- 用户菜单 -->
        <v-menu offset-y>
          <template #activator="{ props: menuProps }">
            <div
              v-bind="menuProps"
              class="flex items-center space-x-3 px-3 py-2 rounded-xl hover:bg-slate-50 transition-all duration-200 cursor-pointer"
            >
              <v-avatar size="36" class="shadow-sm border-2 border-white">
                <v-img :src="userInfo.avatar || '/avatar-placeholder.jpg'" :alt="userInfo.name" />
              </v-avatar>
              <div class="d-none d-sm-block text-left">
                <p class="text-sm font-semibold text-gray-800 mb-0">{{ userInfo.name }}</p>
                <p class="text-xs text-gray-500 mb-0">管理员</p>
              </div>
              <v-icon icon="mdi-chevron-down" size="small" class="text-gray-400" />
            </div>
          </template>

          <v-list>
            <v-list-item
              prepend-icon="mdi-account"
              title="个人资料"
              @click="$router.push('/profile')"
            />
            <v-list-item prepend-icon="mdi-cog" title="设置" @click="$router.push('/settings')" />
            <v-divider />
            <v-list-item prepend-icon="mdi-logout" title="退出登录" @click="handleLogout" />
          </v-list>
        </v-menu>
      </div>
    </template>
  </v-app-bar>

  <!-- 搜索对话框 -->
  <v-dialog v-model="showSearchDialog" max-width="600">
    <v-card>
      <v-card-title>
        <span class="text-h6">全局搜索</span>
      </v-card-title>
      <v-card-text>
        <v-text-field
          v-model="searchQuery"
          label="搜索菜单、功能..."
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          autofocus
          clearable
          @keyup.enter="handleSearch"
        />
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn color="grey-darken-1" variant="text" @click="showSearchDialog = false"> 取消 </v-btn>
        <v-btn color="primary" variant="text" @click="handleSearch"> 搜索 </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTheme } from 'vuetify'

interface Props {
  mobile: boolean
}

interface Emits {
  (e: 'toggleSidebar'): void
  (e: 'toggleMobileSidebar'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const route = useRoute()
const router = useRouter()
const theme = useTheme()

// 状态
const showSearchDialog = ref(false)
const searchQuery = ref('')
const isFullscreen = ref(false)

// 用户信息 (模拟数据)
const userInfo = ref({
  name: '管理员',
  avatar: '',
  email: 'admin@example.com',
})

// 主题切换
const isDark = computed(() => theme.global.name.value === 'dark')

const toggleTheme = () => {
  const newTheme = isDark.value ? 'light' : 'dark'
  theme.global.name.value = newTheme
  localStorage.setItem('theme', newTheme)
}

// 全屏功能
const toggleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
    isFullscreen.value = true
  } else {
    document.exitFullscreen()
    isFullscreen.value = false
  }
}

// 面包屑导航
const breadcrumbItems = computed(() => {
  const paths = route.path.split('/').filter(path => path)
  const items = [{ title: '首页', href: '/', disabled: false }]

  let currentPath = ''
  paths.forEach(path => {
    currentPath += `/${path}`
    items.push({
      title: getRouteTitle(path),
      href: currentPath,
      disabled: currentPath === route.path,
    })
  })

  return items
})

// 获取路由标题
const getRouteTitle = (path: string): string => {
  const titleMap: Record<string, string> = {
    dashboard: '工作台',
    users: '用户管理',
    roles: '角色管理',
    permissions: '权限管理',
    system: '系统管理',
    settings: '系统设置',
    logs: '操作日志',
    monitor: '系统监控',
    analytics: '数据统计',
    profile: '个人中心',
  }
  return titleMap[path] || path
}

// 处理侧边栏切换
const handleToggleSidebar = () => {
  if (props.mobile) {
    emit('toggleMobileSidebar')
  } else {
    emit('toggleSidebar')
  }
}

// 搜索处理
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    // 实现搜索逻辑
    console.log('搜索:', searchQuery.value)
  }
  showSearchDialog.value = false
}

// 退出登录
const handleLogout = () => {
  // 实现退出登录逻辑
  router.push('/login')
}

// 监听全屏状态变化
const handleFullscreenChange = () => {
  isFullscreen.value = !!document.fullscreenElement
}

onMounted(() => {
  document.addEventListener('fullscreenchange', handleFullscreenChange)
})

onUnmounted(() => {
  document.removeEventListener('fullscreenchange', handleFullscreenChange)
})
</script>

<style scoped>
.header {
  border-bottom: 1px solid rgb(var(--v-theme-surface-variant));
}

:deep(.v-toolbar__content) {
  padding-left: 16px;
  padding-right: 16px;
}

:deep(.v-breadcrumbs-item--disabled) {
  color: rgb(var(--v-theme-on-surface));
}
</style>
