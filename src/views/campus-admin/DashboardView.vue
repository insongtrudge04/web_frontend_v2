<template>
  <div class="campus-admin-dashboard-container">
    <div class="flex flex-col gap-6 px-4 md:px-10 pb-10">
      <!-- TopBar -->
      <CampusTopBar 
        :admin-name="adminName"
        :admin-initial="adminInitial"
        :unread-count="unreadCount"
        @logout="handleLogout"
      />

      <!-- Header & Search -->
      <div class="flex flex-col gap-6">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 class="text-[32px] font-black tracking-tight" style="color: var(--color-text-primary);">University Dashboard</h1>
            <p class="font-medium -mt-1" style="color: var(--color-text-muted);">Orchestrate student populations and campus government appointments.</p>
          </div>
          <div v-if="isImpersonating">
             <button @click="stopImpersonating" class="bg-black text-white px-8 py-3.5 rounded-full text-[14px] font-black flex items-center gap-2 hover:bg-zinc-800 active:scale-95 transition-all shadow-xl shadow-black/10">
               <ArrowLeft :size="18" /> Exit to System
             </button>
          </div>
        </div>

        <!-- Integrated Search (Matching Super Admin) -->
        <div class="relative max-w-2xl">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search for students, officials, or academic logs..."
            class="w-full rounded-full px-7 py-4.5 text-[15px] font-medium pr-14 outline-none shadow-sm transition-all duration-150 focus:ring-4 border"
            style="background: var(--color-card-bg); color: var(--color-text-primary); border-color: var(--color-border); --tw-ring-color: color-mix(in srgb, var(--color-primary), transparent 90%);"
          />
          <Search
            :size="20"
            class="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-40"
            style="color: var(--color-text-primary);"
          />
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard 
          v-for="stat in stats" 
          :key="stat.label"
          v-bind="stat"
        />
      </div>

      <!-- Main Layout -->
      <div class="flex flex-col lg:flex-row gap-6">
        <!-- Main Hub (Left) -->
        <div class="flex-1 flex flex-col gap-6">
          <UniversityRegistryHero 
            :name="schoolName"
            :logo="schoolLogo"
            @action-click="navigate('/admin/students')"
          />
        </div>

        <!-- Quick Ops (Right) -->
        <div class="w-full lg:w-[380px] flex flex-col gap-6">
          <OperationCard 
            v-for="op in operations" 
            :key="op.title"
            v-bind="op"
            @click="navigate(op.path)"
          />
        </div>
      </div>
    </div>

    <!-- Premium Logout Confirmation Modal -->
    <LogoutConfirmModal 
      :show="showLogoutConfirm"
      @confirm="confirmLogout"
      @cancel="showLogoutConfirm = false"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  Users, ShieldCheck, ArrowLeft, 
  Bell, Palette, Search, Activity
} from 'lucide-vue-next'
import { useAuth } from '@/composables/useAuth.js'
import { useNotifications } from '@/composables/useNotifications.js'

// Modular Components
import CampusTopBar from '@/components/dashboard/CampusTopBar.vue'
import StatCard from '@/components/dashboard/StatCard.vue'
import OperationCard from '@/components/dashboard/OperationCard.vue'
import UniversityRegistryHero from '@/components/dashboard/UniversityRegistryHero.vue'
import LogoutConfirmModal from '@/components/dashboard/LogoutConfirmModal.vue'

const router = useRouter()
const { logout } = useAuth()
const { unreadCount } = useNotifications()

const searchQuery = ref('')
const schoolId = localStorage.getItem('aura_impersonate_school_id') || '0'
const schoolName = ref(localStorage.getItem('aura_impersonate_school_name') || 'University Portal')
const schoolLogo = ref(localStorage.getItem('aura_impersonate_school_logo') || '')
const isImpersonating = computed(() => !!localStorage.getItem('aura_impersonate_school_id'))

const userProfile = JSON.parse(localStorage.getItem('aura_user') || '{}')
const adminName = userProfile.name || 'Campus Admin'
const adminInitial = adminName.charAt(0)

const operations = [
  { 
    title: 'SSG Appointment', 
    desc: 'Manage Supreme Student Government officials and their specific local permissions.', 
    path: '/admin/ssg', 
    color: '#F59E0B', 
    icon: ShieldCheck 
  },
  { 
    title: 'Student Registry', 
    desc: 'Direct access to the campus-wide student database for onboarding and filtering.', 
    path: '/admin/students', 
    color: '#6366F1', 
    icon: Users 
  },
  { 
    title: 'Branding Controls', 
    desc: 'Modify university appearance, logos, and theme isolation for the entire campus.', 
    path: '/admin/branding', 
    color: 'var(--color-primary)', 
    icon: Palette 
  },
  { 
    title: 'Account Security', 
    desc: 'Update your administrative login credentials and recovery gmail address.', 
    path: '/admin/security', 
    color: '#10B981', 
    icon: ShieldCheck 
  }
]

const stats = computed(() => {
  const savedStudents = localStorage.getItem(`aura_students_${schoolId}`)
  let studentCount = 0
  try { studentCount = savedStudents ? JSON.parse(savedStudents).length : 0 } catch (e) {}

  const savedSSG = localStorage.getItem(`aura_ssg_members_${schoolId}`)
  let ssgCount = 0
  try { ssgCount = savedSSG ? JSON.parse(savedSSG).length : 0 } catch (e) {}

  return [
    { label: 'Enrolled Students', value: studentCount.toLocaleString(), icon: Users, color: 'var(--color-primary)' },
    { label: 'Active Officials', value: ssgCount.toString(), icon: ShieldCheck, color: '#F59E0B' },
    { label: 'System Uptime', value: '99.9%', icon: Activity, color: '#10B981' },
    { label: 'Pending Logs', value: '24', icon: Bell, color: '#EF4444' },
  ]
})

function navigate(path) {
  router.push(path)
}

const showLogoutConfirm = ref(false)
function handleLogout() {
  showLogoutConfirm.value = true
}

function confirmLogout() {
  logout()
}

function stopImpersonating() {
  localStorage.removeItem('aura_impersonate_school_id')
  localStorage.removeItem('aura_impersonate_school_name')
  localStorage.removeItem('aura_impersonate_school_logo')
  router.push('/super-admin/campuses')
}
</script>

<style scoped>
/* Scoped styles can be minimal now as most logic is in components */
</style>

