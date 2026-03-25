<template>
  <div 
    class="rounded-[40px] p-8 relative overflow-hidden group shadow-xl shadow-black/10 min-h-[300px] flex flex-col justify-between transition-all duration-700"
    :style="{ 
      background: 'linear-gradient(135deg, color-mix(in srgb, var(--color-primary), black 20%), color-mix(in srgb, var(--color-primary), black 40%))'
    }"
  >
    <!-- Background Image -->
    <div class="absolute right-0 top-0 h-full w-1/3 opacity-20 pointer-events-none group-hover:scale-110 transition-transform duration-700">
      <img 
        :src="logo || '/logos/aura_logo_white.png'" 
        class="w-full h-full object-contain rotate-12 translate-x-1/4" 
        alt="" 
      />
    </div>
    
    <div class="relative z-10">
      <span class="bg-white/10 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">Institutional Management</span>
      <h2 class="text-4xl font-black text-white mt-6 leading-tight max-w-sm">
        {{ name }}<br/>Registry
      </h2>
    </div>
    
    <div class="relative z-10 flex flex-wrap items-center gap-4">
      <button 
        @click="$emit('action-click')" 
        class="bg-white text-black px-8 py-3.5 rounded-full text-[14px] font-black flex items-center gap-2 hover:bg-zinc-200 active:scale-95 transition-all"
      >
        Campus Registry <ArrowRight :size="18" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ArrowRight } from 'lucide-vue-next'

defineProps({
  name: {
    type: String,
    required: true
  },
  logo: {
    type: String,
    default: ''
  }
})

defineEmits(['action-click'])
</script>
