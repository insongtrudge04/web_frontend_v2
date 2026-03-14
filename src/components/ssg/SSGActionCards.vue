<template>
  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
    <div 
      v-for="card in actions" 
      :key="card.title"
      @click="navigate(card.route)"
      class="p-6 rounded-[32px] border cursor-pointer group transition-all duration-300 hover:scale-[1.05] relative overflow-hidden shadow-sm"
      style="background: var(--color-card-bg); border-color: var(--color-border);"
    >
      <div 
        class="absolute -right-8 -top-8 w-24 h-24 opacity-[0.03] rounded-full blur-2xl transition-all duration-500 group-hover:opacity-[0.1]"
        :style="{ background: card.color }"
      ></div>
      
      <div class="flex flex-col gap-4">
        <div 
          class="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:rotate-12"
          :style="{ background: card.color }"
        >
          <component :is="card.icon" :size="24" />
        </div>
        <div>
          <h3 class="text-sm font-black" style="color: var(--color-text-primary);">{{ card.title }}</h3>
          <p class="text-[10px] font-bold opacity-60 mt-1" style="color: var(--color-text-muted);">{{ card.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { CalendarPlus, Megaphone, CheckSquare, LayoutDashboard } from 'lucide-vue-next'
import { useSSG } from '@/composables/useSSG.js'

const router = useRouter()
const { getRoles } = useSSG()
const currentUserRole = ref(null)

const allActions = [
  {
    title: 'SSG Portal',
    desc: 'Access all member tools',
    icon: LayoutDashboard,
    color: 'var(--color-primary)',
    route: '/ssg/portal',
    permission: 'all'
  },
  {
    title: 'New Event',
    desc: 'Propose student event',
    icon: CalendarPlus,
    color: '#0ea5e9',
    route: '/ssg/portal',
    permission: 'create_event'
  },
  {
    title: 'Announce',
    desc: 'Broadcast to students',
    icon: Megaphone,
    color: '#f59e0b',
    route: '/ssg/portal',
    permission: 'post_announcement'
  },
  {
    title: 'Approvals',
    desc: 'Review pending items',
    icon: CheckSquare,
    color: '#10b981',
    route: '/ssg/portal',
    permission: 'approve_event'
  }
]

const actions = computed(() => {
  return allActions.filter(action => {
    if (action.permission === 'all') return true
    if (!currentUserRole.value) return false
    return (currentUserRole.value.permissions || []).includes(action.permission)
  })
})

onMounted(async () => {
  const roles = await getRoles()
  const user = JSON.parse(localStorage.getItem('aura_user') || '{}')
  const ssgRoleId = user?.student_profile?.ssg_role_id
  if (ssgRoleId) {
    currentUserRole.value = roles.find(r => r.id === ssgRoleId)
  }
})

function navigate(route) {
  router.push(route)
}
</script>
