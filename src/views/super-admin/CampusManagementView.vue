<template>
  <div class="min-h-screen pb-20 px-6 md:px-12 pt-10" style="background: var(--color-bg);">
    <!-- Header Area -->
    <div class="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <div class="flex items-center gap-3 mb-3">
          <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Institutional Management</span>
          <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">• {{ filteredCampuses.length }} Active Campuses</span>
        </div>
        <h1 class="text-[42px] font-black tracking-tight leading-none" style="color: var(--color-text-primary);">Campus Management</h1>
      </div>

      <div class="flex items-center gap-4">
        <div class="relative group hidden md:block">
          <Search :size="18" class="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search campuses..." 
            class="h-14 pl-12 pr-12 rounded-2xl bg-white/5 border border-white/5 outline-none font-bold text-sm w-64 focus:w-80 transition-all focus:border-indigo-500/30"
            style="color: var(--color-text-primary);"
          />
        </div>
        <button 
          @click="showAddModal = true"
          class="h-14 bg-[#0F172A] text-white px-8 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20"
        >
          <Plus :size="18" /> Register Campus
        </button>
      </div>
    </div>

    <!-- Filters Strip -->
    <div class="flex items-center gap-4 mb-10 overflow-x-auto pb-4 scrollbar-hide">
      <button 
        @click="filterStatus = 'all'"
        class="px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap"
        :class="filterStatus === 'all' ? 'text-white shadow-lg' : 'bg-white/5 text-zinc-500 hover:text-white'"
        :style="filterStatus === 'all' ? { backgroundColor: 'var(--color-primary)', boxShadow: '0 10px 15px -3px var(--color-primary)' } : {}"
      >
        All Campuses
      </button>
      <button 
        @click="filterStatus = 'active'"
        class="px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap"
        :class="filterStatus === 'active' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-white/5 text-zinc-500 hover:text-white'"
      >
        Active Only
      </button>
      <button 
        @click="filterStatus = 'inactive'"
        class="px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap"
        :class="filterStatus === 'inactive' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-white/5 text-zinc-500 hover:text-white'"
      >
        Inactive
      </button>
    </div>

    <!-- Main Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
      <div 
        v-for="campus in filteredCampuses" 
        :key="campus.id" 
        class="group relative p-8 rounded-[48px] border shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
        style="background: var(--color-card-bg); border-color: var(--color-border);"
      >
        <div class="relative z-10">
          <!-- Card Header -->
          <div class="flex justify-between items-start mb-10">
            <div class="w-16 h-16 rounded-3xl flex items-center justify-center p-3 border border-white/5 shadow-inner" :style="{ backgroundColor: (campus.color || '#6366F1') + '15' }">
               <img v-if="campus.logo" :src="campus.logo" class="w-full h-full object-contain transition-all duration-700" :alt="campus.name" />
               <Building2 v-else :size="32" :style="{ color: campus.color || '#6366F1' }" class="opacity-40" />
            </div>
            <div class="flex flex-col items-end">
               <span 
                class="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mb-2"
                :class="campus.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'"
               >
                 {{ campus.status }}
               </span>
               <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-tighter">{{ campus.plan }} TIER</span>
            </div>
          </div>

          <!-- Body -->
          <div class="mb-10">
            <h3 class="text-2xl font-black leading-tight mb-2 pr-6" style="color: var(--color-text-primary);">{{ campus.name }}</h3>
            <div class="flex items-center gap-2 text-zinc-500">
              <MapPin :size="14" />
              <span class="text-xs font-bold leading-none">{{ campus.location }}</span>
            </div>
          </div>

          <!-- Stats Row -->
          <div class="flex items-center gap-10 mb-10 py-6 border-y" style="border-color: var(--color-border);">
             <div>
               <p class="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Students</p>
               <p class="text-xl font-black" style="color: var(--color-text-primary);">{{ (campus.students || 0).toLocaleString() }}</p>
             </div>
             <div>
               <p class="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Staff</p>
               <p class="text-xl font-black" style="color: var(--color-text-primary);">{{ (campus.staff || 0).toLocaleString() }}</p>
             </div>
          </div>

          <!-- Personnel -->
          <div class="flex flex-col gap-6 mb-10">
            <!-- SSG Lead Section -->
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                 <div class="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/10 flex items-center justify-center text-amber-500">
                   <Users :size="18" />
                 </div>
                 <div>
                   <p class="text-[11px] font-black leading-none mb-0.5" style="color: var(--color-text-primary);">
                     {{ getSSGLeadForCampus(campus.id)?.first_name || 'Not Set' }} {{ getSSGLeadForCampus(campus.id)?.last_name || '' }}
                   </p>
                   <p class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">SSG Lead</p>
                 </div>
              </div>
              <ChevronRight :size="16" class="text-zinc-500 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-2">
            <button 
              @click="manageDashboard(campus)"
              class="flex-1 h-14 rounded-2xl bg-[#0F172A] text-white font-black text-[11px] uppercase tracking-[0.15em] hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20"
            >
              Manage Campus
            </button>
            <button 
              @click="openEditModal(campus)"
              class="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-all"
            >
              <Settings :size="20" />
            </button>
            <button 
               @click="openDeleteConfirm(campus)"
               class="w-14 h-14 rounded-2xl bg-red-500/5 border border-red-500/10 flex items-center justify-center text-red-400 hover:text-white hover:bg-red-500 transition-all"
               title="Delete Campus"
            >
              <Trash2 :size="20" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <Transition name="fade">
      <div v-if="showDeleteConfirm" class="fixed inset-0 z-[120] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/90 backdrop-blur-xl" @click="showDeleteConfirm = false"></div>
        <div class="relative w-full max-w-md p-10 rounded-[48px] border border-white/10 shadow-2xl overflow-hidden" style="background: var(--color-card-bg);">
          <!-- Destructive Warning Decoration -->
          <div class="absolute -top-12 -right-12 w-32 h-32 bg-red-500/10 rounded-full blur-3xl"></div>
          
          <div class="flex flex-col items-center text-center gap-6 relative z-10">
            <div class="w-20 h-20 rounded-3xl bg-red-500/10 flex items-center justify-center text-red-500 border border-red-500/20">
              <Trash2 :size="38" stroke-width="2.5" />
            </div>
            
            <div>
              <h3 class="text-2xl font-black mb-2" style="color: var(--color-text-primary);">Delete Campus?</h3>
              <p class="text-sm font-bold leading-relaxed text-zinc-500">
                You are about to remove <span class="text-red-400">{{ campusToDelete?.name }}</span>. This action is <span class="uppercase tracking-widest text-red-500">irreversible</span>.
              </p>
            </div>

            <div class="w-full p-6 rounded-3xl bg-red-500/5 border border-red-500/10 flex flex-col gap-3 text-left">
              <p class="text-[10px] font-black uppercase tracking-widest text-red-400">The following will be purged:</p>
              <ul class="space-y-2">
                <li class="flex items-center gap-2 text-xs font-bold text-zinc-400"><div class="w-1 h-1 rounded-full bg-red-500"></div> All student records and profiles</li>
                <li class="flex items-center gap-2 text-xs font-bold text-zinc-400"><div class="w-1 h-1 rounded-full bg-red-500"></div> SSG Officials and Council data</li>
                <li class="flex items-center gap-2 text-xs font-bold text-zinc-400"><div class="w-1 h-1 rounded-full bg-red-500"></div> Campus Branding and Settings</li>
              </ul>
            </div>

            <div class="flex flex-col w-full gap-3">
              <button 
                @click="handleDeleteCampus" 
                class="w-full py-4.5 rounded-full font-black text-xs uppercase tracking-widest bg-red-500 text-white shadow-xl shadow-red-500/20 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Destroy All Campus Data
              </button>
              <button 
                @click="showDeleteConfirm = false" 
                class="w-full py-4 rounded-full font-black text-xs uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
              >
                Keep Campus
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>    <Transition name="fade">
      <div v-if="showAddModal || showEditModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 backdrop-blur-sm" :style="{ backgroundColor: isDarkMode ? 'rgba(0,0,0,0.85)' : 'rgba(255,255,255,0.7)' }" @click="closeModal"></div>
        <div 
          class="relative w-full max-w-6xl rounded-[40px] border shadow-2xl overflow-hidden flex flex-col max-h-[90vh] transition-all duration-500 shadow-black/20"
          :style="{ 
            background: 'var(--color-card-bg)', 
            borderColor: 'var(--color-border)',
            boxShadow: isDarkMode ? '0 25px 70px -12px rgba(0, 0, 0, 0.6)' : '0 25px 70px -12px rgba(0, 0, 0, 0.1)' 
          }"
        >
          <!-- Technical Header -->
          <div class="px-10 py-7 border-b flex items-center justify-between" :style="{ borderColor: 'var(--color-border)' }">
            <div class="flex items-center gap-6">
              <div class="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-sm" :style="{ backgroundColor: 'rgba(99, 102, 241, 0.05)', borderColor: 'var(--color-border)' }">
                <Building2 :size="24" class="text-indigo-500" />
              </div>
              <div>
                <h2 class="text-2xl font-black tracking-tight" style="color: var(--color-text-primary);">{{ showEditModal ? 'Node Configuration: #' + editingCampusId : 'Deploy Institutional Node' }}</h2>
                <div class="flex items-center gap-2 mt-0.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <p class="text-[9px] font-black uppercase tracking-[0.2em]" style="color: var(--color-text-muted);">Secure Provisioning Environment</p>
                </div>ls
                
              </div>
            </div>
            <button @click="closeModal" class="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-all group border" :style="{ borderColor: 'var(--color-border)' }">
              <X :size="20" class="transition-colors" :style="{ color: 'var(--color-text-muted)' }" />
            </button>
          </div>
          
          <div class="flex-1 overflow-y-auto p-10 custom-scrollbar">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <!-- Identity Tier -->
              <div class="space-y-10">
                <section>
                  <label class="text-[9px] font-black uppercase tracking-[0.2em] mb-4 block" style="color: var(--color-text-muted);">Institutional Asset</label>
                  <div 
                    @click="$refs.logoInput.click()"
                    class="aspect-square rounded-[40px] border-2 border-dashed flex flex-col items-center justify-center group relative overflow-hidden transition-all duration-300"
                    :style="{ backgroundColor: 'var(--color-input-bg)', borderColor: 'var(--color-border)' }"
                  >
                    <input ref="logoInput" type="file" accept="image/*" class="hidden" @change="handleLogoUpload" />
                    <div v-if="targetForm.logo" class="absolute inset-0 p-10 group-hover:scale-95 transition-transform duration-500">
                      <img :src="targetForm.logo" class="w-full h-full object-contain filter drop-shadow-2xl" />
                    </div>
                    <div class="flex flex-col items-center gap-4 transition-all duration-500" :class="{ 'opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100': targetForm.logo }">
                      <div class="w-14 h-14 rounded-2xl flex items-center justify-center border shadow-lg" :style="{ backgroundColor: 'var(--color-card-bg)', borderColor: 'var(--color-border)' }">
                        <Upload :size="24" :style="{ color: 'var(--color-primary)' }" />
                      </div>
                      <span class="text-[10px] font-black uppercase tracking-widest" style="color: var(--color-text-muted);">Assign Identity</span>
                    </div>
                    <div v-if="targetForm.logo" class="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
                       <div class="w-full h-[1px] bg-indigo-500 blur-sm absolute top-0 animate-[scan_4s_linear_infinite]"></div>
                    </div>
                  </div>
                </section>

                <section class="p-6 rounded-[32px] border space-y-6 shadow-sm" :style="{ backgroundColor: 'var(--color-input-bg)', borderColor: 'var(--color-border)' }">
                  <div class="flex items-center justify-between">
                    <span class="text-[9px] font-black uppercase tracking-[0.2em]" style="color: var(--color-text-muted);">Theme Calibration</span>
                    <div class="px-2 py-0.5 rounded-lg text-[9px] font-mono font-black border" :style="{ borderColor: 'var(--color-border)', color: 'var(--color-primary)' }">
                      {{ targetForm.color }}
                    </div>
                  </div>
                  <div class="flex items-center gap-5">
                    <div class="relative">
                       <div class="w-14 h-14 rounded-2xl cursor-pointer border-4 transition-all hover:scale-110 shadow-lg" :style="{ backgroundColor: targetForm.color, borderColor: 'var(--color-card-bg)' }">
                         <input v-model="targetForm.color" type="color" class="absolute inset-0 opacity-0 cursor-pointer" />
                       </div>
                    </div>
                    <div class="flex-1 space-y-1">
                       <p class="text-[8px] font-black uppercase tracking-widest" style="color: var(--color-text-muted);">Hex Sync</p>
                       <input v-model="targetForm.color" type="text" class="w-full bg-transparent border-b outline-none py-1 text-sm font-mono font-black transition-all uppercase" :style="{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }" />
                    </div>
                  </div>
                </section>
              </div>

              <!-- Logic Tier -->
              <div class="space-y-10">
                <section class="space-y-8">
                  <div class="flex items-center gap-3">
                    <div class="w-1 h-5 bg-indigo-500 rounded-full"></div>
                    <h3 class="text-[10px] font-black uppercase tracking-[0.2em]" style="color: var(--color-text-primary);">Infrastructure Logic</h3>
                  </div>

                  <div class="space-y-8 p-8 rounded-[40px] border shadow-sm" :style="{ borderColor: 'var(--color-border)' }">
                    <div class="relative group">
                      <label class="text-[8px] font-black uppercase tracking-[0.2em] mb-1 block text-indigo-500">Campus Identity</label>
                      <input v-model="targetForm.name" type="text" placeholder="Designation" class="w-full bg-transparent border-b outline-none py-2 text-lg font-black transition-all" :style="{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }" />
                    </div>

                    <div class="space-y-8 border-t pt-8" :style="{ borderColor: 'var(--color-border)' }">
                      <div class="relative">
                        <label class="text-[8px] font-black uppercase tracking-[0.2em] mb-1 block text-indigo-500">Registry Location</label>
                        <input v-model="targetForm.location" type="text" placeholder="Global Mapping" class="w-full bg-transparent border-b outline-none py-2 text-sm font-bold transition-all" :style="{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }" />
                      </div>
                      <div class="relative">
                        <label class="text-[8px] font-black uppercase tracking-[0.2em] mb-1 block text-indigo-500">Service Matrix</label>
                        <select v-model="targetForm.plan" class="w-full bg-transparent border-b outline-none py-2 text-sm font-bold appearance-none cursor-pointer" :style="{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }">
                          <option class="bg-white dark:bg-zinc-900">Standard Node</option>
                          <option class="bg-white dark:bg-zinc-900">Advanced Grid</option>
                          <option class="bg-white dark:bg-zinc-900">Enterprise Core</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              <!-- Authority Tier -->
              <div class="space-y-10">
                <section class="space-y-8 h-full flex flex-col">
                  <div class="flex items-center gap-3">
                    <div class="w-1 h-5 bg-indigo-500 rounded-full"></div>
                    <h3 class="text-[10px] font-black uppercase tracking-[0.2em]" style="color: var(--color-text-primary);">Security Authority</h3>
                  </div>
                  
                  <div class="flex-1 p-8 rounded-[40px] border space-y-8 flex flex-col justify-center" :style="{ backgroundColor: 'rgba(99, 102, 241, 0.03)', borderColor: 'rgba(99, 102, 241, 0.1)' }">
                    <div class="relative group">
                       <label class="text-[8px] font-black uppercase tracking-[0.2em] mb-1 block text-indigo-500">Root Custodian</label>
                       <input v-model="targetForm.adminName" type="text" placeholder="Primary Authority" class="w-full bg-transparent border-b outline-none py-2 text-sm font-bold transition-all" :style="{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }" />
                    </div>
                    <div class="relative group">
                       <label class="text-[8px] font-black uppercase tracking-[0.2em] mb-1 block text-indigo-500">Network ID</label>
                       <input v-model="targetForm.adminEmail" type="email" placeholder="Authentication Mail" class="w-full bg-transparent border-b outline-none py-2 text-sm font-bold transition-all" :style="{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }" />
                    </div>
                    <div class="relative group">
                       <label class="text-[8px] font-black uppercase tracking-[0.2em] mb-1 block text-indigo-500">Access Cipher</label>
                       <input v-model="targetForm.adminPassword" type="password" placeholder="Cipher Sequence" class="w-full bg-transparent border-b outline-none py-2 text-sm font-bold transition-all" :style="{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }" />
                    </div>
                    
                    <div class="pt-6 border-t mt-4 flex items-center gap-3" :style="{ borderColor: 'rgba(99, 102, 241, 0.1)' }">
                       <div class="w-2 h-2 rounded-full bg-indigo-500 overflow-hidden shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                       <p class="text-[9px] font-black text-indigo-500 uppercase tracking-widest">Authority Verification Ready</p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>

          <!-- Command Bar -->
          <div class="px-10 py-7 border-t flex items-center justify-between" :style="{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-input-bg)' }">
            <div class="flex items-center gap-[2px]">
               <div v-for="i in 6" :key="i" class="w-1 h-3 rounded-full bg-indigo-500/20"></div>
               <span class="ml-4 text-[9px] font-black uppercase tracking-widest text-zinc-500">Protocol v4.1 Technical Interface</span>
            </div>
            <div class="flex items-center gap-8">
              <button @click="closeModal" class="text-[10px] font-black uppercase tracking-widest hover:text-red-500 transition-colors" :style="{ color: 'var(--color-text-muted)' }">Abort Sync</button>
              <button 
                @click="handleAction" 
                class="h-12 px-12 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] text-white relative group shadow-2xl transition-all hover:scale-105 active:scale-95"
                style="background: var(--color-primary);"
              >
                <span class="relative z-10">{{ showEditModal ? 'Update Node' : 'Initialize Hub' }}</span>
                <div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Plus, Search, MapPin, Building2, Settings, Users, ChevronRight, Trash2, Upload, X } from 'lucide-vue-next'
import { useCampuses } from '@/composables/useCampuses.js'
import { isDarkMode } from '@/config/theme.js'

const { campuses, addCampus, updateCampus, deleteCampus } = useCampuses()
const router = useRouter()

const searchQuery = ref('')
const filterStatus = ref('all')
const showAddModal = ref(false)
const showEditModal = ref(false)
const showDeleteConfirm = ref(false)
const editingCampusId = ref(null)
const campusToDelete = ref(null)

// Restored Logic: targetForm handles both add and edit scenarios cleanly
const targetForm = ref({
    name: '',
    location: '',
    logo: '',
    color: '#6366F1', // Added color field
    plan: 'Standard',
    status: 'Active',
    adminName: '',
    adminEmail: '',
    adminPassword: ''
})

function getSSGLeadForCampus(schoolId) {
  const savedMembers = localStorage.getItem(`aura_ssg_members_${schoolId}`)
  const savedRoles = localStorage.getItem(`aura_ssg_roles_${schoolId}`)
  if (!savedMembers || !savedRoles) return null
  try {
    const members = JSON.parse(savedMembers)
    const roles = JSON.parse(savedRoles)
    if (members.length === 0) return null
    const leadRole = roles.find(r => r.name === 'President' || r.id === 1)
    const lead = members.find(m => m.role_id === (leadRole?.id || 1)) || members[0]
    return lead
  } catch(e) { return null }
}

const filteredCampuses = computed(() => {
    return (campuses.value || []).filter(c => {
        const matchesSearch = (c.name?.toLowerCase() || '').includes(searchQuery.value.toLowerCase()) || 
                             (c.location?.toLowerCase() || '').includes(searchQuery.value.toLowerCase())
        const matchesFilter = filterStatus.value === 'all' || c.status?.toLowerCase() === filterStatus.value
        return matchesSearch && matchesFilter
    })
})

const closeModal = () => {
    showAddModal.value = false
    showEditModal.value = false
    showDeleteConfirm.value = false
    editingCampusId.value = null
    campusToDelete.value = null
    targetForm.value = { name: '', location: '', logo: '', color: '#6366F1', plan: 'Standard', status: 'Active', adminName: '', adminEmail: '', adminPassword: '' }
}

const handleLogoUpload = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
        const imgUrl = e.target.result
        targetForm.value.logo = imgUrl
        
        // Extract dominant color from logo
        extractDominantColor(imgUrl)
    }
    reader.readAsDataURL(file)
}

const extractDominantColor = (imgUrl) => {
    const img = new Image()
    img.src = imgUrl
    img.onload = () => {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        // Downscale for performance
        canvas.width = 100
        canvas.height = 100
        ctx.drawImage(img, 0, 0, 100, 100)
        
        try {
            const data = ctx.getImageData(0, 0, 100, 100).data
            let r=0, g=0, b=0, count=0
            
            // Sample pixels, skipping extremes (pure white/black/transparent)
            for (let i = 0; i < data.length; i += 4) {
                const alpha = data[i+3]
                if (alpha < 128) continue
                
                const red = data[i]
                const green = data[i+1]
                const blue = data[i+2]
                
                // Skip very white/black or very gray pixels to get "brand" color
                const brightness = (red + green + blue) / 3
                if (brightness > 245 || brightness < 10) continue
                
                r += red
                g += green
                b += blue
                count++
            }
            
            if (count > 0) {
                const avgR = Math.round(r / count).toString(16).padStart(2, '0')
                const avgG = Math.round(g / count).toString(16).padStart(2, '0')
                const avgB = Math.round(b / count).toString(16).padStart(2, '0')
                targetForm.value.color = `#${avgR}${avgG}${avgB}`.toUpperCase()
            }
        } catch (err) {
            console.error('Color extraction failed:', err)
        }
    }
}

const openDeleteConfirm = (campus) => {
    campusToDelete.value = campus
    showDeleteConfirm.value = true
}

const handleDeleteCampus = () => {
    if (campusToDelete.value) {
        deleteCampus(campusToDelete.value.id)
        closeModal()
    }
}

const openEditModal = (campus) => {
    editingCampusId.value = campus.id
    targetForm.value = {
        name: campus.name,
        location: campus.location,
        logo: campus.logo,
        color: campus.color || '#6366F1',
        plan: campus.plan,
        status: campus.status,
        adminName: campus.admin?.name || '',
        adminEmail: campus.admin?.email || '',
        adminPassword: '' // Clear password for security during edit
    }
    showEditModal.value = true
}

const handleAction = () => {
    if (!targetForm.value.name || !targetForm.value.location || !targetForm.value.adminEmail) return

    const campusData = {
        name: targetForm.value.name,
        location: targetForm.value.location,
        logo: targetForm.value.logo || '/logos/university_logo.svg', // Default logo
        color: targetForm.value.color,
        plan: targetForm.value.plan,
        status: targetForm.value.status || 'Active',
        students: 0,
        staff: 0,
        admin: {
            name: targetForm.value.adminName || targetForm.value.name + ' Admin',
            email: targetForm.value.adminEmail,
            password: targetForm.value.adminPassword || 'admin123',
        }
    }

    if (showEditModal.value) {
        // Update record
        const updateData = { ...campusData }
        // Don't overwrite existing stats unless intended
        delete updateData.students
        delete updateData.staff
        
        // Handle password update logic (only if provided)
        if (!targetForm.value.adminPassword) {
            delete updateData.admin.password
        }

        updateCampus(editingCampusId.value, updateData)
        
        // Sync branding settings for the theme system
        localStorage.setItem(`aura_campus_branding_${editingCampusId.value}`, JSON.stringify({
            primaryColor: targetForm.value.color,
            primaryDark: targetForm.value.color // Simplification
        }))
    } else {
        // Register new
        const newId = Date.now()
        addCampus({ ...campusData, id: newId })
        
        // Initialize branding settings
        localStorage.setItem(`aura_campus_branding_${newId}`, JSON.stringify({
            primaryColor: targetForm.value.color,
            primaryDark: targetForm.value.color
        }))
    }
    closeModal()
}

const manageDashboard = (campus) => {
    localStorage.setItem('aura_impersonate_school_id', campus.id)
    localStorage.setItem('aura_impersonate_school_name', campus.name)
    localStorage.setItem('aura_impersonate_school_logo', campus.logo)
    router.push('/admin')
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.fade-enter-from, .fade-leave-to { opacity: 0; }
::-webkit-scrollbar { width: 0px; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
</style>
