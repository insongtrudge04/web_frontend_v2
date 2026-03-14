<template>
  <div class="campus-admin-dashboard-container">
    <div class="flex flex-col gap-6 px-4 md:px-10 pb-10">
      <!-- TopBar -->
      <div class="flex items-center justify-between py-6">
        <div class="flex items-center gap-4 rounded-full px-5 py-2.5 shadow-sm border group cursor-pointer relative overflow-hidden transition-all duration-300 hover:pr-4" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div class="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0" style="background: var(--color-primary);">
            {{ adminInitial }}
          </div>
          <div class="flex flex-col mr-4 group-hover:mr-10 transition-all duration-300">
            <span class="text-[11px] font-bold uppercase tracking-wider leading-none mb-1" style="color: var(--color-text-muted);">Campus Oversight</span>
            <span class="text-[15px] font-extrabold leading-none whitespace-nowrap" style="color: var(--color-text-primary);">{{ adminName }}</span>
          </div>
          
          <button 
            @click.stop="handleLogout"
            class="absolute right-0 top-0 bottom-0 px-5 bg-red-500 text-white translate-x-full group-hover:translate-x-0 transition-transform duration-300 flex items-center justify-center gap-2"
          >
            <LogOut :size="18" stroke-width="2.5" />
            <span class="text-[12px] font-black uppercase tracking-tighter">Exit</span>
          </button>
        </div>

        <div class="flex items-center gap-3">
          <button class="w-11 h-11 rounded-full shadow-sm border flex items-center justify-center transition-colors relative" style="background: var(--color-card-bg); border-color: var(--color-border);">
            <Bell :size="20" style="color: var(--color-text-secondary);" />
            <span v-if="unreadCount > 0" class="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button 
            @click="toggleDarkMode"
            class="w-11 h-11 rounded-full shadow-sm border flex items-center justify-center transition-colors"
            style="background: var(--color-card-bg); border-color: var(--color-border);"
          >
            <Moon :size="20" :class="isDarkMode ? 'text-[#6366F1]' : ''" :style="!isDarkMode ? 'color: var(--color-text-secondary)' : ''" />
          </button>
        </div>
      </div>

      <!-- Page Title -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 class="text-[32px] font-black tracking-tight" style="color: var(--color-text-primary);">{{ schoolName }} Dashboard</h1>
          <p class="font-medium -mt-1" style="color: var(--color-text-muted);">Manage student populations and SSG appointments for your institution.</p>
        </div>
        <div v-if="isImpersonating" class="flex">
           <button @click="stopImpersonating" class="px-6 py-2.5 bg-indigo-500/10 text-indigo-500 rounded-full font-black text-xs hover:bg-indigo-500/20 transition-all flex items-center gap-2">
             <ArrowLeft :size="14" /> Return to Super Admin
           </button>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
        <div v-for="stat in stats" :key="stat.label" class="p-8 rounded-[40px] shadow-sm border flex flex-col gap-6 transition-all hover:scale-[1.01]" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div class="flex items-center justify-between">
            <div class="w-14 h-14 rounded-3xl flex items-center justify-center shadow-lg shadow-black/5" :style="{ backgroundColor: stat.color + '15' }">
              <component :is="stat.icon" :size="28" :style="{ color: stat.color }" />
            </div>
            <div class="flex flex-col items-end">
              <span class="text-[10px] font-black uppercase tracking-widest leading-none mb-1" style="color: var(--color-text-muted);">Status</span>
              <span class="text-xs font-black text-emerald-500 uppercase">Optimized</span>
            </div>
          </div>
          <div>
            <p class="text-[13px] font-bold uppercase tracking-widest mb-1" style="color: var(--color-text-muted);">{{ stat.label }}</p>
            <div class="flex items-end gap-3">
              <h3 class="text-4xl font-black leading-none" style="color: var(--color-text-primary);">{{ stat.value }}</h3>
              <div class="flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full mb-1">
                <TrendingUp :size="10" class="text-emerald-500" />
                <span class="text-[10px] font-black text-emerald-500">Normal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content Layout -->
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Campus Banner (Left) -->
        <div class="flex-1">
          <div class="bg-black rounded-[48px] p-10 relative overflow-hidden group shadow-2xl shadow-indigo-500/10 min-h-[300px] flex flex-col justify-between">
            <!-- Background Image/Pattern -->
            <div class="absolute inset-0 opacity-20 pointer-events-none group-hover:scale-105 transition-transform duration-1000">
               <img :src="schoolLogo" class="w-full h-full object-cover blur-sm" alt="" />
            </div>
            <div class="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/40 to-transparent"></div>
            
            <div class="relative z-10">
              <span class="bg-white/10 text-white px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest border border-white/20 backdrop-blur-sm">Institutional Profile</span>
              <h2 class="text-5xl font-black text-white mt-6 leading-tight max-w-md">{{ schoolName }}</h2>
            </div>
            
            <div class="relative z-10 flex items-center gap-4 mt-8">
              <button @click="navigate('/admin/students')" class="bg-white text-black px-10 py-4 rounded-full text-[15px] font-black flex items-center gap-3 hover:bg-zinc-200 active:scale-95 transition-all shadow-xl shadow-white/10">
                Register Students <ArrowRight :size="20" />
              </button>
              <div class="h-14 w-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md">
                 <Building2 class="text-white" :size="24" />
              </div>
            </div>
          </div>
        </div>

        <!-- Role Separation & Quick Links (Right) -->
        <div class="w-full lg:w-[400px] flex flex-col gap-6">
            <h3 class="text-xs font-black uppercase tracking-widest ml-4 mb-2" style="color: var(--color-text-muted);">Privileged Operations</h3>
            
            <div 
              @click="navigate('/admin/ssg')"
              class="p-8 rounded-[40px] border cursor-pointer group transition-all duration-300 hover:scale-[1.02] relative overflow-hidden shadow-sm"
              style="background: var(--color-card-bg); border-color: var(--color-border);"
            >
              <div class="absolute -right-10 -top-10 w-32 h-32 bg-amber-500 opacity-[0.03] rounded-full blur-2xl group-hover:opacity-[0.1] transition-all duration-500"></div>
              
              <div class="flex flex-col gap-4">
                <div class="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
                  <ShieldCheck :size="24" />
                </div>
                <div>
                  <h3 class="text-xl font-black" style="color: var(--color-text-primary);">SSG Appointment</h3>
                  <p class="text-sm font-bold opacity-60" style="color: var(--color-text-muted);">Manage your Supreme Student Government officials and their permissions.</p>
                </div>
                <div class="flex items-center gap-2 text-amber-500 font-black text-xs uppercase tracking-widest mt-2">
                  Appoint Officials <ArrowRight :size="14" />
                </div>
              </div>
            </div>

            <div 
              @click="navigate('/admin/students')"
              class="p-8 rounded-[40px] border cursor-pointer group transition-all duration-300 hover:scale-[1.02] relative overflow-hidden shadow-sm"
              style="background: var(--color-card-bg); border-color: var(--color-border);"
            >
              <div class="absolute -right-10 -top-10 w-32 h-32 bg-indigo-500 opacity-[0.03] rounded-full blur-2xl group-hover:opacity-[0.1] transition-all duration-500"></div>
              
              <div class="flex flex-col gap-4">
                <div class="w-12 h-12 rounded-2xl bg-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                  <Users :size="24" />
                </div>
                <div>
                  <h3 class="text-xl font-black" style="color: var(--color-text-primary);">Student Registry</h3>
                  <p class="text-sm font-bold opacity-60" style="color: var(--color-text-muted);">View, filter, and onboard new student accounts to the campus system.</p>
                </div>
                <div class="flex items-center gap-2 text-indigo-500 font-black text-xs uppercase tracking-widest mt-2">
                  Open Registry <ArrowRight :size="14" />
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>

    <!-- Premium Logout Confirmation Modal -->
    <Transition name="fade">
      <div v-if="showLogoutConfirm" class="fixed inset-0 z-[110] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/85 backdrop-blur-md" @click="showLogoutConfirm = false"></div>
        <div 
          class="w-full max-w-md p-8 rounded-[40px] relative z-10 shadow-2xl border transition-all duration-300 transform scale-100"
          style="background: var(--color-card-bg); border-color: var(--color-border);"
        >
          <div class="flex flex-col items-center text-center gap-8">
            <div class="w-24 h-24 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
              <LogOut :size="48" stroke-width="2.5" />
            </div>
            
            <div>
              <h3 class="text-3xl font-black mb-3" style="color: var(--color-text-primary);">Sign Out</h3>
              <p class="font-bold leading-relaxed text-[15px]" style="color: var(--color-text-muted);">Are you sure you want to end your session? You'll need to sign in again to access the dashboard.</p>
            </div>
            
            <div class="flex w-full gap-4">
              <button 
                @click="showLogoutConfirm = false"
                class="flex-1 py-4.5 rounded-full font-bold transition-all hover:scale-105 active:scale-95"
                style="background: var(--color-input-bg); color: var(--color-text-primary);"
              >
                Go Back
              </button>
              <button 
                @click="confirmLogout"
                class="flex-1 py-4.5 rounded-full font-black bg-red-500 text-white hover:scale-105 active:scale-95 transition-all shadow-xl shadow-red-500/20"
              >
                Sign Out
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
import { 
  Users, ShieldCheck, ArrowRight, ArrowLeft, 
  TrendingUp, Bell, Moon, LogOut, Building2, CreditCard
} from 'lucide-vue-next'
import { isDarkMode, toggleDarkMode } from '@/config/theme.js'
import { useAuth } from '@/composables/useAuth.js'
import { useNotifications } from '@/composables/useNotifications.js'

const router = useRouter()
const { logout } = useAuth()
const { unreadCount } = useNotifications()

const schoolId = localStorage.getItem('aura_impersonate_school_id') || '0'
const schoolName = ref(localStorage.getItem('aura_impersonate_school_name') || 'University Portal')
const schoolLogo = ref(localStorage.getItem('aura_impersonate_school_logo') || '')
const isImpersonating = computed(() => !!localStorage.getItem('aura_impersonate_school_id'))

const userProfile = JSON.parse(localStorage.getItem('aura_user') || '{}')
const adminName = userProfile.name || 'Campus Admin'
const adminInitial = adminName.charAt(0)

const stats = computed(() => {
  const savedStudents = localStorage.getItem(`aura_students_${schoolId}`)
  let studentCount = 0
  try { studentCount = savedStudents ? JSON.parse(savedStudents).length : 0 } catch (e) {}

  const savedSSG = localStorage.getItem(`aura_ssg_members_${schoolId}`)
  let ssgCount = 0
  try { ssgCount = savedSSG ? JSON.parse(savedSSG).length : 0 } catch (e) {}

  return [
    { label: 'Total Enrolled', value: studentCount.toLocaleString(), icon: Users, color: '#6366F1' },
    { label: 'SSG Officials', value: ssgCount.toString(), icon: ShieldCheck, color: '#F59E0B' },
  ]
})

function navigate(path) {
  router.push(path)
}

function handleLogout() {
  showLogoutConfirm.value = true
}

const showLogoutConfirm = ref(false)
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
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
