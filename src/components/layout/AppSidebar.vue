<template>
  <v-navigation-drawer
    v-model="drawerModel"
    :rail="collapsed && !mobile"
    :temporary="mobile"
    :permanent="!mobile"
    app
    class="sidebar !bg-white/98 backdrop-blur-md !shadow-xl !border-r-0"
    :width="280"
    :rail-width="68"
    color="surface"
    elevation="0"
  >
    <!-- 侧边栏头部 -->
    <div
      class="sidebar-header bg-gradient-to-r from-blue-500 to-indigo-600 relative overflow-hidden"
      style="height: 72px"
    >
      <!-- 背景装饰 -->
      <div class="absolute inset-0">
        <div class="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-white/10"></div>
        <div class="absolute -left-4 -bottom-4 w-16 h-16 rounded-full bg-white/5"></div>
      </div>

      <div class="relative flex items-center px-6 h-full">
        <div
          class="w-10 h-10 rounded-xl bg-white/25 backdrop-blur-sm flex items-center justify-center mr-3 shadow-lg border border-white/20"
        >
          <v-icon icon="mdi-view-dashboard" color="white" size="large" />
        </div>
        <div v-show="!collapsed || mobile" class="sidebar-title text-white">
          <h3 class="text-lg font-bold mb-0 drop-shadow-sm">{{ appTitle }}</h3>
          <p class="text-xs opacity-90 font-medium">后台管理系统</p>
        </div>
      </div>

      <!-- 装饰性渐变分割线 -->
      <div
        class="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/40 to-transparent"
      ></div>
    </div>

    <!-- 导航菜单 -->
    <div class="p-4 space-y-1">
      <template v-for="item in menuItems" :key="item.title">
        <!-- 单级菜单 -->
        <router-link
          v-if="!item.children"
          :to="item.to"
          class="flex items-center p-3 text-gray-600 hover:text-white rounded-xl transition-all duration-200 group"
          :class="{
            'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md':
              $route.path === item.to,
            'hover:bg-gradient-to-r hover:from-blue-400 hover:to-indigo-500':
              $route.path !== item.to,
          }"
        >
          <v-icon :icon="item.icon" size="small" class="mr-3" />
          <span v-show="!collapsed || mobile" class="font-medium">{{ item.title }}</span>
        </router-link>

        <!-- 多级菜单 -->
        <div v-else class="mb-2">
          <!-- 分组标题 -->
          <div
            class="flex items-center p-3 text-gray-500 cursor-pointer rounded-xl hover:bg-slate-50 transition-colors duration-200"
            @click="toggleGroup(item.title)"
            v-show="!collapsed || mobile"
          >
            <v-icon :icon="item.icon" size="small" class="mr-3" />
            <span class="font-medium flex-1">{{ item.title }}</span>
            <v-icon
              :icon="expandedGroups.includes(item.title) ? 'mdi-chevron-up' : 'mdi-chevron-down'"
              size="small"
              class="transition-transform duration-200"
            />
          </div>

          <!-- 子菜单 -->
          <v-expand-transition>
            <div
              v-show="expandedGroups.includes(item.title) && (!collapsed || mobile)"
              class="ml-6 mt-2 space-y-1"
            >
              <router-link
                v-for="subItem in item.children"
                :key="subItem.title"
                :to="subItem.to"
                class="flex items-center p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-150"
                :class="{ 'text-blue-600 bg-blue-50 font-medium': $route.path === subItem.to }"
              >
                <div class="w-2 h-2 rounded-full bg-gray-300 mr-3"></div>
                <span class="text-sm">{{ subItem.title }}</span>
              </router-link>
            </div>
          </v-expand-transition>
        </div>
      </template>
    </div>

    <!-- 侧边栏底部 -->
    <template #append>
      <div class="p-4 border-t border-gray-100">
        <div
          v-if="!mobile"
          class="flex items-center justify-center p-3 bg-gradient-to-r from-slate-50 to-slate-100 hover:from-blue-400 hover:to-indigo-500 rounded-xl cursor-pointer transition-all duration-300 group border border-slate-200 hover:border-transparent shadow-sm hover:shadow-md"
          @click="toggleCollapsed"
        >
          <v-icon
            :icon="collapsed ? 'mdi-chevron-right' : 'mdi-chevron-left'"
            size="small"
            class="text-gray-600 group-hover:text-white transition-colors duration-300"
          />
          <span
            v-show="!collapsed"
            class="ml-2 text-sm font-medium text-gray-700 group-hover:text-white transition-colors duration-300"
          >
            {{ collapsed ? '展开菜单' : '折叠菜单' }}
          </span>
        </div>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface MenuItem {
  title: string
  icon: string
  to?: string
  children?: MenuItem[]
}

interface Props {
  collapsed: boolean
  mobileOpen: boolean
  mobile: boolean
}

interface Emits {
  (e: 'update:collapsed', value: boolean): void
  (e: 'update:mobileOpen', value: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 应用标题
const appTitle = import.meta.env.VITE_APP_TITLE || 'Vuetify Admin'

// 展开的分组
const expandedGroups = ref(['用户管理', '系统管理'])

// 双向绑定
const drawerModel = computed({
  get: () => (props.mobile ? props.mobileOpen : true),
  set: (value: boolean) => {
    if (props.mobile) {
      emit('update:mobileOpen', value)
    }
  },
})

// 切换折叠状态
const toggleCollapsed = () => {
  emit('update:collapsed', !props.collapsed)
}

// 切换分组展开状态
const toggleGroup = (groupTitle: string) => {
  const index = expandedGroups.value.indexOf(groupTitle)
  if (index > -1) {
    expandedGroups.value.splice(index, 1)
  } else {
    expandedGroups.value.push(groupTitle)
  }
}

// 菜单项配置
const menuItems: MenuItem[] = [
  {
    title: '工作台',
    icon: 'mdi-view-dashboard',
    to: '/dashboard',
  },
  {
    title: '用户管理',
    icon: 'mdi-account-group',
    children: [
      {
        title: '用户列表',
        icon: 'mdi-account-multiple',
        to: '/users',
      },
      {
        title: '角色管理',
        icon: 'mdi-account-key',
        to: '/roles',
      },
      {
        title: '权限管理',
        icon: 'mdi-shield-account',
        to: '/permissions',
      },
    ],
  },
  {
    title: '系统管理',
    icon: 'mdi-cog',
    children: [
      {
        title: '系统设置',
        icon: 'mdi-cog-outline',
        to: '/system/settings',
      },
      {
        title: '操作日志',
        icon: 'mdi-file-document-outline',
        to: '/system/logs',
      },
      {
        title: '系统监控',
        icon: 'mdi-monitor',
        to: '/system/monitor',
      },
    ],
  },
  {
    title: '数据统计',
    icon: 'mdi-chart-line',
    to: '/analytics',
  },
  {
    title: '个人中心',
    icon: 'mdi-account-circle',
    to: '/profile',
  },
]
</script>

<style scoped>
.sidebar {
  border-right: none !important;
}

.sidebar-header {
  position: sticky;
  top: 0;
  z-index: 1;
}

.sidebar-title {
  overflow: hidden;
  transition: opacity 0.3s ease;
}

:deep(.v-navigation-drawer--rail) .sidebar-title {
  opacity: 0;
}

/* 路由链接样式 */
a {
  text-decoration: none;
  color: inherit;
}

a.router-link-active {
  background: linear-gradient(135deg, #3b82f6, #6366f1) !important;
  color: white !important;
  box-shadow: 0 4px 8px rgba(59, 130, 246, 0.3);
}

/* 折叠状态下的特殊样式 */
:deep(.v-navigation-drawer--rail) .sidebar-header h3,
:deep(.v-navigation-drawer--rail) .sidebar-header p {
  opacity: 0;
  transition: opacity 0.2s ease;
}
</style>
