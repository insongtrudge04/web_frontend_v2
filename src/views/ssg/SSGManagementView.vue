<template>
  <div class="min-h-screen pb-20 px-6 md:px-12 pt-10" style="background: var(--color-bg);">
    <!-- Minimal Header -->
    <div class="mb-14 flex items-center justify-between">
      <div>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border" :style="{ color: 'var(--color-primary)', backgroundColor: 'color-mix(in srgb, var(--color-primary), transparent 90%)', borderColor: 'color-mix(in srgb, var(--color-primary), transparent 80%)' }">Governance</span>
          <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">• Council Oversight Hub</span>
        </div>
        <h1 class="text-[42px] font-black tracking-tight leading-none" style="color: var(--color-text-primary);">SSG Management</h1>
      </div>

      <div class="flex items-center gap-4">
        <button 
          @click="showNotifications = !showNotifications"
          class="w-12 h-12 rounded-full flex items-center justify-center transition-all bg-white/5 border border-white/5 hover:bg-white/10 relative"
        >
          <Bell :size="18" :style="{ color: unreadCount > 0 ? 'var(--color-primary)' : 'var(--color-text-muted)' }" />
          <div v-if="unreadCount > 0" class="absolute top-3.5 right-3.5 w-1.5 h-1.5 bg-red-500 rounded-full"></div>
        </button>
      </div>
    </div>

    <!-- Tiered Navigation -->
    <div class="flex items-center gap-10 mb-16 border-b" style="border-color: var(--color-border);">
      <button 
        v-for="tab in ['members', 'roles']" 
        :key="tab"
        @click="activeTab = tab"
        class="pb-5 relative transition-all duration-300"
      >
        <span 
          class="text-xs font-black uppercase tracking-[0.2em] transition-colors"
          :class="activeTab === tab ? '' : 'text-zinc-500'"
          :style="activeTab === tab ? { color: 'var(--color-primary)' } : {}"
        >
          {{ tab === 'roles' ? 'Roles & Permissions' : 'Council Members' }}
        </span>
        <div 
          v-if="activeTab === tab"
          class="absolute bottom-0 left-0 right-0 h-1 rounded-full"
          :style="{ backgroundColor: 'var(--color-primary)', boxShadow: '0 0 10px var(--color-primary)' }"
        ></div>
      </button>
    </div>

    <!-- Content Area -->
    <div class="max-w-7xl mx-auto">
      <Transition name="page-slide" mode="out-in">
        <!-- Members View -->
        <div v-if="activeTab === 'members'" key="members" class="space-y-8">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Appointed Officials ({{ members.length }})</h2>
            <button @click="showAssignModal = true" class="flex items-center gap-3 bg-[#0F172A] text-white px-8 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20">
              <Plus :size="16" /> Appoint Official
            </button>
          </div>

          <div class="grid grid-cols-1 gap-4">
             <div v-if="members.length === 0" class="py-32 text-center border-2 border-dashed rounded-[56px] bg-white/[0.02]" style="border-color: var(--color-border);">
                <Users :size="48" class="mx-auto opacity-10 mb-6" />
                <p class="font-black text-sm text-zinc-500 uppercase tracking-widest">No council members found for this sector.</p>
             </div>
             
             <div 
               v-for="member in members" 
               :key="member.id"
               class="group p-6 rounded-[32px] border bg-white/5 border-white/5 flex items-center justify-between transition-all hover:bg-white/[0.08]"
               style="background: var(--color-card-bg); border-color: var(--color-border);"
             >
                <div class="flex items-center gap-6">
                   <div class="w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl border border-white/5 shadow-inner" :style="{ color: 'var(--color-primary)', backgroundColor: 'color-mix(in srgb, var(--color-primary), transparent 90%)' }">
                      {{ member.first_name?.charAt(0) }}
                   </div>
                   <div>
                      <h3 class="font-black text-xl leading-tight mb-1" style="color: var(--color-text-primary);">{{ member.first_name }} {{ member.last_name }}</h3>
                      <div class="flex items-center gap-4">
                         <span class="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border" :style="{ color: 'var(--color-primary)', backgroundColor: 'color-mix(in srgb, var(--color-primary), transparent 90%)', borderColor: 'color-mix(in srgb, var(--color-primary), transparent 80%)' }">{{ getRoleName(member.role_id) }}</span>
                         <span class="text-[11px] font-bold text-zinc-500">{{ member.email }}</span>
                      </div>
                   </div>
                </div>
                
                <div class="flex items-center gap-3">
                   <div class="hidden md:flex flex-col items-end mr-2">
                       <span class="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">Status</span>
                       <span class="text-xs font-black text-emerald-500 uppercase tracking-tighter">Verified Official</span>
                   </div>
                   <button 
                    @click="openEditModal(member)"
                    class="w-10 h-10 rounded-xl bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100 flex items-center justify-center"
                   >
                      <Edit3 :size="16" />
                   </button>
                   <button 
                    @click="handleDeleteMember(member)"
                    class="w-10 h-10 rounded-xl bg-red-500/5 text-red-500 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 flex items-center justify-center"
                   >
                      <Trash2 :size="16" />
                   </button>
                </div>
             </div>
          </div>
        </div>

        <!-- Roles View -->
        <div v-else key="roles" class="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div v-for="role in roles" :key="role.id" class="p-10 rounded-[56px] border shadow-sm relative overflow-hidden group min-h-[400px] flex flex-col" style="background: var(--color-card-bg); border-color: var(--color-border);">
            <div class="absolute -right-24 -top-24 w-64 h-64 rounded-full blur-3xl group-hover:opacity-20 transition-all duration-700" :style="{ backgroundColor: 'var(--color-primary)', opacity: 0.05 }"></div>
            
            <div class="flex justify-between items-start relative z-10 mb-10">
              <div>
                 <h3 class="text-3xl font-black mb-1 capitalize" style="color: var(--color-text-primary);">{{ role.name }}</h3>
                 <p class="text-[10px] font-black uppercase tracking-[0.2em] mt-3" :style="{ color: 'var(--color-primary)' }">Governance Access Node</p>
              </div>
              <div class="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-zinc-500">
                <Shield :size="24" />
              </div>
            </div>
            
            <div class="space-y-4 relative z-10 flex-grow">
              <div v-for="perm in availablePermissions" :key="perm.id" 
                class="flex items-center justify-between py-5 border-b border-white/0 hover:border-white/5 transition-all group/perm"
              >
                <div>
                  <span class="text-[14px] font-black transition-colors" :style="{ color: 'var(--color-text-primary)' }">{{ perm.label }}</span>
                  <p class="text-[10px] font-bold text-zinc-500 mt-1 max-w-[240px]">{{ perm.desc }}</p>
                </div>
                <button 
                  @click="togglePermission(role, perm.id)"
                  class="w-11 h-6 rounded-full relative transition-all duration-500 flex items-center px-1"
                  :class="role.permissions?.includes(perm.id) ? '' : 'bg-white/10'"
                  :style="role.permissions?.includes(perm.id) ? { backgroundColor: 'var(--color-primary)' } : {}"
                >
                  <div class="w-4 h-4 rounded-full bg-white transition-all duration-500 shadow-sm" :style="{ transform: role.permissions?.includes(perm.id) ? 'translateX(20px)' : 'translateX(0)' }"></div>
                </button>
              </div>
            </div>
          </div>
          
          <button @click="showAddRoleModal = true" class="p-12 rounded-[56px] border-2 border-dashed border-white/5 flex flex-col items-center justify-center gap-6 hover:bg-white/5 transition-all group h-full min-h-[400px]" :style="{ borderColor: 'color-mix(in srgb, var(--color-primary), transparent 80%)' }">
            <div class="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center text-zinc-500 group-hover:scale-110 transition-all shadow-inner" :style="{ color: 'var(--color-primary)' }">
              <Plus :size="32" />
            </div>
            <div class="text-center">
              <p class="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 group-hover:text-white">Define Customs</p>
              <p class="text-[10px] font-bold text-zinc-600 mt-1">Create specialized role parameters.</p>
            </div>
          </button>
        </div>
      </Transition>
    </div>

    <!-- Appoint/Edit Modal -->
    <Transition name="fade">
      <div v-if="showAssignModal || showEditModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/95 backdrop-blur-xl" @click="closeMemberModal"></div>
        <div class="relative w-full max-w-2xl p-14 rounded-[56px] border shadow-2xl overflow-y-auto max-h-[90vh] space-y-12" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div>
            <h2 class="text-4xl font-black mb-3" style="color: var(--color-text-primary);">{{ showEditModal ? 'Update Official' : 'Appoint Official' }}</h2>
            <p class="text-sm font-bold text-zinc-500">{{ showEditModal ? 'Modify the credentials and role of this official.' : 'Onboard a student into the institutional council.' }}</p>
          </div>
          
          <div class="grid grid-cols-1 gap-8">
            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Legal First Name</label>
                <input 
                  v-model="assignment.first_name" 
                  type="text" 
                  placeholder="e.g. Juan" 
                  class="w-full h-16 px-8 rounded-2xl bg-white/5 border border-white/10 outline-none font-bold text-lg focus:ring-4 focus:ring-indigo-500/20 transition-all" 
                  style="color: var(--color-text-primary); background-color: var(--color-input-bg);" 
                />
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Legal Last Name</label>
                <input 
                  v-model="assignment.last_name" 
                  type="text" 
                  placeholder="e.g. Dela Cruz" 
                  class="w-full h-16 px-8 rounded-2xl bg-white/5 border border-white/10 outline-none font-bold text-lg focus:ring-4 focus:ring-indigo-500/20 transition-all" 
                  style="color: var(--color-text-primary); background-color: var(--color-input-bg);" 
                />
              </div>
            </div>
            
            <div class="space-y-3">
               <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Institutional Email</label>
               <input 
                v-model="assignment.email" 
                type="email" 
                placeholder="official@university.edu" 
                class="w-full h-16 px-8 rounded-2xl bg-white/5 border border-white/10 outline-none font-bold text-lg focus:ring-4 focus:ring-indigo-500/20 transition-all" 
                style="color: var(--color-text-primary); background-color: var(--color-input-bg);" 
               />
            </div>
            
            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Council Designation</label>
                <select 
                  v-model="assignment.role_id" 
                  class="w-full h-16 px-8 rounded-2xl bg-white/10 border border-white/10 outline-none font-black text-lg appearance-none cursor-pointer" 
                  style="color: var(--color-text-primary); background-color: var(--color-input-bg);"
                >
                  <option value="" disabled class="bg-zinc-900">Select...</option>
                  <option v-for="role in roles" :key="role.id" :value="role.id" class="bg-zinc-900">{{ role.name }}</option>
                </select>
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Access Password</label>
                <input 
                  v-model="assignment.password" 
                  type="text" 
                  placeholder="Create password" 
                  class="w-full h-16 px-8 rounded-2xl bg-white/5 border border-white/10 outline-none font-bold text-lg focus:ring-4 focus:ring-indigo-500/20 transition-all text-center" 
                  style="color: var(--color-text-primary); background-color: var(--color-input-bg);" 
                />
              </div>
            </div>
          </div>

          <div class="flex gap-4">
            <button @click="closeMemberModal" class="flex-1 py-5 rounded-full font-black text-xs uppercase tracking-widest text-zinc-500 hover:text-white transition-all">Abort</button>
            <button @click="handleMemberAction" class="flex-1 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] text-white hover:scale-105 active:scale-95 transition-all shadow-xl" :style="{ backgroundColor: 'var(--color-primary)', boxShadow: '0 10px 15px -3px var(--color-primary)' }">
              {{ showEditModal ? 'Save Changes' : 'Appoint Council' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Simple Add Role Modal -->
    <Transition name="fade">
       <div v-if="showAddRoleModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-black/90 backdrop-blur-xl" @click="showAddRoleModal = false"></div>
          <div class="relative w-full max-w-sm p-12 rounded-[56px] border border-white/5 shadow-2xl space-y-10" style="background: var(--color-card-bg);">
             <div class="text-center">
                <h2 class="text-2xl font-black mb-1 capitalize" style="color: var(--color-text-primary);">Create Role</h2>
                <p class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">New Functional Node</p>
             </div>
             <input v-model="newRole.name" type="text" placeholder="e.g. Media Officer" class="w-full h-16 px-8 rounded-2xl bg-white/5 border-none outline-none font-bold text-center text-lg" style="color: var(--color-text-primary);" />
             <div class="flex gap-4">
                <button @click="showAddRoleModal = false" class="flex-1 py-4.5 rounded-full font-bold text-zinc-500">Back</button>
                <button @click="handleAddRole" class="flex-1 py-4.5 rounded-full font-black text-white shadow-lg" :style="{ backgroundColor: 'var(--color-primary)', boxShadow: '0 10px 15px -3px var(--color-primary)' }">Initialize</button>
             </div>
          </div>
       </div>
    </Transition>
    
    <NotificationsPanel v-if="showNotifications" @close="showNotifications = false" />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { 
  Shield, Users, Bell, Plus, Trash2, Edit3
} from 'lucide-vue-next'
import NotificationsPanel from '@/components/notifications/NotificationsPanel.vue'
import { useNotifications } from '@/composables/useNotifications.js'
import { useSSG } from '@/composables/useSSG.js'

const { roles, members, getRoles, getMembers, assignMember, updateMember, removeMember, updateRole, addRole } = useSSG()

const schoolId = localStorage.getItem('aura_impersonate_school_id') || '0'
const activeTab = ref('members')
const showAssignModal = ref(false)
const showEditModal = ref(false)
const editingMemberId = ref(null)
const showAddRoleModal = ref(false)
const showNotifications = ref(false)
const { unreadCount } = useNotifications()

const newRole = reactive({ name: '' })

const availablePermissions = [
  { id: 'create_event', label: 'Event Creation', desc: 'Allows member to submit new event proposals to the board.' },
  { id: 'approve_event', label: 'Board Approval', desc: 'Full authority to review and approve submitted campus events.' },
  { id: 'post_announcement', label: 'Council Broadcast', desc: 'Send high-priority notifications to the entire campus student body.' }
]

const assignment = reactive({
  first_name: '',
  last_name: '',
  email: '',
  role_id: '',
  password: ''
})

async function togglePermission(role, permId) {
  let perms = [...(role.permissions || [])]
  perms = perms.includes(permId) ? perms.filter(p => p !== permId) : [...perms, permId]
  await updateRole(role.id, { permissions: perms })
}

async function handleAddRole() {
  if (!newRole.name) return
  await addRole({ name: newRole.name })
  newRole.name = ''
  showAddRoleModal.value = false
}

function getRoleName(id) {
  return roles.value.find(r => r.id === id)?.name || 'Member'
}


function openEditModal(member) {
  editingMemberId.value = member.id
  Object.assign(assignment, {
    first_name: member.first_name,
    last_name: member.last_name,
    email: member.email,
    role_id: member.role_id,
    password: member.password || ''
  })
  showEditModal.value = true
}

function closeMemberModal() {
  showAssignModal.value = false
  showEditModal.value = false
  editingMemberId.value = null
  Object.assign(assignment, { first_name: '', last_name: '', email: '', role_id: '', password: '' })
}

async function handleMemberAction() {
  if (!assignment.first_name || !assignment.last_name || !assignment.email || !assignment.role_id) return
  
  const yearCur = new Date().getFullYear()
  const random = Math.floor(1000 + Math.random() * 9000)
  const student_id = `${schoolId}-${yearCur}-${random}`
  const ssg_id = `SSG-${schoolId}-${yearCur}-${random}`
  // Generate fallback if not provided
  const generatedPassword = assignment.password || `${assignment.last_name.toLowerCase()}SSG123`
  const school_year = `${yearCur}-${yearCur + 1}`

  if (showEditModal.value) {
    const memberData = {
      ...assignment,
      school_id: parseInt(schoolId)
    }
    // Update existing member in useSSG state
    await updateMember(editingMemberId.value, memberData)
    
    // Sync with global students storage
    const savedStudentsStr = localStorage.getItem(`aura_students_${schoolId}`)
    if (savedStudentsStr) {
        let students = JSON.parse(savedStudentsStr)
        const idx = students.findIndex(s => s.email === memberData.email)
        if (idx !== -1) {
            students[idx] = { ...students[idx], ...assignment, ssg_role_id: assignment.role_id }
            localStorage.setItem(`aura_students_${schoolId}`, JSON.stringify(students))
        }
    }
  } else {
    // Appoint new member
    const memberData = {
      ...assignment,
      password: generatedPassword,
      ssg_id, 
      school_year,
      school_id: parseInt(schoolId)
    }
    await assignMember(memberData)

    const savedStudentsStr = localStorage.getItem(`aura_students_${schoolId}`)
    let students = []
    try { students = savedStudentsStr ? JSON.parse(savedStudentsStr) : [] } catch(e) {}
    
    students.push({
      id: Date.now(),
      ...assignment,
      password,
      student_id,
      ssg_id,
      status: 'active',
      roles: [{ role: { id: 4, name: 'student' } }, { role: { id: 5, name: 'ssg' } }],
      ssg_role_id: assignment.role_id
    })
    localStorage.setItem(`aura_students_${schoolId}`, JSON.stringify(students))
  }

  closeMemberModal()
}

async function handleDeleteMember(member) {
  if (confirm(`Are you sure you want to remove ${member.first_name} from the council?`)) {
    await removeMember(member.id)
    
    // Also remove SSG role/status from student record if needed
    const savedStudentsStr = localStorage.getItem(`aura_students_${schoolId}`)
    if (savedStudentsStr) {
        let students = JSON.parse(savedStudentsStr)
        const idx = students.findIndex(s => s.email === member.email)
        if (idx !== -1) {
            // Remove ssg role, keep student role
            students[idx].roles = (students[idx].roles || []).filter(r => r.role.name !== 'ssg')
            delete students[idx].ssg_id
            delete students[idx].ssg_role_id
            localStorage.setItem(`aura_students_${schoolId}`, JSON.stringify(students))
        }
    }
  }
}

onMounted(async () => {
  await getRoles()
  await getMembers()
})
</script>

<style scoped>
.page-slide-enter-active, .page-slide-leave-active { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.page-slide-enter-from { opacity: 0; transform: translateY(10px); }
.page-slide-leave-to { opacity: 0; transform: translateY(-10px); }

.fade-enter-active, .fade-leave-active { transition: opacity 0.6s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

::-webkit-scrollbar { width: 0px; }
input::placeholder { color: rgba(150, 150, 150, 0.4); font-weight: 500; }
</style>
