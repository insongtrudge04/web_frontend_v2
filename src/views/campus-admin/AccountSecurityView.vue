<template>
  <div class="px-6 md:px-12 py-10 min-h-screen" style="background: var(--color-bg);">
    <!-- Header -->
    <div class="mb-14 flex items-center justify-between">
      <div>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Security</span>
          <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">• Account Authority</span>
        </div>
        <h1 class="text-[42px] font-black tracking-tight leading-none" style="color: var(--color-text-primary);">Account Security</h1>
      </div>
      <button @click="router.back()" class="w-12 h-12 rounded-full border border-white/5 bg-white/5 flex items-center justify-center text-zinc-500 hover:text-white transition-all">
        <ArrowLeft :size="20" />
      </button>
    </div>

    <div class="max-w-4xl mx-auto space-y-10 pb-20">
      <!-- Gmail (Email) Update Card -->
      <div class="p-10 rounded-[56px] border shadow-2xl space-y-10" style="background: var(--color-card-bg); border-color: var(--color-border);">
        <div>
          <h2 class="text-2xl font-black mb-2" style="color: var(--color-text-primary);">Administrative Email</h2>
          <p class="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">Update your primary contact and recovery Gmail address.</p>
        </div>

        <div class="space-y-6">
          <div class="space-y-4">
             <label class="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">Current Gmail Address</label>
             <BaseInput 
               v-model="emailForm.email"
               type="email"
               placeholder="admin@example.com"
               class="!bg-white/5"
             />
          </div>

          <button 
            @click="updateEmail" 
            :disabled="!isEmailValid"
            class="w-full py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] text-white hover:scale-105 active:scale-95 transition-all shadow-xl bg-emerald-500 disabled:opacity-50 disabled:hover:scale-100"
            style="box-shadow: 0 20px 25px -5px rgba(16, 185, 129, 0.2);"
          >
            Update Email Address
          </button>
        </div>
      </div>

      <!-- Password Reset Card -->
      <div class="p-10 rounded-[56px] border shadow-2xl space-y-10" style="background: var(--color-card-bg); border-color: var(--color-border);">
        <div>
          <h2 class="text-2xl font-black mb-2" style="color: var(--color-text-primary);">Reset Access Cipher</h2>
          <p class="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">Ensure your administrative access remains secure.</p>
        </div>

        <div class="space-y-6">
          <div class="space-y-4">
             <label class="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">Current Password</label>
             <BaseInput 
               v-model="passwordForm.currentPassword"
               type="password"
               placeholder="••••••••"
             />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
               <label class="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">New Password</label>
               <BaseInput 
                 v-model="passwordForm.newPassword"
                 type="password"
                 placeholder="••••••••"
               />
            </div>
            <div class="space-y-4">
               <label class="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">Confirm New Password</label>
               <BaseInput 
                 v-model="passwordForm.confirmPassword"
                 type="password"
                 placeholder="••••••••"
               />
            </div>
          </div>

          <button 
            @click="updatePassword" 
            :disabled="!isPasswordValid"
            class="w-full py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] text-white hover:scale-105 active:scale-95 transition-all shadow-xl bg-indigo-500 disabled:opacity-50 disabled:hover:scale-100"
            style="box-shadow: 0 20px 25px -5px rgba(99, 102, 241, 0.2);"
          >
            Reset Administrative Password
          </button>
        </div>
      </div>

      <!-- Warning Footer -->
      <div class="p-8 rounded-[32px] bg-red-500/5 border border-red-500/10 flex gap-6 items-start">
        <div class="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 shrink-0">
          <ShieldAlert :size="24" />
        </div>
        <div>
          <h4 class="text-sm font-black text-red-500 uppercase tracking-widest mb-1">Security Protocol</h4>
          <p class="text-xs font-bold text-red-500/70 leading-relaxed">
            Updating these credentials will affect all future logins for this campus administrative node. Make sure to record your new credentials in a secure place.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, ShieldAlert } from 'lucide-vue-next'
import { useCampuses } from '@/composables/useCampuses.js'
import BaseInput from '@/components/ui/BaseInput.vue'

const router = useRouter()
const { campuses, updateCampus } = useCampuses()

const schoolId = localStorage.getItem('aura_impersonate_school_id')
const currentCampus = computed(() => {
    // Force find even with type mismatch (string vs number)
    return (campuses.value || []).find(c => String(c.id) === String(schoolId))
})

const emailForm = reactive({
  email: ''
})

const passwordForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

onMounted(() => {
  if (currentCampus.value) {
    emailForm.email = currentCampus.value.admin?.email || ''
  } else {
      // Fallback: if not impersonating, maybe it's in aura_user
      const user = JSON.parse(localStorage.getItem('aura_user') || '{}')
      if (user.email) emailForm.email = user.email
  }
})

const isEmailValid = computed(() => {
  return emailForm.email && emailForm.email.includes('@') && emailForm.email.includes('.')
})

const isPasswordValid = computed(() => {
  return passwordForm.currentPassword && 
         passwordForm.newPassword && 
         passwordForm.newPassword === passwordForm.confirmPassword &&
         passwordForm.newPassword.length >= 6
})

function updateEmail() {
  if (!currentCampus.value) {
      alert('Error: Campus node not found. Refresh or re-login.')
      return
  }
  
  const updatedData = {
    admin: {
      ...currentCampus.value.admin,
      email: emailForm.email
    }
  }
  
  updateCampus(currentCampus.value.id, updatedData)
  
  // Also update aura_user for session consistency
  const user = JSON.parse(localStorage.getItem('aura_user') || '{}')
  user.email = emailForm.email
  localStorage.setItem('aura_user', JSON.stringify(user))
  
  alert('Administrative email updated successfully.')
}

function updatePassword() {
  if (!currentCampus.value) {
      alert('Error: Campus node not found.')
      return
  }
  
  // Verify current password (simulated)
  if (passwordForm.currentPassword !== currentCampus.value.admin.password) {
    alert('Current password does not match our records.')
    return
  }
  
  const updatedData = {
    admin: {
      ...currentCampus.value.admin,
      password: passwordForm.newPassword
    }
  }
  
  updateCampus(currentCampus.value.id, updatedData)
  
  passwordForm.currentPassword = ''
  passwordForm.newPassword = ''
  passwordForm.confirmPassword = ''
  
  alert('Administrative password reset successfully.')
}
</script>

<style scoped>
.custom-shadow {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}
</style>
