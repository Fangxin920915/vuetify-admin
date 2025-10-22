<template>
  <div>
    <!-- 页面标题 -->
    <div class="flex items-center justify-between mb-8">
      <div class="space-y-2">
        <h1
          class="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          工作台
        </h1>
        <p class="text-lg text-gray-600 max-w-2xl">
          欢迎回来，<span class="text-blue-600 font-medium">{{ userInfo.name }}</span
          >！✨ 这里是您的工作台概览
        </p>
      </div>
      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        variant="elevated"
        size="large"
        class="!shadow-lg hover:!shadow-xl transition-all duration-300 !rounded-xl"
      >
        新建任务
      </v-btn>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div
        v-for="(stat, index) in statisticsCards"
        :key="index"
        class="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
        :class="stat.gradient"
      >
        <!-- 背景装饰 -->
        <div class="absolute inset-0">
          <div
            class="absolute -right-12 -top-12 w-32 h-32 rounded-full bg-white/10 group-hover:bg-white/20 transition-all duration-500"
          ></div>
          <div
            class="absolute -right-20 -bottom-8 w-40 h-40 rounded-full bg-white/5 group-hover:bg-white/10 transition-all duration-500"
          ></div>
          <div
            class="absolute right-4 top-4 w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-all duration-300"
          >
            <v-icon :icon="stat.icon" size="large" color="white" />
          </div>
        </div>

        <!-- 内容 -->
        <div class="relative z-10 p-6 text-white">
          <div class="space-y-3">
            <p class="text-sm opacity-90 font-medium">{{ stat.title }}</p>
            <h2 class="text-3xl font-bold">{{ stat.value }}</h2>
            <div class="flex items-center space-x-2">
              <div
                class="flex items-center space-x-1 px-2 py-1 rounded-full bg-white/20 backdrop-blur-sm"
                :class="stat.trend > 0 ? 'text-green-100' : 'text-red-100'"
              >
                <v-icon
                  :icon="stat.trend > 0 ? 'mdi-trending-up' : 'mdi-trending-down'"
                  size="small"
                />
                <span class="text-xs font-medium">{{ Math.abs(stat.trend) }}%</span>
              </div>
              <span class="text-xs opacity-75">相比上月</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 图表和最近活动 -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <!-- 访问量趋势图 -->
      <div class="lg:col-span-2">
        <v-card class="!rounded-2xl !shadow-xl hover:!shadow-2xl transition-all duration-300">
          <v-card-title class="px-6 py-4 border-b border-gray-100">
            <div class="flex items-center justify-between w-full">
              <div class="flex items-center space-x-3">
                <div
                  class="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center"
                >
                  <v-icon icon="mdi-chart-line" color="white" size="small" />
                </div>
                <h3 class="text-xl font-semibold text-gray-800">访问量趋势</h3>
              </div>
              <v-btn-toggle
                v-model="chartPeriod"
                variant="outlined"
                size="small"
                mandatory
                class="!rounded-lg"
              >
                <v-btn value="7d" class="!rounded-lg">7天</v-btn>
                <v-btn value="30d" class="!rounded-lg">30天</v-btn>
                <v-btn value="90d" class="!rounded-lg">90天</v-btn>
              </v-btn-toggle>
            </div>
          </v-card-title>
          <v-card-text class="p-6">
            <div
              class="h-80 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl border border-blue-200"
            >
              <div class="text-center space-y-3">
                <v-icon icon="mdi-chart-areaspline" size="48" color="blue" />
                <p class="text-gray-600 font-medium">图表组件预留位置</p>
                <p class="text-sm text-gray-500">可以集成 ECharts 或 Chart.js</p>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </div>

      <!-- 最近活动 -->
      <div>
        <v-card
          class="!rounded-2xl !shadow-xl hover:!shadow-2xl transition-all duration-300 h-full"
        >
          <v-card-title class="px-6 py-4 border-b border-gray-100">
            <div class="flex items-center space-x-3">
              <div
                class="w-10 h-10 rounded-lg bg-gradient-to-r from-green-500 to-teal-600 flex items-center justify-center"
              >
                <v-icon icon="mdi-timeline-clock" color="white" size="small" />
              </div>
              <h3 class="text-xl font-semibold text-gray-800">最近活动</h3>
            </div>
          </v-card-title>
          <v-card-text class="p-0">
            <v-list class="!bg-transparent">
              <v-list-item
                v-for="(activity, index) in recentActivities"
                :key="index"
                :prepend-avatar="activity.avatar"
                :title="activity.title"
                :subtitle="activity.description"
                class="px-6 py-4 hover:bg-gray-50 transition-colors duration-200"
              >
                <template #append>
                  <v-chip
                    size="x-small"
                    variant="outlined"
                    :color="getActivityColor(index)"
                    class="opacity-75"
                  >
                    {{ activity.time }}
                  </v-chip>
                </template>
              </v-list-item>
            </v-list>
          </v-card-text>
          <v-card-actions class="px-6 pb-6">
            <v-btn
              color="primary"
              variant="text"
              block
              class="!rounded-lg hover:bg-blue-50 transition-colors duration-200"
            >
              查看全部
            </v-btn>
          </v-card-actions>
        </v-card>
      </div>
    </div>

    <!-- 快速操作 -->
    <v-card class="!rounded-2xl !shadow-xl hover:!shadow-2xl transition-all duration-300">
      <v-card-title class="px-6 py-4 border-b border-gray-100">
        <div class="flex items-center space-x-3">
          <div
            class="w-10 h-10 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center"
          >
            <v-icon icon="mdi-lightning-bolt" color="white" size="small" />
          </div>
          <h3 class="text-xl font-semibold text-gray-800">快速操作</h3>
        </div>
      </v-card-title>
      <v-card-text class="p-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            v-for="(action, index) in quickActions"
            :key="index"
            class="group relative overflow-hidden bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 hover:border-primary/30 rounded-xl p-6 text-center cursor-pointer transform hover:scale-105 hover:shadow-lg transition-all duration-300"
            @click="action.handler"
          >
            <!-- 背景装饰 -->
            <div
              class="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300"
              :class="action.bgGradient"
            ></div>

            <!-- 内容 -->
            <div class="relative z-10 space-y-4">
              <div
                class="mx-auto w-16 h-16 rounded-full bg-gradient-to-br flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300"
                :class="action.iconGradient"
              >
                <v-icon :icon="action.icon" size="large" color="white" />
              </div>
              <div>
                <h4 class="text-lg font-semibold text-gray-800 mb-2">{{ action.title }}</h4>
                <p class="text-sm text-gray-600 leading-relaxed">{{ action.description }}</p>
              </div>
            </div>

            <!-- Hover 效果箭头 -->
            <div
              class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0"
            >
              <v-icon icon="mdi-arrow-right" size="small" color="primary" />
            </div>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 用户信息
const userInfo = ref({
  name: '管理员',
  avatar: '',
})

// 图表时间周期
const chartPeriod = ref('7d')

// 统计卡片数据
const statisticsCards = ref([
  {
    title: '总用户数',
    value: '2,435',
    trend: 12.5,
    icon: 'mdi-account-group',
    gradient: 'bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700',
  },
  {
    title: '今日访问',
    value: '1,286',
    trend: -2.4,
    icon: 'mdi-eye',
    gradient: 'bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700',
  },
  {
    title: '订单总数',
    value: '589',
    trend: 8.7,
    icon: 'mdi-cart',
    gradient: 'bg-gradient-to-br from-amber-500 via-orange-600 to-red-600',
  },
  {
    title: '收入总额',
    value: '¥28,456',
    trend: 15.3,
    icon: 'mdi-currency-cny',
    gradient: 'bg-gradient-to-br from-purple-500 via-indigo-600 to-blue-700',
  },
])

// 最近活动数据
const recentActivities = ref([
  {
    avatar: 'https://cdn.vuetifyjs.com/images/lists/1.jpg',
    title: '新用户注册',
    description: '张三刚刚注册了账号',
    time: '2分钟前',
  },
  {
    avatar: 'https://cdn.vuetifyjs.com/images/lists/2.jpg',
    title: '订单完成',
    description: '李四完成了一笔订单',
    time: '5分钟前',
  },
  {
    avatar: 'https://cdn.vuetifyjs.com/images/lists/3.jpg',
    title: '系统更新',
    description: '系统已更新至最新版本',
    time: '1小时前',
  },
  {
    avatar: 'https://cdn.vuetifyjs.com/images/lists/4.jpg',
    title: '数据备份',
    description: '自动数据备份已完成',
    time: '2小时前',
  },
])

// 快速操作
const quickActions = ref([
  {
    title: '用户管理',
    description: '管理系统用户信息与权限',
    icon: 'mdi-account-group',
    iconGradient: 'from-blue-500 to-indigo-600',
    bgGradient: 'from-blue-500 to-indigo-600',
    handler: () => router.push('/users'),
  },
  {
    title: '系统设置',
    description: '配置系统参数与功能',
    icon: 'mdi-cog',
    iconGradient: 'from-green-500 to-teal-600',
    bgGradient: 'from-green-500 to-teal-600',
    handler: () => router.push('/system/settings'),
  },
  {
    title: '数据统计',
    description: '查看详细的数据分析',
    icon: 'mdi-chart-line',
    iconGradient: 'from-amber-500 to-orange-600',
    bgGradient: 'from-amber-500 to-orange-600',
    handler: () => router.push('/analytics'),
  },
  {
    title: '操作日志',
    description: '系统操作记录与审计',
    icon: 'mdi-file-document',
    iconGradient: 'from-purple-500 to-pink-600',
    bgGradient: 'from-purple-500 to-pink-600',
    handler: () => router.push('/system/logs'),
  },
])

// 获取活动颜色
const getActivityColor = (index: number) => {
  const colors = ['primary', 'success', 'warning', 'info']
  return colors[index % colors.length]
}

// 模拟图表初始化
onMounted(() => {
  // 这里可以初始化真实的图表，比如使用 ECharts
  console.log('Dashboard mounted')
})
</script>

<style scoped>
.chart-container {
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border-radius: 8px;
}
</style>
