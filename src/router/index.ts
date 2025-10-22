import DefaultLayout from '@/layouts/DefaultLayout.vue'
import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'

// 路由配置
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: DefaultLayout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: {
          title: '工作台',
          icon: 'mdi-view-dashboard',
        },
      },
      {
        path: 'users',
        name: 'Users',
        component: () => import('@/views/user/UserList.vue'),
        meta: {
          title: '用户列表',
          icon: 'mdi-account-multiple',
        },
      },
      {
        path: 'roles',
        name: 'Roles',
        component: () => import('@/views/user/RoleList.vue'),
        meta: {
          title: '角色管理',
          icon: 'mdi-account-key',
        },
      },
      {
        path: 'permissions',
        name: 'Permissions',
        component: () => import('@/views/user/PermissionList.vue'),
        meta: {
          title: '权限管理',
          icon: 'mdi-shield-account',
        },
      },
      {
        path: 'system',
        name: 'System',
        redirect: '/system/settings',
        children: [
          {
            path: 'settings',
            name: 'SystemSettings',
            component: () => import('@/views/system/SystemSettings.vue'),
            meta: {
              title: '系统设置',
              icon: 'mdi-cog-outline',
            },
          },
          {
            path: 'logs',
            name: 'SystemLogs',
            component: () => import('@/views/system/SystemLogs.vue'),
            meta: {
              title: '操作日志',
              icon: 'mdi-file-document-outline',
            },
          },
          {
            path: 'monitor',
            name: 'SystemMonitor',
            component: () => import('@/views/system/SystemMonitor.vue'),
            meta: {
              title: '系统监控',
              icon: 'mdi-monitor',
            },
          },
        ],
      },
      {
        path: 'analytics',
        name: 'Analytics',
        component: () => import('@/views/Analytics.vue'),
        meta: {
          title: '数据统计',
          icon: 'mdi-chart-line',
        },
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/Profile.vue'),
        meta: {
          title: '个人中心',
          icon: 'mdi-account-circle',
        },
      },
    ],
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: {
      title: '登录',
      layout: 'auth',
    },
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('@/views/error/NotFound.vue'),
    meta: {
      title: '页面未找到',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  const title = to.meta?.title as string
  if (title) {
    document.title = `${title} - ${import.meta.env.VITE_APP_TITLE || 'Vuetify Admin'}`
  }

  // 这里可以添加权限验证逻辑
  // 暂时跳过验证，直接进入
  next()
})

export default router
