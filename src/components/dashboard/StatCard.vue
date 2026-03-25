<template>
  <div 
    class="p-6 rounded-[32px] shadow-sm border group flex flex-col gap-4 transition-all hover:scale-[1.02]" 
    style="background: var(--color-card-bg); border-color: var(--color-border);"
  >
    <div 
      class="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6" 
      :style="{ backgroundColor: 'color-mix(in srgb, ' + (color === 'var(--color-primary)' ? 'var(--color-primary)' : color) + ', transparent 90%)' }"
    >
      <component 
        :is="icon" 
        :size="24" 
        :style="{ color: color === 'var(--color-primary)' ? 'var(--color-primary)' : color }" 
      />
    </div>
    <div>
      <p class="text-[13px] font-bold uppercase tracking-widest leading-none mb-1.5" style="color: var(--color-text-muted);">
        {{ label }}
      </p>
      <div class="flex items-center gap-2">
        <h3 class="text-3xl font-black tracking-tight leading-none" style="color: var(--color-text-primary);">
          {{ value }}
        </h3>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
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
</script>
