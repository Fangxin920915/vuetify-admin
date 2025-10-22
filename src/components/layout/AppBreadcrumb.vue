<template>
  <v-breadcrumbs
    v-if="breadcrumbItems.length > 1"
    :items="breadcrumbItems"
    density="compact"
    class="pa-0 d-md-none"
  >
    <template #item="{ item }">
      <v-breadcrumbs-item :to="item.href" :disabled="item.disabled" class="text-body-2">
        {{ item.title }}
      </v-breadcrumbs-item>
    </template>
    <template #divider>
      <v-icon icon="mdi-chevron-right" size="small" />
    </template>
  </v-breadcrumbs>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 面包屑导航项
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
</script>

<style scoped>
:deep(.v-breadcrumbs-item--disabled) {
  color: rgb(var(--v-theme-on-surface));
}
</style>
