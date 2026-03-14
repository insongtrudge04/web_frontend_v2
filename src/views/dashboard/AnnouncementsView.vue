<template>
  <div class="flex flex-col gap-6 px-4 md:px-10 pb-10">
    <!-- Header -->
    <div class="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-[32px] font-black" style="color: var(--color-text-primary);">Announcements</h1>
        <p class="font-bold uppercase tracking-wider text-[12px] -mt-1" style="color: var(--color-text-muted);">Stay updated with the latest from {{ universityName }}</p>
      </div>
      
      <div class="flex items-center gap-3">
        <div class="flex -space-x-2">
          <div v-for="i in 3" :key="i" class="w-8 h-8 rounded-full border-2 border-[var(--color-bg)] bg-zinc-800 flex items-center justify-center text-[10px] font-black text-white/40">
            {{ String.fromCharCode(64 + i) }}
          </div>
        </div>
        <p class="text-[11px] font-bold opacity-40">Shared with all students</p>
      </div>
    </div>

    <!-- Search & Filter -->
    <div class="flex flex-col md:flex-row gap-4">
      <div class="relative flex-1">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search announcements..."
          class="w-full rounded-full px-6 py-4 text-[15px] font-medium pr-14 outline-none shadow-sm transition-all focus:ring-4 focus:ring-orange-500/10"
          style="background: var(--color-surface); color: var(--color-text-always-dark);"
        />
        <Search :size="20" class="absolute right-6 top-1/2 -translate-y-1/2 text-orange-500" />
      </div>
    </div>

    <!-- Announcements List -->
    <div class="grid grid-cols-1 gap-4">
      <div v-if="filteredAnnouncements.length === 0" class="py-20 flex flex-col items-center justify-center opacity-40">
        <Megaphone :size="64" />
        <p class="mt-4 font-bold text-lg">No announcements found</p>
      </div>
      
      <div 
        v-for="ann in filteredAnnouncements" 
        :key="ann.id" 
        class="p-8 rounded-[40px] border shadow-sm transition-all hover:shadow-xl hover:scale-[1.01] group"
        style="background: var(--color-surface); border-color: var(--color-border);"
      >
        <div class="flex justify-between items-start mb-4">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-orange-400/10 flex items-center justify-center text-orange-400">
              <Megaphone :size="24" />
            </div>
            <div>
              <h2 class="text-2xl font-black group-hover:text-orange-500 transition-colors" style="color: var(--color-text-primary);">{{ ann.title }}</h2>
              <p class="text-[11px] font-black uppercase tracking-widest opacity-40 mt-1">Posted by {{ ann.author || 'SSG Office' }} • {{ formatDate(ann.date) }}</p>
            </div>
          </div>
          <button class="p-2 rounded-full hover:bg-black/5 transition-colors">
            <Share2 :size="18" style="color: var(--color-text-muted);" />
          </button>
        </div>
        
        <p class="text-[15px] font-medium leading-relaxed opacity-70 mb-6" style="color: var(--color-text-primary);">
          {{ ann.content }}
        </p>
        
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-orange-400/10 text-orange-500 border border-orange-400/20">Official Memo</span>
          <span v-if="ann.is_new" class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-red-500 text-white">New</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Search, Megaphone, Share2, Info } from 'lucide-vue-next'
import { useSSG } from '@/composables/useSSG.js'

const { announcements, getAnnouncements } = useSSG()
const searchQuery = ref('')
const universityName = ref('Academic Institution')

const filteredAnnouncements = computed(() => {
  const user = JSON.parse(localStorage.getItem('aura_user') || '{}')
  const schoolId = user?.student_profile?.school_id
  
  let list = announcements.value
  if (schoolId) {
    list = list.filter(a => a.school_id === schoolId)
  }
  
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(a => a.title.toLowerCase().includes(q) || a.content.toLowerCase().includes(q))
  }
  
  return list.sort((a, b) => new Date(b.date) - new Date(a.date))
})

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-PH', { 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  })
}

onMounted(async () => {
  await getAnnouncements()
  const user = JSON.parse(localStorage.getItem('aura_user') || '{}')
  const schoolId = user?.student_profile?.school_id
  if (schoolId) {
    const campuses = JSON.parse(localStorage.getItem('aura_campuses') || '[]')
    const campus = campuses.find(c => c.id === schoolId)
    if (campus) universityName.value = campus.name
  }
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
