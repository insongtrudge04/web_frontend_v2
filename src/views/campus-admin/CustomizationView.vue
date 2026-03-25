<template>
  <div class="px-6 md:px-12 py-10 min-h-screen" style="background: var(--color-bg);">
    <!-- Header -->
    <div class="mb-14 flex items-center justify-between">
      <div>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Branding</span>
          <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">• Identity Control</span>
        </div>
        <h1 class="text-[42px] font-black tracking-tight leading-none" style="color: var(--color-text-primary);">Branding & Look</h1>
      </div>
      <button @click="router.back()" class="w-12 h-12 rounded-full border border-white/5 bg-white/5 flex items-center justify-center text-zinc-500 hover:text-white transition-all">
        <ArrowLeft :size="20" />
      </button>
    </div>

    <div class="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
      <!-- Color Picker Card -->
      <div class="p-10 rounded-[56px] border shadow-2xl space-y-10" style="background: var(--color-card-bg); border-color: var(--color-border);">
        <div>
          <h2 class="text-2xl font-black mb-2" style="color: var(--color-text-primary);">Primary Identity</h2>
          <p class="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">Define your institution's signature color.</p>
        </div>

        <div class="space-y-8">
          <div class="space-y-4">
             <label class="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">Signature Color</label>
             <div class="flex items-center gap-4">
                <input 
                  type="color" 
                  v-model="branding.primaryColor" 
                  class="w-20 h-20 rounded-2xl cursor-pointer border-none bg-transparent"
                />
                <div class="flex-1">
                  <input 
                    type="text" 
                    v-model="branding.primaryColor" 
                    class="w-full h-14 px-6 rounded-xl bg-white/5 border border-white/5 outline-none font-black text-lg uppercase" 
                    style="color: var(--color-text-primary);"
                  />
                </div>
             </div>
          </div>

          <!-- Quick Presets -->
          <div class="space-y-4">
            <label class="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">System Presets</label>
            <div class="flex flex-wrap gap-3">
              <button 
                v-for="color in presets" 
                :key="color"
                @click="branding.primaryColor = color"
                class="w-10 h-10 rounded-full border-2 border-transparent transition-all hover:scale-110 active:scale-90"
                :style="{ backgroundColor: color, borderColor: branding.primaryColor === color ? 'white' : 'transparent' }"
              ></button>
            </div>
          </div>

          <button 
            @click="saveBranding" 
            class="w-full py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] text-white hover:scale-105 active:scale-95 transition-all shadow-xl"
            :style="{ backgroundColor: branding.primaryColor, boxShadow: `0 20px 25px -5px ${branding.primaryColor}33` }"
          >
            Apply Visual Updates
          </button>
        </div>
      </div>

      <!-- Live Preview -->
      <div class="space-y-6">
        <h3 class="text-xs font-black uppercase tracking-widest text-zinc-500 ml-4">Live Interface Preview</h3>
        
        <!-- UI Mockup -->
        <div class="rounded-[40px] border overflow-hidden shadow-2xl" style="background: var(--color-bg); border-color: var(--color-border);">
           <div class="h-12 border-b flex items-center px-6 gap-2" style="border-color: var(--color-border);">
              <div class="w-3 h-3 rounded-full bg-red-500/20"></div>
              <div class="w-3 h-3 rounded-full bg-amber-500/20"></div>
              <div class="w-3 h-3 rounded-full bg-emerald-500/20"></div>
           </div>
           
           <div class="p-8 space-y-6">
              <div class="flex items-center gap-4">
                 <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black" :style="{ backgroundColor: branding.primaryColor }">RT</div>
                 <div class="h-4 w-32 rounded-full bg-zinc-500/10"></div>
              </div>
              
              <div class="h-32 w-full rounded-3xl p-6 flex flex-col justify-end" :style="{ backgroundColor: branding.primaryColor + '15', border: '1px solid ' + branding.primaryColor + '30' }">
                 <div class="h-3 w-40 rounded-full mb-3" :style="{ backgroundColor: branding.primaryColor }"></div>
                 <div class="h-2 w-24 rounded-full" :style="{ backgroundColor: branding.primaryColor + '50' }"></div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                 <div v-for="i in 2" :key="i" class="h-20 rounded-2xl border bg-white/5" style="border-color: var(--color-border);"></div>
              </div>

              <div class="h-12 w-full rounded-full flex items-center justify-center font-black text-[10px] uppercase tracking-widest text-white shadow-lg" :style="{ backgroundColor: branding.primaryColor }">
                 Primary Action
              </div>
           </div>
        </div>

        <div class="p-6 rounded-3xl bg-amber-500/5 border border-amber-500/10 flex gap-4">
          <div class="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
            <Info :size="20" />
          </div>
          <p class="text-xs font-bold text-amber-500/80 leading-relaxed">
            Changing these settings will update the dashboard color scheme for all students and officials in your campus.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Info } from 'lucide-vue-next'
import { loadTheme, applyTheme, darkenColor } from '@/config/theme.js'

const router = useRouter()
const schoolId = localStorage.getItem('aura_impersonate_school_id') || 
                 JSON.parse(localStorage.getItem('aura_user') || '{}')?.student_profile?.school_id

const branding = reactive({
  primaryColor: '#6366F1',
  primaryDark: '#4F46E5',
})

const presets = [
  '#6366F1', // Indigo
  '#00205B', // RTU Blue
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#EF4444', // Red
  '#8B5CF6', // Violet
  '#EC4899', // Pink
  '#06B6D4', // Cyan
  '#1E293B'  // Slate
]

onMounted(() => {
  const current = loadTheme()
  branding.primaryColor = current.primaryColor
  branding.primaryDark = current.primaryDark
})

function saveBranding() {
  // Simple darkening logic for primaryDark
  const darkened = darkenColor(branding.primaryColor, 10)
  
  const settings = {
    primaryColor: branding.primaryColor,
    primaryDark: darkened
  }

  const targetKey = schoolId && schoolId !== 'null' && schoolId !== 'undefined' ? schoolId : 'system'
  localStorage.setItem(`aura_campus_branding_${targetKey}`, JSON.stringify(settings))
  
  // Apply immediately
  const fullTheme = loadTheme()
  applyTheme(fullTheme)
  
  alert('Branding updated successfully! The new colors are now active.')
}
</script>
