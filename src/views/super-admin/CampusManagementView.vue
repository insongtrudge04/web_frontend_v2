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
        :class="filterStatus === 'all' ? 'bg-[#6366F1] text-white shadow-lg shadow-[#6366F1]/20' : 'bg-white/5 text-zinc-500 hover:text-white'"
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
            <div class="w-16 h-16 rounded-3xl bg-indigo-500/5 flex items-center justify-center p-3 border border-white/5 shadow-inner">
               <img v-if="campus.logo" :src="campus.logo" class="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-700" :alt="campus.name" />
               <Building2 v-else :size="32" class="text-indigo-400 opacity-40" />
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
          </div>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <Transition name="fade">
      <div v-if="showAddModal || showEditModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/90 backdrop-blur-xl" @click="closeModal"></div>
        <div class="relative w-full max-w-2xl p-12 rounded-[56px] border shadow-2xl overflow-y-auto max-h-[90vh]" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div class="mb-12">
            <h2 class="text-3xl font-black mb-2" style="color: var(--color-text-primary);">{{ showEditModal ? 'Edit Campus Details' : 'Register New Campus' }}</h2>
            <p class="text-sm font-bold text-zinc-500">Configure and secure campus access.</p>
          </div>
          
          <div class="space-y-8">
            <!-- Basic Details -->
            <div class="grid grid-cols-1 gap-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Institution Name</label>
                <input v-model="targetForm.name" type="text" class="w-full h-16 px-8 rounded-2xl bg-white/5 border-none outline-none font-bold text-lg" style="color: var(--color-text-primary);" />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-2">
                  <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Location</label>
                  <input v-model="targetForm.location" type="text" class="w-full h-16 px-8 rounded-2xl bg-white/5 border-none outline-none font-bold" style="color: var(--color-text-primary);" />
                </div>
                <div class="space-y-2">
                  <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Plan</label>
                  <select v-model="targetForm.plan" class="w-full h-16 px-8 rounded-2xl bg-white/5 border-none outline-none font-bold" style="color: var(--color-text-primary);">
                    <option>Standard</option>
                    <option>Advanced</option>
                    <option>Enterprise Elite</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Admin Access -->
            <div class="p-8 rounded-[40px] bg-white/5 border border-white/5 space-y-6">
              <h3 class="text-xs font-black uppercase tracking-[0.2em] text-[#6366F1]">Administrator Access</h3>
              <div class="grid grid-cols-1 gap-4">
                <input v-model="targetForm.adminName" type="text" placeholder="Full Name" class="w-full h-14 px-6 rounded-xl bg-black/20 text-white border-none outline-none font-bold text-sm" />
                <input v-model="targetForm.adminEmail" type="email" placeholder="Gmail Address" class="w-full h-14 px-6 rounded-xl bg-black/20 text-white border-none outline-none font-bold text-sm" />
                <input v-model="targetForm.adminPassword" type="password" placeholder="Access Password" class="w-full h-14 px-6 rounded-xl bg-black/20 text-white border-none outline-none font-bold text-sm" />
              </div>
            </div>
          </div>

          <div class="mt-12 flex gap-4">
            <button @click="closeModal" class="flex-1 py-5 rounded-full font-black text-xs uppercase tracking-widest text-slate-500">Dismiss</button>
            <button @click="handleAction" class="flex-1 py-5 rounded-full font-black text-xs uppercase tracking-widest bg-[#6366F1] text-white hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#6366F1]/20">
              {{ showEditModal ? 'Update Record' : 'Register Campus' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Plus, Search, MapPin, Building2, Settings, Users, ChevronRight } from 'lucide-vue-next'
import { useCampuses } from '@/composables/useCampuses.js'

const { campuses, addCampus, updateCampus } = useCampuses()
const router = useRouter()

const searchQuery = ref('')
const filterStatus = ref('all')
const showAddModal = ref(false)
const showEditModal = ref(false)
const editingCampusId = ref(null)

// Restored Logic: targetForm handles both add and edit scenarios cleanly
const targetForm = ref({
    name: '',
    location: '',
    logo: '',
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
    editingCampusId.value = null
    targetForm.value = { name: '', location: '', logo: '', plan: 'Standard', status: 'Active', adminName: '', adminEmail: '', adminPassword: '' }
}

const openEditModal = (campus) => {
    editingCampusId.value = campus.id
    targetForm.value = {
        name: campus.name,
        location: campus.location,
        logo: campus.logo,
        plan: campus.plan,
        status: campus.status,
        adminName: campus.admin?.name || '',
        adminEmail: campus.admin?.email || '',
        adminPassword: '' // Clear password for security during edit
    }
    showEditModal.value = true
}

const handleAction = () => {
    if (!targetForm.value.name || !targetForm.value.location) return

    const campusData = {
        name: targetForm.value.name,
        location: targetForm.value.location,
        logo: targetForm.value.logo || '',
        plan: targetForm.value.plan,
        status: targetForm.value.status,
        admin: {
            name: targetForm.value.adminName,
            email: targetForm.value.adminEmail,
            // Only update password if provided
            ...(targetForm.value.adminPassword ? { password: targetForm.value.adminPassword } : {})
        }
    }

    if (showEditModal.value) {
        updateCampus(editingCampusId.value, campusData)
    } else {
        addCampus(campusData)
    }
    closeModal()
}

const manageDashboard = (campus) => {
    localStorage.setItem('aura_impersonate_school_id', campus.id)
    localStorage.setItem('aura_impersonate_school_name', campus.name)
    localStorage.setItem('aura_impersonate_school_logo', campus.logo)
    router.push('/dashboard')
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.fade-enter-from, .fade-leave-to { opacity: 0; }
::-webkit-scrollbar { width: 0px; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
</style>
