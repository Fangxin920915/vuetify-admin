<template>
  <div class="space-y-6">
    <!-- 页面标题 -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900 mb-2">数据统计</h1>
      <p class="text-gray-600">查看系统的各项数据统计和分析报告。</p>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <v-card v-for="(stat, index) in stats" :key="index" class="!shadow-material">
        <v-card-text class="text-center py-6">
          <v-avatar size="48" :color="stat.color" class="mb-4">
            <v-icon :icon="stat.icon" size="large" />
          </v-avatar>
          <h3 class="text-2xl font-bold mb-1">{{ stat.value }}</h3>
          <p class="text-gray-600">{{ stat.title }}</p>
        </v-card-text>
      </v-card>
    </div>

    <!-- 图表区域 -->
    <v-row>
      <v-col cols="12" md="8">
        <v-card
          class="!rounded-2xl !shadow-lg hover:!shadow-xl border border-slate-100 transition-all duration-300"
        >
          <v-card-title class="px-6 py-4 border-b border-slate-50">
            <div class="flex items-center space-x-3">
              <div
                class="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center"
              >
                <v-icon icon="mdi-chart-line" color="white" size="small" />
              </div>
              <span class="text-xl font-semibold text-gray-800">访问趋势</span>
            </div>
          </v-card-title>
          <v-card-text class="p-6">
            <div
              class="h-80 flex items-center justify-center bg-gradient-to-br from-blue-50/30 to-indigo-50/30 rounded-2xl border border-blue-100/50 relative overflow-hidden"
            >
              <!-- 装饰网格 -->
              <div
                class="absolute inset-0 opacity-20"
                style="
                  background-image: radial-gradient(
                    circle at 30px 30px,
                    #dbeafe 1px,
                    transparent 0
                  );
                  background-size: 60px 60px;
                "
              ></div>
              <div class="text-center space-y-4 relative z-10">
                <div
                  class="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center shadow-lg"
                >
                  <v-icon icon="mdi-chart-areaspline" size="x-large" color="white" />
                </div>
                <div>
                  <p class="text-gray-700 font-medium">访问趋势图表</p>
                  <p class="text-sm text-gray-500">数据可视化组件</p>
                </div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card
          class="!rounded-2xl !shadow-lg hover:!shadow-xl border border-slate-100 transition-all duration-300"
        >
          <v-card-title class="px-6 py-4 border-b border-slate-50">
            <div class="flex items-center space-x-3">
              <div
                class="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 flex items-center justify-center"
              >
                <v-icon icon="mdi-chart-donut" color="white" size="small" />
              </div>
              <span class="text-xl font-semibold text-gray-800">用户分布</span>
            </div>
          </v-card-title>
          <v-card-text class="p-6">
            <div
              class="h-80 flex items-center justify-center bg-gradient-to-br from-emerald-50/30 to-teal-50/30 rounded-2xl border border-emerald-100/50 relative overflow-hidden"
            >
              <div class="text-center space-y-4 relative z-10">
                <div
                  class="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg"
                >
                  <v-icon icon="mdi-chart-donut" size="x-large" color="white" />
                </div>
                <div>
                  <p class="text-gray-700 font-medium">用户分布图表</p>
                  <p class="text-sm text-gray-500">统计分析组件</p>
                </div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 统计数据
const stats = ref([
  {
    title: '总访问量',
    value: '12,345',
    icon: 'mdi-eye',
    color: 'primary',
  },
  {
    title: '新用户',
    value: '1,234',
    icon: 'mdi-account-plus',
    color: 'success',
  },
  {
    title: '订单数',
    value: '567',
    icon: 'mdi-cart',
    color: 'warning',
  },
  {
    title: '收入',
    value: '¥89,012',
    icon: 'mdi-currency-cny',
    color: 'info',
  },
])
</script>
