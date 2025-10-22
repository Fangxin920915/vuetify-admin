<template>
  <div class="space-y-6">
    <!-- 页面标题 -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900 mb-2">系统监控</h1>
      <p class="text-gray-600">实时监控系统的运行状态和性能指标。</p>
    </div>

    <!-- 系统状态卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <v-card v-for="(metric, index) in systemMetrics" :key="index" class="!shadow-material">
        <v-card-text class="text-center py-6">
          <v-progress-circular
            :model-value="metric.value"
            :color="metric.color"
            size="60"
            width="6"
            class="mb-4"
          >
            {{ metric.value }}%
          </v-progress-circular>
          <h4 class="font-semibold text-gray-900">{{ metric.title }}</h4>
          <p class="text-sm text-gray-600 mt-1">{{ metric.description }}</p>
        </v-card-text>
      </v-card>
    </div>

    <!-- 实时监控图表 -->
    <v-row>
      <v-col cols="12" md="6">
        <v-card class="!shadow-material">
          <v-card-title>CPU使用率</v-card-title>
          <v-card-text>
            <div class="h-64 flex items-center justify-center bg-gray-50 rounded">
              <p class="text-gray-500">CPU监控图表</p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card class="!shadow-material">
          <v-card-title>内存使用率</v-card-title>
          <v-card-text>
            <div class="h-64 flex items-center justify-center bg-gray-50 rounded">
              <p class="text-gray-500">内存监控图表</p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- 在线用户 -->
    <v-card class="!shadow-material">
      <v-card-title>在线用户</v-card-title>
      <v-card-text>
        <v-data-table
          :headers="onlineHeaders"
          :items="onlineUsers"
          :items-per-page="5"
          class="bg-white"
        >
          <template #item.status="{ item }">
            <v-chip color="success" size="small" variant="elevated">
              {{ item.status }}
            </v-chip>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const systemMetrics = ref([
  {
    title: 'CPU使用率',
    value: 45,
    color: 'success',
    description: '系统运行良好',
  },
  {
    title: '内存使用率',
    value: 68,
    color: 'warning',
    description: '内存使用偏高',
  },
  {
    title: '磁盘使用率',
    value: 32,
    color: 'success',
    description: '存储空间充足',
  },
  {
    title: '网络带宽',
    value: 25,
    color: 'info',
    description: '网络状况良好',
  },
])

const onlineHeaders = [
  { title: '用户名', key: 'username' },
  { title: 'IP地址', key: 'ip' },
  { title: '状态', key: 'status' },
  { title: '登录时间', key: 'loginTime' },
]

const onlineUsers = ref([
  {
    username: '管理员',
    ip: '192.168.1.100',
    status: '在线',
    loginTime: '2024-10-21 14:30:00',
  },
  {
    username: '编辑者',
    ip: '192.168.1.101',
    status: '在线',
    loginTime: '2024-10-21 15:15:00',
  },
])
</script>
