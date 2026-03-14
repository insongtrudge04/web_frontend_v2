<template>
  <div class="min-h-screen pb-20 px-6 md:px-12 pt-10" style="background: var(--color-bg);">
    <!-- Header Area -->
    <div class="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <div class="flex items-center gap-3 mb-3">
          <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Communication</span>
          <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">• Messaging Center</span>
        </div>
        <h1 class="text-[42px] font-black tracking-tight leading-none" style="color: var(--color-text-primary);">Notifications</h1>
      </div>

      <div class="flex items-center gap-4">
        <button 
          @click="showDispatchModal = true"
          class="h-14 bg-[#0F172A] text-white px-10 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20"
        >
          <Send :size="18" /> Send Broadcast
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <!-- Main Content: Logs -->
      <div class="lg:col-span-8 space-y-8">
        <div class="p-10 rounded-[56px] border shadow-sm" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div class="flex items-center justify-between mb-10">
            <h3 class="text-2xl font-black" style="color: var(--color-text-primary);">Notification History</h3>
            <div class="flex gap-2">
              <button class="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-zinc-500 hover:text-white transition-all"><Search :size="16" /></button>
              <button class="px-6 h-10 rounded-xl bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest text-[#6366F1] hover:bg-white/10 transition-all">Export Archive</button>
            </div>
          </div>

          <div class="space-y-4">
            <div 
              v-for="log in dispatchLogs" 
              :key="log.id" 
              class="group p-6 rounded-[32px] border border-white/0 hover:border-white/5 hover:bg-white/5 transition-all flex items-center justify-between"
            >
              <div class="flex items-center gap-6">
                <div class="w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner" :style="{ background: log.type === 'Critical' ? 'rgba(239, 68, 68, 0.05)' : 'rgba(99, 102, 241, 0.05)', borderColor: log.type === 'Critical' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)' }">
                  <Bell :size="24" :class="log.type === 'Critical' ? 'text-red-500' : 'text-indigo-400'" />
                </div>
                <div>
                  <p class="text-lg font-black leading-tight mb-1" style="color: var(--color-text-primary);">{{ log.subject }}</p>
                  <p class="text-[11px] font-bold text-slate-500 uppercase tracking-tighter">
                    {{ log.target }} • {{ log.time }} • <span class="text-indigo-400">{{ log.type }}</span>
                  </p>
                </div>
              </div>
              <div class="text-right flex flex-col items-end gap-1">
                <span class="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-white/5" style="color: var(--color-text-primary);">{{ log.status }}</span>
                <p class="text-[10px] font-bold text-slate-600 truncate max-w-[150px]">{{ log.preview }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar: Stats & Prefs -->
      <div class="lg:col-span-4 space-y-6">
        <!-- Reach Card -->
        <div class="p-10 rounded-[48px] bg-[#0F172A] text-white relative overflow-hidden group shadow-2xl shadow-indigo-500/10">
          <div class="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all"></div>
          <div class="relative z-10 space-y-6">
            <div class="w-12 h-12 rounded-2xl bg-[#6366F1] flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Globe :size="24" class="text-white" />
            </div>
            <div>
              <h3 class="text-2xl font-black mb-2">Audience Reach</h3>
              <p class="text-[13px] font-bold text-slate-400 leading-relaxed">Broadcasts are currently optimized for 42 registered campuses and 14k+ users.</p>
            </div>
            <button class="w-full py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white text-xs font-black uppercase tracking-widest text-[#6366F1] transition-all">Deep Analytics</button>
          </div>
        </div>

        <!-- Gmail Sync -->
        <div class="p-8 rounded-[40px] border border-white/5 space-y-6" style="background: var(--color-card-bg);">
          <div class="flex items-center gap-4">
            <div class="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/10 flex items-center justify-center text-red-500">
              <Mail :size="20" />
            </div>
            <div>
              <p class="text-sm font-black leading-none mb-1" style="color: var(--color-text-primary);">Gmail Relay</p>
              <p class="text-[10px] font-bold text-zinc-500 uppercase tracking-tighter">Active Sync • 88% Quota</p>
            </div>
          </div>
          <div class="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <div class="h-full bg-red-500 w-[88%] shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
          </div>
        </div>

        <!-- System Preferences -->
        <div class="p-10 rounded-[48px] border border-white/5" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <h3 class="text-xl font-black mb-8" style="color: var(--color-text-primary);">Config</h3>
          <div class="space-y-8">
            <div v-for="pref in systemPreferences" :key="pref.label" class="flex items-center justify-between group">
              <div>
                <p class="text-[13px] font-black group-hover:text-indigo-400 transition-colors" style="color: var(--color-text-primary);">{{ pref.label }}</p>
                <p class="text-[10px] font-bold text-zinc-500">{{ pref.desc }}</p>
              </div>
              <button 
                @click="pref.enabled = !pref.enabled"
                class="w-10 h-5 rounded-full relative transition-all duration-300"
                :class="pref.enabled ? 'bg-indigo-500' : 'bg-white/10'"
              >
                <div class="absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-all duration-300" :class="pref.enabled ? 'translate-x-5' : 'translate-x-0'"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Dispatch Modal -->
    <Transition name="fade">
      <div v-if="showDispatchModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/90 backdrop-blur-xl" @click="showDispatchModal = false"></div>
        <div class="relative w-full max-w-2xl p-12 rounded-[56px] border shadow-2xl space-y-10" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div>
            <h2 class="text-3xl font-black mb-2" style="color: var(--color-text-primary);">Compose Notification</h2>
            <p class="text-sm font-bold text-zinc-500">Coordinate and authorize a network-wide broadcast.</p>
          </div>
          
          <div class="space-y-6">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Broadcast Subject</label>
              <input v-model="broadcastData.subject" type="text" placeholder="e.g. System Protocol Update" class="w-full h-16 px-8 rounded-2xl bg-white/5 border-none outline-none font-bold text-lg" style="color: var(--color-text-primary);" />
            </div>
            
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Transmission Target</label>
              <select v-model="broadcastData.target" class="w-full h-16 px-8 rounded-2xl bg-white/5 border-none outline-none font-bold" style="color: var(--color-text-primary);">
                <option>All Campuses (Students & Staff)</option>
                <option>Campus Administrators Only</option>
                <option>SSG Members Only</option>
                <option>Platform Technicians</option>
              </select>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Message Payload</label>
              <textarea v-model="broadcastData.body" rows="5" placeholder="Enter transmission data..." class="w-full p-8 rounded-[32px] bg-white/5 border-none outline-none font-bold resize-none" style="color: var(--color-text-primary);"></textarea>
            </div>

            <div class="p-8 rounded-[32px] bg-red-500/5 border border-red-500/10 flex items-center justify-between group">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 shadow-lg shadow-red-500/5">
                  <Mail :size="20" />
                </div>
                <div>
                  <p class="text-sm font-black text-white">Gmail Relay Overlay</p>
                  <p class="text-[10px] font-bold text-zinc-500">Replicate broadcast to institutional Gmail accounts.</p>
                </div>
              </div>
              <button 
                @click="broadcastData.sendEmail = !broadcastData.sendEmail"
                class="w-12 h-6 rounded-full relative transition-all duration-300"
                :class="broadcastData.sendEmail ? 'bg-red-500' : 'bg-white/10'"
              >
                <div class="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all duration-300" :class="broadcastData.sendEmail ? 'translate-x-6' : 'translate-x-0'"></div>
              </button>
            </div>
          </div>

          <div class="flex gap-4">
            <button @click="showDispatchModal = false" class="flex-1 py-5 rounded-full font-black text-xs uppercase tracking-widest text-zinc-500">Abort</button>
            <button @click="handleDispatch" class="flex-1 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] bg-[#6366F1] text-white hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#6366F1]/20">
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
  target: 'All Campuses (Students & Staff)',
  sendEmail: true
})

async function handleDispatch() {
  if (!broadcastData.subject || !broadcastData.body) return
  
  const newLog = {
    id: Date.now(),
    subject: broadcastData.subject,
    target: broadcastData.target,
    type: broadcastData.sendEmail ? 'Email + System' : 'System',
    preview: broadcastData.body.substring(0, 60) + '...',
    time: 'Just Now',
    status: 'Delivered'
  }

  dispatchLogs.value.unshift(newLog)
  broadcastData.subject = ''
  broadcastData.body = ''
  showDispatchModal.value = false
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
