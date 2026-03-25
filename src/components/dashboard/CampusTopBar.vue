<template>
  <div class="flex items-center justify-between py-6">
    <div 
      class="flex items-center gap-4 rounded-full px-5 py-2.5 shadow-sm border group cursor-pointer relative overflow-hidden transition-all duration-300 hover:pr-4" 
      style="background: var(--color-card-bg); border-color: var(--color-border);"
    >
      <div 
        class="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0" 
        style="background: var(--color-primary);"
      >
        {{ adminInitial }}
      </div>
      <div class="flex flex-col mr-4 group-hover:mr-10 transition-all duration-300">
        <span class="text-[11px] font-bold uppercase tracking-wider leading-none mb-1" style="color: var(--color-text-muted);">Campus Oversight</span>
        <span class="text-[15px] font-extrabold leading-none whitespace-nowrap" style="color: var(--color-text-primary);">{{ adminName }}</span>
      </div>
      
      <button 
        @click.stop="$emit('logout')"
        class="absolute right-0 top-0 bottom-0 px-5 bg-red-500 text-white translate-x-full group-hover:translate-x-0 transition-transform duration-300 flex items-center justify-center gap-2"
      >
        <LogOut :size="18" stroke-width="2.5" />
        <span class="text-[12px] font-black uppercase tracking-tighter">Exit</span>
      </button>
    </div>

    <div class="flex items-center gap-3">
      <button class="w-11 h-11 rounded-full shadow-sm border flex items-center justify-center transition-colors relative" style="background: var(--color-card-bg); border-color: var(--color-border);">
        <Bell :size="20" style="color: var(--color-text-secondary);" />
        <span v-if="unreadCount > 0" class="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
      </button>
      <button 
        @click="toggleDarkMode"
        class="w-11 h-11 rounded-full shadow-sm border flex items-center justify-center transition-colors"
        style="background: var(--color-card-bg); border-color: var(--color-border);"
      >
        <Moon :size="20" :style="{ color: isDarkMode ? 'var(--color-primary)' : 'var(--color-text-secondary)' }" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { Bell, Moon, LogOut } from 'lucide-vue-next'
import { isDarkMode, toggleDarkMode } from '@/config/theme.js'

defineProps({
  adminName: {
    type: String,
    required: true
  },
  adminInitial: {
    type: String,
    required: true
  },
  unreadCount: {
    type: Number,
    default: 0
  }
})

defineEmits(['logout'])
</script>
