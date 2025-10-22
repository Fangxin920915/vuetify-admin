<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="text-center">
      <div class="mb-8">
        <v-icon icon="mdi-alert-circle-outline" size="120" color="grey" />
      </div>

      <h1 class="text-6xl font-bold text-gray-900 mb-4">404</h1>
      <h2 class="text-2xl font-semibold text-gray-700 mb-4">页面未找到</h2>
      <p class="text-gray-600 mb-8">抱歉，您访问的页面不存在或已被移除。</p>

      <div class="space-x-4">
        <v-btn color="primary" variant="elevated" @click="$router.push('/')"> 返回首页 </v-btn>
        <v-btn color="grey" variant="outlined" @click="$router.back()"> 返回上页 </v-btn>
      </div>
    </div>
  </div>
</template>
