<template>
  <v-footer
    color="surface"
    class="footer backdrop-blur-md bg-white/95 border-t border-gray-100 shadow-sm"
    height="56"
    app
  >
    <div class="w-full flex items-center justify-center">
      <div class="flex items-center space-x-4 text-sm text-gray-600">
        <div class="flex items-center space-x-1">
          <v-icon icon="mdi-copyright" size="small" />
          <span>2025 {{ appTitle }}</span>
        </div>
        <v-divider vertical class="!h-4" />
        <div class="flex items-center space-x-1">
          <v-icon icon="mdi-tag" size="small" />
          <span>v{{ appVersion }}</span>
        </div>
        <v-divider vertical class="!h-4" />
        <a
          href="https://github.com/vuetifyjs/vuetify"
          target="_blank"
          class="flex items-center space-x-1 text-primary hover:text-primary-darken-1 transition-colors duration-200 no-underline"
        >
          <v-icon icon="mdi-heart" size="small" />
          <span>Powered by Vuetify</span>
        </a>
      </div>
    </div>
  </v-footer>
</template>

<script setup lang="ts">
// 应用信息
const appTitle = import.meta.env.VITE_APP_TITLE || 'Vuetify Admin'
const appVersion = import.meta.env.VITE_APP_VERSION || '1.0.0'
</script>

<style scoped>
.footer {
  position: sticky;
  bottom: 0;
  z-index: 10;
}
</style>
