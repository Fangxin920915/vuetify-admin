<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useTheme } from 'vuetify'

const theme = useTheme()

onMounted(() => {
  // 初始化主题
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme && ['light', 'dark'].includes(savedTheme)) {
    theme.global.name.value = savedTheme
  }
})
</script>

<style>
/* 全局样式已在 main.ts 中导入 */
</style>
