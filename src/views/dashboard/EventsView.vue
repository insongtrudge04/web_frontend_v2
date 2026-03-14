<template>
  <div class="flex flex-col gap-6 px-4 md:px-10 pb-10">
    <!-- Header -->
    <div class="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-[32px] font-black" style="color: var(--color-text-primary);">Campus Events</h1>
        <p class="font-bold uppercase tracking-wider text-[12px] -mt-1" style="color: var(--color-text-muted);">Explore upcoming activities and student life events</p>
      </div>
      
      <div class="flex bg-zinc-900 border border-white/5 rounded-full p-1 shadow-inner">
        <button 
          v-for="mode in ['upcoming', 'calendar']" 
          :key="mode"
          @click="viewMode = mode"
          class="px-6 py-2 rounded-full text-[11px] font-black uppercase tracking-widest transition-all"
          :class="viewMode === mode ? 'bg-[var(--color-primary)] text-white shadow-lg' : 'text-white/40 hover:text-white'"
        >
          {{ mode }}
        </button>
      </div>
    </div>

    <!-- Search & Filter Area -->
    <div class="flex flex-col md:flex-row gap-4">
      <div class="relative flex-1">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search for events, workshops, or festivals..."
          class="w-full rounded-full px-6 py-4 text-[15px] font-medium pr-14 outline-none shadow-sm transition-all focus:ring-4 focus:ring-indigo-500/10"
          style="background: var(--color-surface); color: var(--color-text-always-dark);"
        />
        <Search :size="20" class="absolute right-6 top-1/2 -translate-y-1/2 text-indigo-500" />
      </div>
      <button class="px-8 py-4 rounded-full bg-zinc-900 border border-white/5 text-[14px] font-bold flex items-center gap-2 hover:bg-zinc-800 transition-all">
        <Filter :size="18" /> Filter
      </button>
    </div>

    <!-- View Modes -->
    <div v-if="viewMode === 'upcoming'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-if="filteredEvents.length === 0" class="col-span-full py-20 flex flex-col items-center justify-center opacity-40">
        <CalendarIcon :size="64" />
        <p class="mt-4 font-bold text-lg">No upcoming events scheduled</p>
      </div>
      
      <div 
        v-for="event in filteredEvents" 
        :key="event.id" 
        class="rounded-[40px] border shadow-sm group hover:shadow-2xl hover:scale-[1.02] transition-all overflow-hidden flex flex-col"
        style="background: var(--color-surface); border-color: var(--color-border);"
      >
        <!-- Card Image Decor -->
        <div class="h-40 bg-zinc-900 relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
          <div class="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 flex flex-col items-center min-w-[50px]">
            <span class="text-[10px] font-black uppercase text-white/60 leading-none mb-1">{{ formatMonth(event.start_datetime) }}</span>
            <span class="text-xl font-black text-white leading-none">{{ formatDay(event.start_datetime) }}</span>
          </div>
          <div class="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg">
            {{ event.status }}
          </div>
          
          <div class="absolute inset-0 flex items-center justify-center opacity-10 group-hover:scale-110 transition-transform duration-700">
             <CalendarIcon :size="120" stroke-width="1" />
          </div>
        </div>

        <div class="p-8 flex flex-col flex-1">
          <h3 class="text-xl font-black mb-2 group-hover:text-[var(--color-primary)] transition-colors" style="color: var(--color-text-primary);">{{ event.name }}</h3>
          <p class="text-sm font-bold opacity-60 line-clamp-2 mb-6" style="color: var(--color-text-muted);">{{ event.description || 'No description provided.' }}</p>
          
          <div class="mt-auto space-y-3 pt-6 border-t border-white/5">
            <div class="flex items-center gap-3 text-[13px] font-bold" style="color: var(--color-text-primary);">
              <Clock :size="16" class="text-indigo-400" />
              {{ formatTime(event.start_datetime) }}
            </div>
            <div class="flex items-center gap-3 text-[13px] font-bold" style="color: var(--color-text-primary);">
              <MapPin :size="16" class="text-pink-400" />
              {{ event.location }}
            </div>
            <div class="flex items-center gap-3 text-[13px] font-bold" style="color: var(--color-text-primary);">
              <User :size="16" class="text-emerald-400" />
              Organized by {{ event.created_by }}
            </div>
          </div>
          
          <button class="mt-8 w-full py-4 rounded-full bg-zinc-900 border border-white/5 text-[13px] font-black uppercase tracking-widest hover:bg-[var(--color-primary)] hover:text-white transition-all shadow-sm">
            Interested
          </button>
        </div>
      </div>
    </div>

    <!-- Simple Calendar View (Mock) -->
    <div v-else class="p-10 rounded-[40px] border text-center opacity-40 py-40" style="background: var(--color-surface); border-color: var(--color-border);">
       <CalendarIcon :size="80" class="mx-auto mb-6" />
       <h2 class="text-2xl font-black">Interactive Calendar View</h2>
       <p class="font-bold">Integration in progress. View the upcoming list for now.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Search, Filter, Calendar as CalendarIcon, MapPin, Clock, User, Info } from 'lucide-vue-next'
import { useSSG } from '@/composables/useSSG.js'

const { pendingEvents, getPendingEvents } = useSSG()
const viewMode = ref('upcoming')
const searchQuery = ref('')

const filteredEvents = computed(() => {
  const user = JSON.parse(localStorage.getItem('aura_user') || '{}')
  const schoolId = user?.student_profile?.school_id
  
  let list = pendingEvents.value.filter(e => e.status === 'upcoming')
  if (schoolId) {
    list = list.filter(e => e.school_id === schoolId)
  }
  
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(e => e.name.toLowerCase().includes(q) || e.location.toLowerCase().includes(q))
  }
  
  return list.sort((a, b) => new Date(a.start_datetime) - new Date(b.start_datetime))
})

function formatMonth(dt) {
  if (!dt) return ''
  return new Date(dt).toLocaleString('en', { month: 'short' })
}

function formatDay(dt) {
  if (!dt) return ''
  return new Date(dt).getDate()
}

function formatTime(dt) {
  if (!dt) return ''
  return new Date(dt).toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' })
}

onMounted(async () => {
  await getPendingEvents()
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
