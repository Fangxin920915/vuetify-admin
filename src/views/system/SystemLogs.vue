<template>
  <div class="space-y-6">
    <!-- 页面标题 -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900 mb-2">操作日志</h1>
      <p class="text-gray-600">查看系统的操作记录和访问日志。</p>
    </div>

    <!-- 筛选条件 -->
    <v-card class="!shadow-material">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="3">
            <v-select label="日志类型" :items="logTypes" variant="outlined" clearable />
          </v-col>
          <v-col cols="12" md="3">
            <v-text-field label="用户名" variant="outlined" clearable />
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field label="操作内容" variant="outlined" clearable />
          </v-col>
          <v-col cols="12" md="2">
            <v-btn color="primary" variant="outlined" block> 查询 </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- 日志列表 -->
    <v-card class="!shadow-material">
      <v-data-table :headers="headers" :items="logs" :items-per-page="10" class="bg-white">
        <template #item.type="{ item }">
          <v-chip :color="getTypeColor(item.type)" size="small" variant="elevated">
            {{ getTypeText(item.type) }}
          </v-chip>
        </template>

        <template #item.createdAt="{ item }">
          <span class="text-sm">{{ formatDateTime(item.createdAt) }}</span>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const headers = [
  { title: '用户', key: 'user' },
  { title: '类型', key: 'type' },
  { title: '操作内容', key: 'action' },
  { title: 'IP地址', key: 'ip' },
  { title: '时间', key: 'createdAt' },
]

const logTypes = [
  { title: '登录', value: 'login' },
  { title: '操作', value: 'action' },
  { title: '错误', value: 'error' },
]

const logs = ref([
  {
    user: '管理员',
    type: 'login',
    action: '用户登录',
    ip: '192.168.1.100',
    createdAt: '2024-10-21 15:30:00',
  },
  {
    user: '编辑者',
    type: 'action',
    action: '创建用户',
    ip: '192.168.1.101',
    createdAt: '2024-10-21 15:25:00',
  },
])

const getTypeColor = (type: string) => {
  const colors: Record<string, string> = {
    login: 'success',
    action: 'info',
    error: 'error',
  }
  return colors[type] || 'grey'
}

const getTypeText = (type: string) => {
  const texts: Record<string, string> = {
    login: '登录',
    action: '操作',
    error: '错误',
  }
  return texts[type] || type
}

const formatDateTime = (dateTime: string) => {
  return new Date(dateTime).toLocaleString('zh-CN')
}
</script>
