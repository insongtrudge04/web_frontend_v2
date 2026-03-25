<template>
  <div class="min-h-screen pb-20 px-6 md:px-12 pt-10" style="background: var(--color-bg);">
    <!-- Header Area -->
    <div class="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-indigo-500/10 text-indigo-400 border border-indigo-500/10">Global Communication</span>
          <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">• Hub Online</span>
        </div>
        <h1 class="text-[32px] font-black tracking-tight" style="color: var(--color-text-primary);">Network Notifications</h1>
        <p class="font-medium -mt-1" style="color: var(--color-text-muted);">Broadcast system updates and coordinate campus-wide protocols.</p>
      </div>

      <div class="flex items-center gap-4">
        <button 
          @click="showDispatchModal = true"
          class="h-14 bg-black text-white px-10 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20"
        >
          <Send :size="18" /> Compose Broadcast
        </button>
      </div>
    </div>

    <div class="space-y-4">
      <!-- Minimalist Top Bar -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl border" style="background: var(--color-card-bg); border-color: var(--color-border);">
        <div class="flex items-center gap-8">
          <div class="flex items-center gap-3">
             <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
             <span class="text-[11px] font-black uppercase tracking-widest" style="color: var(--color-text-primary);">Systems Live</span>
          </div>
          <div class="h-4 w-[1px] bg-zinc-800"></div>
          <div class="flex items-center gap-4">
             <div>
               <p class="text-[10px] font-bold text-zinc-500 uppercase tracking-tighter">Active Nodes</p>
               <p class="text-sm font-black" style="color: var(--color-text-primary);">42 Institutional Clusters</p>
             </div>
             <div>
               <p class="text-[10px] font-bold text-zinc-500 uppercase tracking-tighter">Queue</p>
               <p class="text-sm font-black text-emerald-500">Synchronized</p>
             </div>
          </div>
        </div>
        
        <div class="flex items-center gap-3">
           <div class="relative">
             <Search :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
             <input type="text" placeholder="Filter transmissions..." class="h-10 w-48 pl-9 pr-4 rounded-lg bg-black/5 border border-transparent focus:border-indigo-500/30 outline-none text-xs font-bold" style="color: var(--color-text-primary);" />
           </div>
           <button class="h-10 px-4 rounded-lg border border-zinc-800 text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all" style="color: var(--color-text-muted);">Export History</button>
        </div>
      </div>

      <!-- High-Density Transmission Log -->
      <div class="rounded-2xl border overflow-hidden" style="background: var(--color-card-bg); border-color: var(--color-border);">
        <!-- Table Header -->
        <div class="grid grid-cols-12 gap-4 px-6 py-3 border-b border-white/[0.03] bg-black/5">
           <div class="col-span-1 text-[10px] font-black uppercase tracking-widest text-zinc-500">Type</div>
           <div class="col-span-5 text-[10px] font-black uppercase tracking-widest text-zinc-500">Subject / Intelligence Payload</div>
           <div class="col-span-2 text-[10px] font-black uppercase tracking-widest text-zinc-500">Target Segment</div>
           <div class="col-span-2 text-[10px] font-black uppercase tracking-widest text-zinc-500">Timestamp</div>
           <div class="col-span-2 text-right text-[10px] font-black uppercase tracking-widest text-zinc-500">Status</div>
        </div>

        <!-- List Content -->
        <div class="divide-y divide-white/[0.03]">
          <div 
            v-for="log in dispatchLogs" 
            :key="log.id" 
            class="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-indigo-500/[0.02] transition-colors cursor-default"
          >
            <div class="col-span-1 flex justify-start">
               <component :is="log.type.includes('Email') ? Mail : Bell" :size="16" :class="log.type.includes('Email') ? 'text-red-500/80' : 'text-indigo-400/80'" />
            </div>
            
            <div class="col-span-5 space-y-0.5">
               <p class="text-[13px] font-black" style="color: var(--color-text-primary);">{{ log.subject }}</p>
               <p class="text-[11px] font-medium text-zinc-500 truncate pr-10">{{ log.preview }}</p>
            </div>

            <div class="col-span-2">
               <span class="px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest border border-white/5" :style="{ backgroundColor: getTargetColor(log.target) + '10', color: getTargetColor(log.target) }">
                 {{ log.target }}
               </span>
            </div>

            <div class="col-span-2">
               <p class="text-[11px] font-bold text-zinc-400 font-mono">{{ log.time }}</p>
            </div>

            <div class="col-span-2 flex items-center justify-end gap-2">
               <div class="w-1.5 h-1.5 rounded-full bg-emerald-500/50"></div>
               <span class="text-[10px] font-black uppercase tracking-widest text-zinc-400">{{ log.status }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Dispatch Modal -->
    <Transition name="fade">
      <div v-if="showDispatchModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/90 backdrop-blur-xl" @click="showDispatchModal = false"></div>
        <div class="relative w-full max-w-2xl p-12 rounded-[56px] border shadow-2xl space-y-8" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div v-if="!isSending">
            <h2 class="text-2xl font-black mb-1" style="color: var(--color-text-primary);">Compose Broadcast</h2>
            <p class="text-sm font-bold text-zinc-500">Coordinate a high-priority network-wide transmission.</p>
          </div>
          
          <div v-if="!isSending" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Transmission Target</label>
                <select v-model="broadcastData.target" class="w-full h-14 px-6 rounded-2xl bg-white/5 border border-white/5 outline-none font-bold text-sm cursor-pointer appearance-none" style="color: var(--color-text-primary);">
                  <option value="All Members">All Members (Global)</option>
                  <option value="Campus Administrators">Campus Administrators</option>
                  <option value="SSG Officials">SSG Officials</option>
                  <option value="Registered Students">Registered Students</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Subject Line</label>
                <input v-model="broadcastData.subject" type="text" placeholder="e.g. Protocol Refresh" class="w-full h-14 px-6 rounded-2xl bg-white/5 border border-white/5 outline-none font-bold text-sm" style="color: var(--color-text-primary);" />
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Message Content</label>
              <textarea v-model="broadcastData.body" rows="4" placeholder="Enter transmission data..." class="w-full p-6 rounded-[28px] bg-white/5 border border-white/5 outline-none font-bold text-sm resize-none" style="color: var(--color-text-primary);"></textarea>
            </div>

            <div class="p-6 rounded-[28px] bg-white/5 border border-white/10 flex items-center justify-between group">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
                  <Mail :size="18" />
                </div>
                <div>
                  <p class="text-xs font-black text-white">Institutional Email Wrap</p>
                  <p class="text-[10px] font-bold text-zinc-500">Mirror broadcast to verified school Gmails.</p>
                </div>
              </div>
              <button 
                @click="broadcastData.sendEmail = !broadcastData.sendEmail"
                class="w-10 h-5 rounded-full relative transition-all duration-300"
                :class="broadcastData.sendEmail ? 'bg-red-500' : 'bg-white/10'"
              >
                <div class="absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-all duration-300" :class="broadcastData.sendEmail ? 'translate-x-5' : 'translate-x-0'"></div>
              </button>
            </div>
          </div>

          <!-- Sending Animation State -->
          <div v-if="isSending" class="py-20 flex flex-col items-center text-center gap-8">
             <div class="relative">
                <div class="w-24 h-24 rounded-full border-4 border-white/5 border-t-indigo-500 animate-spin"></div>
                <Send :size="32" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-500 animate-pulse" />
             </div>
             <div>
                <h3 class="text-2xl font-black mb-2" style="color: var(--color-text-primary);">Broadcasting Node...</h3>
                <p class="text-sm font-bold text-zinc-500 uppercase tracking-[0.2em] animate-pulse">Synchronizing cluster data</p>
             </div>
          </div>

          <div v-if="!isSending" class="flex gap-4 pt-4">
            <button @click="showDispatchModal = false" class="flex-1 py-4.5 rounded-full font-black text-xs uppercase tracking-widest text-zinc-500">Abort</button>
            <button 
              @click="handleDispatch" 
              class="flex-1 py-4.5 rounded-full font-black text-xs uppercase tracking-[0.2em] text-white hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-indigo-500/20"
              style="background: var(--color-primary);"
            >
              {{ broadcastData.sendEmail ? 'Dispatch & Email' : 'Dispatch Node' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Send, Bell, Globe, Mail, Search, Info, Settings, ChevronRight } from 'lucide-vue-next'

const showDispatchModal = ref(false)

const broadcastData = reactive({
  subject: '',
  body: '',
  target: 'All Members',
  sendEmail: true
})

const isSending = ref(false)

async function handleDispatch() {
  if (!broadcastData.subject || !broadcastData.body) return
  
  isSending.value = true
  
  // Simulate network broadcast
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  const newLog = {
    id: Date.now(),
    subject: broadcastData.subject,
    target: broadcastData.target,
    type: broadcastData.sendEmail ? 'Email + System' : 'System',
    preview: broadcastData.body.substring(0, 60) + '...',
    time: 'Just Now',
    status: 'Optimized'
  }

  dispatchLogs.value.unshift(newLog)
  broadcastData.subject = ''
  broadcastData.body = ''
  isSending.value = false
  showDispatchModal.value = false
}

function getTargetColor(target) {
  switch(target) {
    case 'Campus Administrators': return '#6366F1';
    case 'SSG Officials': return '#F59E0B';
    case 'Registered Students': return '#10B981';
    default: return '#94A3B8';
  }
}

const dispatchLogs = ref([
  { id: 1, subject: 'Identity Node Update', target: 'All Nodes', type: 'System', preview: 'Aura Core v2.4.1 deployment started across all registered clusters...', time: '14:20', status: 'In Progress' },
  { id: 2, subject: 'Midterm Break Announcement', target: 'Students', type: 'Broadcast', preview: 'Official memo regarding the upcoming university-wide session break...', time: '11:05', status: 'Delivered' },
  { id: 3, subject: 'Emergency Database Fix', target: 'Technicians', type: 'Critical', preview: 'Index corruption detected in primary RTU data cluster. Action required.', time: '09:45', status: 'Delivered' },
  { id: 4, subject: 'New Subscription Tier Live', target: 'Admins', type: 'System', preview: 'Enterprise Elite billing architecture is now fully integrated...', time: 'Yesterday', status: 'Delivered' }
])

const systemPreferences = ref([
  { label: 'Cloud Sync', desc: 'Auto-replicate across all nodes.', enabled: true },
  { label: 'Admin Alerts', desc: 'Notify on new onboardings.', enabled: true },
  { label: 'Strict Auth', desc: 'Enforce MFA for dispatch.', enabled: false },
  { label: 'Archive Logs', desc: 'Maintain 1-year history.', enabled: true }
])
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.fade-enter-from, .fade-leave-to { opacity: 0; }
::-webkit-scrollbar { width: 0px; }
</style>
