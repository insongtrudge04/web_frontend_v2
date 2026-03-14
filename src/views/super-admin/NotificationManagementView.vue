<template>
  <div class="notification-management-container">
    <div class="flex flex-col gap-6 px-4 md:px-10 pb-10">
      <!-- Top Bar -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-6">
        <div>
          <h1 class="text-[32px] font-black" style="color: var(--color-text-primary);">Notification Management</h1>
          <p class="font-bold uppercase tracking-wider text-[12px] -mt-1" style="color: var(--color-text-muted);">Broadcast system-wide alerts & manage communication logs</p>
        </div>
        <div class="flex items-center gap-4">
          <button 
            @click="showDispatchModal = true"
            class="bg-black text-[#6366F1] px-8 py-4 rounded-full font-black text-[14px] flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/10"
          >
            <Send :size="18" /> Dispatch Broadcast
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Main Controls (Dispatch & Logs) -->
        <div class="lg:col-span-2 flex flex-col gap-6">
          <div class="p-8 rounded-[40px] border shadow-sm" style="background: var(--color-card-bg); border-color: var(--color-border);">
            <div class="flex items-center justify-between mb-8">
               <h3 class="text-xl font-black" style="color: var(--color-text-primary);">Dispatch Log</h3>
               <button class="text-[12px] font-black text-[#6366F1] uppercase tracking-widest hover:underline">Export CSV</button>
            </div>

            <div class="flex flex-col gap-4">
               <div v-for="log in dispatchLogs" :key="log.id" class="p-5 rounded-[32px] flex items-center justify-between transition-all hover:bg-black/5" style="background: var(--color-input-bg);">
                 <div class="flex items-center gap-4">
                   <div class="w-11 h-11 rounded-2xl flex items-center justify-center" :style="{ background: log.type === 'Critical' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)' }">
                     <Bell :size="20" :class="log.type === 'Critical' ? 'text-red-500' : 'text-[#6366F1]'" />
                   </div>
                   <div>
                     <p class="text-[14px] font-black" style="color: var(--color-text-primary);">{{ log.subject }}</p>
                     <p class="text-[11px] font-bold opacity-60 line-clamp-1" style="color: var(--color-text-muted);">Target: {{ log.target }} • {{ log.preview }}</p>
                   </div>
                 </div>
                 <div class="text-right">
                   <p class="text-[13px] font-black" style="color: var(--color-text-primary);">{{ log.time }}</p>
                   <p class="text-[10px] font-black uppercase tracking-widest text-[#6366F1]">{{ log.status }}</p>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <!-- Sidebar (Preferences & Stats) -->
        <div class="flex flex-col gap-6">
          <div class="p-8 rounded-[40px] border shadow-sm" style="background: var(--color-card-bg); border-color: var(--color-border);">
             <h3 class="text-xl font-black mb-6" style="color: var(--color-text-primary);">System Preferences</h3>
             <div class="flex flex-col gap-6">
                <div v-for="pref in systemPreferences" :key="pref.label" class="flex items-center justify-between">
                   <div>
                     <p class="text-[14px] font-black" style="color: var(--color-text-primary);">{{ pref.label }}</p>
                     <p class="text-[11px] font-bold opacity-60" style="color: var(--color-text-muted);">{{ pref.desc }}</p>
                   </div>
                   <button 
                     @click="pref.enabled = !pref.enabled"
                     class="w-12 h-6 rounded-full transition-all relative overflow-hidden flex items-center"
                     :class="pref.enabled ? 'bg-[#6366F1]' : 'bg-zinc-200 dark:bg-zinc-800'"
                   >
                     <div class="w-4 h-4 bg-white rounded-full mx-1 transition-transform" :class="pref.enabled ? 'translate-x-6' : 'translate-x-0'"></div>
                   </button>
                </div>
             </div>
          </div>

          <div class="p-8 rounded-[40px] border shadow-sm bg-gradient-to-br from-[#6366F1] to-purple-600 text-white border-none">
             <div class="flex flex-col gap-4">
                <div class="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                   <Globe :size="24" />
                </div>
                <div>
                   <h3 class="text-xl font-black">Global Reach</h3>
                   <p class="text-sm font-bold opacity-80">Your broadcasts currently reaching 42 campuses and 14k+ students.</p>
                </div>
                <button class="mt-4 bg-white text-[#6366F1] px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">View Statistics</button>
             </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Dispatch Modal -->
    <Transition name="fade">
      <div v-if="showDispatchModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/85 backdrop-blur-md" @click="showDispatchModal = false"></div>
        <div class="rounded-[40px] w-full max-w-xl p-10 relative z-10 shadow-2xl transition-all duration-300 border" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <h2 class="text-2xl font-black mb-2" style="color: var(--color-text-primary);">Global Broadcast</h2>
          <p class="font-bold mb-8" style="color: var(--color-text-muted);">Send a message to all institutional nodes.</p>
          
          <div class="flex flex-col gap-5">
            <div class="flex flex-col gap-2">
              <label class="text-[12px] font-black uppercase tracking-widest ml-4" style="color: var(--color-text-muted);">Subject</label>
              <input type="text" placeholder="e.g. System Maintenance" class="w-full border-none rounded-full px-6 py-4 font-bold outline-none border" style="background: var(--color-input-bg); color: var(--color-text-always-dark); border-color: var(--color-border);" />
            </div>
            <div class="flex flex-col gap-2">
               <label class="text-[12px] font-black uppercase tracking-widest ml-4" style="color: var(--color-text-muted);">Message Body</label>
               <textarea rows="4" placeholder="Type your broadcast message here..." class="w-full border-none rounded-[32px] px-6 py-4 font-bold outline-none border resize-none" style="background: var(--color-input-bg); color: var(--color-text-always-dark); border-color: var(--color-border);"></textarea>
            </div>
             <div class="flex flex-col gap-2">
              <label class="text-[12px] font-black uppercase tracking-widest ml-4" style="color: var(--color-text-muted);">Target Recipient</label>
              <select class="w-full border-none rounded-full px-6 py-4 font-bold outline-none border" style="background: var(--color-input-bg); color: var(--color-text-always-dark); border-color: var(--color-border);">
                <option>All Campuses (Students & Staff)</option>
                <option>Campus Administrators Only</option>
                <option>SSG Members Only</option>
                <option>Platform Technicians</option>
              </select>
            </div>
          </div>

          <div class="flex gap-4 mt-10">
            <button @click="showDispatchModal = false" class="flex-1 py-4 rounded-full font-bold transition-all" style="background: var(--color-input-bg); color: var(--color-text-primary);">Cancel</button>
            <button @click="showDispatchModal = false" class="flex-1 py-4 rounded-full font-black text-white hover:scale-105 transition-all shadow-lg shadow-[#6366F1]/20" style="background: var(--color-primary);">Dispatch Now</button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Send, Bell, Moon, Globe, ShieldAlert, Settings, Info, Search, Filter } from 'lucide-vue-next'
import { isDarkMode } from '@/config/theme.js'

const showDispatchModal = ref(false)

const dispatchLogs = ref([
  { id: 1, subject: 'Identity Node Update', target: 'All Nodes', type: 'System', preview: 'Aura Core v2.4.1 deployment started...', time: '14:20', status: 'In Progress' },
  { id: 2, subject: 'Midterm Break Announcement', target: 'Students', type: 'Broadcast', preview: 'Official memo regarding the upcoming...', time: '11:05', status: 'Delivered' },
  { id: 3, subject: 'Emergency Database Fix', target: 'Technicians', type: 'Critical', preview: 'Index corruption detected in RTU cluster...', time: '09:45', status: 'Delivered' },
  { id: 4, subject: 'New Subscription Tier Live', target: 'Admins', type: 'System', preview: 'Enterprise Elite plan is now available...', time: 'Yesterday', status: 'Delivered' }
])

const systemPreferences = ref([
  { label: 'Cloud Sync', desc: 'Sync data across all campus nodes.', enabled: true },
  { label: 'Admin Alerts', desc: 'Notify me of new admin onboardings.', enabled: true },
  { label: 'Strict Auth', desc: 'Enforce MFA for all Super Admin actions.', enabled: false },
  { label: 'Dispatch Logs', desc: 'Maintain a 1-year history of alerts.', enabled: true }
])
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
