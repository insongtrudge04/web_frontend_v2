<template>
  <RouterView />
</template>

<script setup>
import { watch, onMounted } from 'vue'
import { useRoute, RouterView } from 'vue-router'
import { loadTheme, applyTheme } from '@/config/theme.js'

const route = useRoute()

// Re-apply theme on every route change to support multi-tenant color isolation
watch(() => route.path, () => {
  const currentTheme = loadTheme()
  applyTheme(currentTheme)
})

onMounted(() => {
  const currentTheme = loadTheme()
  applyTheme(currentTheme)
})
</script>
