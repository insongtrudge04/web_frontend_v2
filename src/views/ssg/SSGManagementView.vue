<template>
  <div class="min-h-screen pb-20 px-6 md:px-12 pt-10" style="background: var(--color-bg);">
    <!-- Minimal Header -->
    <div class="mb-14 flex items-center justify-between">
      <div>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Governance</span>
          <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">• SSG 2024-2025</span>
        </div>
        <h1 class="text-[42px] font-black tracking-tight leading-none" style="color: var(--color-text-primary);">SSG Oversight</h1>
      </div>

      <div class="flex items-center gap-4">
        <button 
          @click="showNotifications = !showNotifications"
          class="w-12 h-12 rounded-full flex items-center justify-center transition-all bg-white/5 border border-white/5 hover:bg-white/10 relative"
        >
          <Bell :size="20" :style="{ color: unreadCount > 0 ? 'var(--color-primary)' : 'var(--color-text-muted)' }" />
          <div v-if="unreadCount > 0" class="absolute top-3.5 right-3.5 w-1.5 h-1.5 bg-red-500 rounded-full"></div>
        </button>
      </div>
    </div>

    <!-- Minimalist Tab Nav -->
    <div class="flex items-center gap-8 mb-12 border-b" style="border-color: var(--color-border);">
      <button 
        v-for="tab in ['members', 'roles']" 
        :key="tab"
        @click="activeTab = tab"
        class="pb-4 relative transition-all duration-300"
      >
        <span 
          class="text-sm font-black uppercase tracking-[2px] transition-colors"
          :class="activeTab === tab ? 'text-[var(--color-primary)]' : 'text-zinc-500'"
        >
          {{ tab === 'roles' ? 'Roles & Permissions' : 'Council Members' }}
        </span>
        <div 
          v-if="activeTab === tab"
          class="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-primary)] rounded-full"
        ></div>
      </button>
    </div>

    <!-- Content Area -->
    <div class="max-w-7xl mx-auto">
      <Transition name="page-slide" mode="out-in">
        <!-- Members View -->
        <div v-if="activeTab === 'members'" key="members" class="space-y-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xs font-black uppercase tracking-[3px] text-zinc-500">Active Officials ({{ members.length }})</h2>
            <button @click="showAssignModal = true" class="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-xs font-black hover:scale-105 transition-all shadow-xl shadow-black/20">
              <Plus :size="16" /> Appoint Official
            </button>
          </div>

          <div class="grid grid-cols-1 gap-3">
             <div v-if="members.length === 0" class="py-24 text-center border-2 border-dashed rounded-[40px]" style="border-color: var(--color-border);">
                <Users :size="48" class="mx-auto opacity-10 mb-4" />
                <p class="font-bold text-zinc-500">No officials appointed for this campus.</p>
             </div>
             
             <div 
               v-for="member in members" 
               :key="member.id"
               class="group w-full p-5 rounded-[28px] border bg-white/5 border-white/5 flex items-center justify-between transition-all hover:bg-white/[0.08]"
               style="background: var(--color-card-bg); border-color: var(--color-border);"
             >
                <div class="flex items-center gap-5">
                   <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-indigo-600/5 flex items-center justify-center text-indigo-400 font-black text-xl border border-indigo-500/10">
                      {{ member.first_name?.charAt(0) }}
                   </div>
                   <div>
                      <h3 class="font-black text-lg leading-tight" style="color: var(--color-text-primary);">{{ member.first_name }} {{ member.last_name }}</h3>
                      <div class="flex items-center gap-3 mt-1">
                         <span class="text-[10px] font-black uppercase tracking-widest text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-2 py-0.5 rounded">{{ getRoleName(member.role_id) }}</span>
                         <span class="text-[10px] font-bold text-zinc-500">{{ member.email }}</span>
                      </div>
                   </div>
                </div>
                
                <div class="flex items-center gap-6">
                   <div class="hidden md:flex flex-col items-end">
                      <span class="text-[9px] font-black text-zinc-500 uppercase tracking-widest leading-none mb-1">Status</span>
                      <span class="text-xs font-bold text-emerald-500">Academic Active</span>
                   </div>
                   <button class="p-3 rounded-full hover:bg-red-500/10 text-zinc-500 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                      <Trash2 :size="18" />
                   </button>
                </div>
             </div>
          </div>
        </div>

        <!-- Roles View -->
        <div v-else key="roles" class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div v-for="role in roles" :key="role.id" class="p-8 rounded-[40px] border shadow-sm relative overflow-hidden group" style="background: var(--color-card-bg); border-color: var(--color-border);">
            <div class="absolute -right-20 -top-20 w-64 h-64 bg-[var(--color-primary)]/5 rounded-full blur-3xl"></div>
            
            <div class="flex justify-between items-start relative z-10 mb-8">
              <div>
                 <h3 class="text-2xl font-black mb-1" style="color: var(--color-text-primary);">{{ role.name }}</h3>
                 <p class="text-[11px] font-bold text-zinc-500 uppercase tracking-widest border-l-2 border-indigo-500 pl-3 ml-1 mt-2">Access Privileges</p>
              </div>
              <div class="p-3 rounded-2xl bg-zinc-500/5 text-zinc-400">
                <Shield :size="20" />
              </div>
            </div>
            
            <div class="space-y-4 relative z-10">
              <div v-for="perm in availablePermissions" :key="perm.id" 
                class="flex items-center justify-between py-4 border-b border-transparent hover:border-white/5 transition-all"
              >
                <div>
                  <span class="text-[13px] font-bold" style="color: var(--color-text-primary);">{{ perm.label }}</span>
                  <p class="text-[10px] font-medium text-zinc-500 mt-0.5">{{ perm.desc }}</p>
                </div>
                <button 
                  @click="togglePermission(role, perm.id)"
                  class="w-11 h-6 rounded-full relative transition-all duration-300 flex items-center px-1"
                  :class="role.permissions?.includes(perm.id) ? 'bg-[var(--color-primary)]' : 'bg-zinc-800'"
                >
                  <div class="w-4 h-4 rounded-full bg-white transition-all duration-300" :style="{ transform: role.permissions?.includes(perm.id) ? 'translateX(20px)' : 'translateX(0)' }"></div>
                </button>
              </div>
            </div>
          </div>
          
          <button @click="showAddRoleModal = true" class="p-8 rounded-[40px] border-2 border-dashed border-white/5 flex flex-col items-center justify-center gap-4 hover:border-indigo-500/20 hover:bg-indigo-500/5 transition-all group group cursor-pointer h-full min-h-[300px]">
            <div class="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-zinc-500 group-hover:text-indigo-500 transition-all">
              <Plus :size="24" />
            </div>
            <p class="text-xs font-black uppercase tracking-widest text-zinc-500 group-hover:text-white">Create Custom Role</p>
          </button>
        </div>
      </Transition>
    </div>

    <!-- Modals -->
    <Transition name="fade">
      <div v-if="showAssignModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/80 backdrop-blur-xl" @click="showAssignModal = false"></div>
        <div class="relative w-full max-w-lg p-12 rounded-[48px] border shadow-2xl overflow-y-auto max-h-[90vh]" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div class="mb-10 text-center">
            <h2 class="text-3xl font-black mb-2" style="color: var(--color-text-primary);">Appoint Official</h2>
            <p class="text-sm font-bold text-zinc-500">Enter student details to delegate authority.</p>
          </div>
          
          <div class="grid grid-cols-1 gap-6">
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">First Name</label>
                <input v-model="assignment.first_name" type="text" placeholder="John" class="w-full h-14 px-6 rounded-2xl border-none outline-none font-bold" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Last Name</label>
                <input v-model="assignment.last_name" type="text" placeholder="Doe" class="w-full h-14 px-6 rounded-2xl border-none outline-none font-bold" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
              </div>
            </div>
            <div class="space-y-2">
               <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Institutional Email</label>
               <input v-model="assignment.email" type="email" placeholder="official@university.edu" class="w-full h-14 px-6 rounded-2xl border-none outline-none font-bold" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
            </div>
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Assigned Council Role</label>
              <select v-model="assignment.role_id" class="w-full h-14 px-6 rounded-2xl border-none outline-none font-bold appearance-none" style="background: var(--color-input-bg); color: var(--color-text-primary);">
                <option value="" disabled>Choose role...</option>
                <option v-for="role in roles" :key="role.id" :value="role.id">{{ role.name }}</option>
              </select>
            </div>
          </div>

          <div class="mt-12 flex gap-4">
            <button @click="showAssignModal = false" class="flex-1 py-4.5 rounded-full font-black text-xs uppercase tracking-widest border border-white/5 text-zinc-500">Cancel</button>
            <button @click="handleAssign" class="flex-1 py-4.5 rounded-full font-black text-xs uppercase tracking-widest bg-white text-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/10">Appoint Council</button>
          </div>
        </div>
      </div>
    </Transition>

    <Transition name="fade">
       <div v-if="showAddRoleModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-black/80 backdrop-blur-xl" @click="showAddRoleModal = false"></div>
          <div class="relative w-full max-w-sm p-12 rounded-[48px] border shadow-2xl" style="background: var(--color-card-bg); border-color: var(--color-border);">
             <h2 class="text-2xl font-black mb-2 text-center" style="color: var(--color-text-primary);">New Role</h2>
             <p class="text-xs font-bold text-zinc-500 text-center mb-8">Define a new functional position.</p>
             <input v-model="newRole.name" type="text" placeholder="e.g. Technical Director" class="w-full h-14 px-6 rounded-2xl border-none outline-none font-bold mb-10" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
             <div class="flex gap-4">
                <button @click="showAddRoleModal = false" class="flex-1 py-4 rounded-full font-bold text-zinc-500">Back</button>
                <button @click="handleAddRole" class="flex-1 py-4 rounded-full font-black bg-indigo-500 text-white">Create</button>
             </div>
          </div>
       </div>
    </Transition>
    
    <NotificationsPanel v-if="showNotifications" @close="showNotifications = false" />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { 
  Shield, Users, UserPlus, Search, 
  Trash2, Bell, Plus, Edit, ChevronRight
} from 'lucide-vue-next'
import NotificationsPanel from '@/components/notifications/NotificationsPanel.vue'
import { useNotifications } from '@/composables/useNotifications.js'
import { useSSG } from '@/composables/useSSG.js'

const { roles, members, getRoles, getMembers, assignMember, updateRole, addRole } = useSSG()

const schoolId = localStorage.getItem('aura_impersonate_school_id') || '0'
const activeTab = ref('members')
const showAssignModal = ref(false)
const showAddRoleModal = ref(false)
const showNotifications = ref(false)
const { unreadCount } = useNotifications()

const newRole = reactive({ name: '' })

const availablePermissions = [
  { id: 'create_event', label: 'Event Creation', desc: 'Allows member to submit new event proposals.' },
  { id: 'approve_event', label: 'Board Approval', desc: 'Allows member to review and approve events.' },
  { id: 'post_announcement', label: 'Public Broadcast', desc: 'Allows member to send global notifications.' }
]

const assignment = reactive({
  first_name: '',
  last_name: '',
  email: '',
  role_id: ''
})

async function togglePermission(role, permId) {
  let perms = [...(role.permissions || [])]
  if (perms.includes(permId)) {
    perms = perms.filter(p => p !== permId)
  } else {
    perms.push(permId)
  }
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

async function handleAssign() {
  if (!assignment.first_name || !assignment.last_name || !assignment.email || !assignment.role_id) return
  
  const yearCur = new Date().getFullYear()
  const random = Math.floor(1000 + Math.random() * 9000)
  const student_id = `${schoolId}-${yearCur}-${random}`
  const ssg_id = `SSG-${schoolId}-${yearCur}-${random}`
  const password = `${assignment.last_name.toLowerCase()}SSG123`
  const school_year = `${yearCur}-${yearCur + 1}`

  const memberData = {
    ...assignment,
    password,
    ssg_id, 
    school_year,
    school_id: parseInt(schoolId)
  }

  await assignMember(memberData)

  // Register in central student list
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

  showAssignModal.value = false
  // Reset
  Object.assign(assignment, { first_name: '', last_name: '', email: '', role_id: '' })
}

onMounted(async () => {
  await getRoles()
  await getMembers()
})
</script>

<style scoped>
.page-slide-enter-active, .page-slide-leave-active { transition: all 0.3s ease; }
.page-slide-enter-from { opacity: 0; transform: translateX(10px); }
.page-slide-leave-to { opacity: 0; transform: translateX(-10px); }

.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

::-webkit-scrollbar { width: 0px; }
</style>
