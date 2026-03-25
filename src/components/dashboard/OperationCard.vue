<template>
  <div 
    @click="$emit('click')"
    class="p-8 rounded-[40px] border cursor-pointer group transition-all duration-300 hover:scale-[1.02] relative overflow-hidden shadow-sm"
    style="background: var(--color-card-bg); border-color: var(--color-border);"
  >
    <div 
      class="absolute -right-10 -top-10 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-[0.05] transition-opacity duration-700" 
      :style="{ backgroundColor: color }"
    ></div>
    
    <div class="flex flex-col gap-4">
      <div 
        class="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-black/5" 
        :style="{ backgroundColor: color }"
      >
        <component :is="icon" :size="24" />
      </div>
      <div>
        <h3 class="text-xl font-black" style="color: var(--color-text-primary);">{{ title }}</h3>
        <p class="text-sm font-bold opacity-60 mt-1" style="color: var(--color-text-muted);">{{ desc }}</p>
      </div>
      <div 
        class="flex items-center gap-2 font-black text-[11px] uppercase tracking-widest transition-colors mt-2" 
        :style="{ color: color }"
      >
        Manage Section <ArrowRight :size="14" class="transition-transform group-hover:translate-x-1.5" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowRight } from 'lucide-vue-next'

defineProps({
  title: {
    type: String,
    required: true
  },
  desc: {
    type: String,
    required: true
  },
  icon: {
    type: Object,
    required: true
  },
  color: {
    type: String,
    default: 'var(--color-primary)'
  }
})

defineEmits(['click'])
</script>
