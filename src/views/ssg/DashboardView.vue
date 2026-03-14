<template>
  <div class="min-h-screen p-8" style="background: var(--color-bg);">
    <!-- Header -->
    <div class="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h1 class="text-4xl font-black mb-2 flex items-center gap-3" style="color: var(--color-text-primary);">
          <LayoutDashboard class="text-[var(--color-primary)]" :size="40" />
          SSG Portal - {{ universityName }}
        </h1>
        <p style="color: var(--color-text-muted);" class="font-bold text-lg">Official dashboard for SSG members to manage student life.</p>
      </div>
      
      <div class="flex gap-4">
        <button v-if="hasPermission('create_event')" @click="showCreateEvent = true" class="px-8 py-4 bg-[var(--color-primary)] text-white rounded-full font-black flex items-center gap-2 hover:scale-[1.02] transition-all shadow-xl shadow-[var(--color-primary)]/20">
          <CalendarPlus :size="20" /> Create Event
        </button>
        <button v-if="hasPermission('post_announcement')" @click="showCreateAnnouncement = true" class="px-8 py-4 bg-zinc-800 text-white rounded-full font-black flex items-center gap-2 hover:scale-[1.02] transition-all">
          <Megaphone :size="20" /> Post Announcement
        </button>
      </div>
    </div>

    <!-- Main Navigation Tabs -->
    <div class="flex gap-4 mb-10 bg-[#0A0A0A] p-1.5 rounded-[24px] w-fit border border-white/5">
      <button 
        v-for="tab in ['dashboard', 'events', 'announcements']" 
        :key="tab"
        @click="activeTab = tab"
        class="px-8 py-3 rounded-[18px] font-black transition-all duration-300 capitalize text-sm uppercase tracking-wider"
        :class="activeTab === tab 
          ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/20' 
          : 'text-white/40 hover:text-white hover:bg-white/5'"
      >
        {{ tab }}
      </button>
    </div>

    <!-- Content Area -->
    <div class="grid grid-cols-1 gap-8">
      <Transition name="fade" mode="out-in">
        <!-- Portal Dashboard Tab -->
        <div v-if="activeTab === 'dashboard'" key="dashboard" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Pending Approvals (If user is approver) -->
          <div v-if="hasPermission('approve_event')" class="lg:col-span-2 p-8 rounded-[40px] border" style="background: var(--color-card-bg); border-color: var(--color-border);">
            <h2 class="text-2xl font-black mb-6 flex items-center gap-2" style="color: var(--color-text-primary);">
              <Clock :size="24" class="text-amber-500" />
              Pending Event Approvals
            </h2>
            
            <div v-if="filteredEvents.length === 0" class="py-12 flex flex-col items-center justify-center opacity-40">
              <CheckCircle :size="64" />
              <p class="mt-4 font-bold text-lg">All caught up! No pending events for {{ universityName }}.</p>
            </div>
            
            <div v-else class="space-y-4">
              <div v-for="event in filteredEvents" :key="event.id" class="p-6 rounded-[32px] border border-white/5 bg-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <h3 class="text-xl font-black mb-1" style="color: var(--color-text-primary);">{{ event.name }}</h3>
                  <div class="flex items-center gap-4 text-xs font-bold opacity-60" style="color: var(--color-text-muted);">
                    <span class="flex items-center gap-1"><Calendar :size="14" /> {{ formatDate(event.start_datetime) }}</span>
                    <span class="flex items-center gap-1"><MapPin :size="14" /> {{ event.location }}</span>
                    <span class="flex items-center gap-1"><User :size="14" /> Proposed by: {{ event.created_by }}</span>
                  </div>
                </div>
                <div class="flex gap-3 w-full md:w-auto">
                  <button @click="handleApprove(event.id)" class="flex-1 md:flex-none px-6 py-3 rounded-full bg-emerald-500 text-white font-black text-sm hover:scale-105 transition-all">Approve</button>
                  <button @click="handleReject(event.id)" class="flex-1 md:flex-none px-6 py-3 rounded-full bg-red-500/10 text-red-500 font-black text-sm hover:bg-red-500/20 transition-all">Reject</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick Stats / User Badge -->
          <div class="space-y-6">
            <div class="p-8 rounded-[40px] border shadow-2xl relative overflow-hidden" style="background: linear-gradient(135deg, var(--color-primary) 0%, #4F46E5 100%); border: none;">
              <div class="relative z-10">
                <div class="p-3 rounded-2xl bg-white/20 w-fit mb-6">
                  <ShieldCheck :size="28" color="white" />
                </div>
                <div class="text-white">
                  <h3 class="text-2xl font-black">{{ currentUserRole?.name || 'SSG Member' }}</h3>
                  <p class="text-white/70 font-bold text-sm">Active for SY 2025-2026</p>
                  <div class="flex items-center gap-2 mt-2">
                    <span class="text-[10px] font-black px-2 py-1 rounded-lg bg-white/10 text-white/90 border border-white/10">{{ currentUser?.student_profile?.ssg_id || 'PROVISIONAL' }}</span>
                  </div>
                  <p class="text-white/40 text-[10px] font-black uppercase mt-4 tracking-widest">{{ universityName }}</p>
                </div>
                <div class="mt-8 pt-6 border-t border-white/10 space-y-3">
                  <div class="flex justify-between text-xs font-black uppercase text-white/50">
                    <span>Events Proposed</span>
                    <span>12</span>
                  </div>
                  <div class="flex justify-between text-xs font-black uppercase text-white/50">
                    <span>Attendance Rate</span>
                    <span>94%</span>
                  </div>
                </div>
              </div>
              <div class="absolute -right-20 -bottom-20 w-64 h-64 bg-white opacity-[0.05] rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>

        <!-- Events List Tab -->
        <div v-else-if="activeTab === 'events'" key="events" class="p-8 rounded-[40px] border" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <h2 class="text-2xl font-black mb-6 flex items-center gap-2" style="color: var(--color-text-primary);">
            <Calendar :size="24" class="text-[var(--color-primary)]" />
            Approved Events
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div v-for="event in approvedEvents" :key="event.id" class="p-6 rounded-[32px] bg-white/5 border border-white/5">
              <div class="flex justify-between items-start mb-4">
                <h3 class="text-xl font-black" style="color: var(--color-text-primary);">{{ event.name }}</h3>
                <span class="text-[10px] font-black uppercase px-2 py-1 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">Approved</span>
              </div>
              <div class="space-y-2 text-xs font-bold" style="color: var(--color-text-muted);">
                <p class="flex items-center gap-2"><Calendar :size="14" /> {{ formatDate(event.start_datetime) }}</p>
                <p class="flex items-center gap-2"><MapPin :size="14" /> {{ event.location }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Announcements Tab -->
        <div v-else-if="activeTab === 'announcements'" key="announcements" class="p-8 rounded-[40px] border" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <h2 class="text-2xl font-black mb-6 flex items-center gap-2" style="color: var(--color-text-primary);">
            <Megaphone :size="24" class="text-orange-400" />
            Campus Announcements
          </h2>
          <div class="space-y-4">
            <div v-for="ann in announcements" :key="ann.id" class="p-6 rounded-[32px] bg-white/5 border border-white/5 transition-all hover:border-[var(--color-primary)]/30 group">
              <div class="flex justify-between items-start mb-3">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-2xl bg-orange-400/10 flex items-center justify-center text-orange-400">
                    <Megaphone :size="18" />
                  </div>
                  <div>
                    <h3 class="font-black text-lg leading-none" style="color: var(--color-text-primary);">{{ ann.title }}</h3>
                    <p class="text-[10px] font-bold opacity-40 uppercase tracking-widest mt-1">Posted on {{ formatDateShort(ann.date) }}</p>
                  </div>
                </div>
              </div>
              <p class="text-sm font-bold opacity-60 leading-relaxed" style="color: var(--color-text-muted);">{{ ann.content }}</p>
            </div>
          </div>
        </div>
      </Transition>
    </div>

    <!-- Create Event Modal -->
    <Transition name="fade">
      <div v-if="showCreateEvent" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/85 backdrop-blur-md" @click="showCreateEvent = false"></div>
        <div class="relative w-full max-w-2xl p-10 rounded-[40px] border shadow-2xl" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div class="flex justify-between items-center mb-8">
            <h2 class="text-3xl font-black" style="color: var(--color-text-primary);">Propose New Event</h2>
            <button @click="showCreateEvent = false" class="p-3 rounded-full hover:bg-white/5 transition-colors"><X :size="24" /></button>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div class="md:col-span-2">
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">Event Title</label>
              <input v-model="newEvent.name" type="text" placeholder="e.g. Grand Campus Sportsfest" class="w-full h-14 px-6 rounded-3xl bg-[var(--color-input-bg)] color-[var(--color-text-primary)] border-none outline-none font-bold" />
            </div>
            <div>
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">Start Date & Time</label>
              <input v-model="newEvent.start_datetime" type="datetime-local" class="w-full h-14 px-6 rounded-3xl bg-[var(--color-input-bg)] text-white color-[var(--color-text-primary)] border-none outline-none font-bold" />
            </div>
            <div>
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">Location</label>
              <input v-model="newEvent.location" type="text" placeholder="Auditorium" class="w-full h-14 px-6 rounded-3xl bg-[var(--color-input-bg)] color-[var(--color-text-primary)] border-none outline-none font-bold" />
            </div>
            <div class="md:col-span-2">
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">Description</label>
              <textarea v-model="newEvent.description" placeholder="Details about the event..." class="w-full h-32 p-6 rounded-[32px] bg-[var(--color-input-bg)] color-[var(--color-text-primary)] border-none outline-none font-bold resize-none"></textarea>
            </div>
          </div>
          
          <div class="flex gap-4">
            <button @click="showCreateEvent = false" class="flex-1 py-4 rounded-full font-black bg-white/5 text-white">Cancel</button>
            <button @click="handleSubmitEvent" class="flex-1 py-4 rounded-full font-black bg-[var(--color-primary)] text-white shadow-xl shadow-[var(--color-primary)]/20">Submit for Approval</button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Create Announcement Modal -->
    <Transition name="fade">
      <div v-if="showCreateAnnouncement" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/85 backdrop-blur-md" @click="showCreateAnnouncement = false"></div>
        <div class="relative w-full max-w-2xl p-10 rounded-[40px] border shadow-2xl" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div class="flex justify-between items-center mb-8">
            <h2 class="text-3xl font-black" style="color: var(--color-text-primary);">Post Announcement</h2>
            <button @click="showCreateAnnouncement = false" class="p-3 rounded-full hover:bg-white/5 transition-colors"><X :size="24" /></button>
          </div>
          
          <div class="space-y-6 mb-8">
            <div>
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">Announcement Title</label>
              <input v-model="newAnnouncement.title" type="text" placeholder="e.g. Finals Week Reminders" class="w-full h-14 px-6 rounded-3xl bg-[var(--color-input-bg)] color-[var(--color-text-primary)] border-none outline-none font-bold" />
            </div>
            <div>
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">Content</label>
              <textarea v-model="newAnnouncement.content" placeholder="Share updates with the campus..." class="w-full h-48 p-6 rounded-[32px] bg-[var(--color-input-bg)] color-[var(--color-text-primary)] border-none outline-none font-bold resize-none"></textarea>
            </div>
          </div>
          
          <div class="flex gap-4">
            <button @click="showCreateAnnouncement = false" class="flex-1 py-4 rounded-full font-black bg-white/5 text-white">Cancel</button>
            <button @click="handleSubmitAnnouncement" class="flex-1 py-4 rounded-full font-black bg-orange-500 text-white shadow-xl shadow-orange-500/20">Post to Campus</button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { LayoutDashboard, CalendarPlus, Clock, CheckCircle, Calendar, MapPin, User, ShieldCheck, X, Megaphone } from 'lucide-vue-next'
import { useSSG } from '@/composables/useSSG.js'
import { useNotifications } from '@/composables/useNotifications.js'

const { 
  pendingEvents, approveEvent, rejectEvent, createEvent, getRoles,
  announcements, createAnnouncement, getAnnouncements
} = useSSG()
const { addNotification } = useNotifications()

const activeTab = ref('dashboard')
const showCreateEvent = ref(false)
const showCreateAnnouncement = ref(false)

const currentUserRole = ref(null)
const currentUser = ref(null)
const universityName = ref('University Portal')

const newEvent = reactive({
  name: '',
  location: '',
  start_datetime: '',
  description: ''
})

const newAnnouncement = reactive({
  title: '',
  content: ''
})

const filteredEvents = computed(() => {
  if (!currentUser.value?.student_profile?.school_id) return []
  return pendingEvents.value.filter(e => e.school_id === currentUser.value.student_profile.school_id && e.status === 'pending')
})

const approvedEvents = computed(() => {
  if (!currentUser.value?.student_profile?.school_id) return []
  return pendingEvents.value.filter(e => e.school_id === currentUser.value.student_profile.school_id && e.status === 'upcoming')
})

async function handleApprove(id) {
  const approved = await approveEvent(id)
  if (approved) {
    // Notify students (mock notification)
    await addNotification({
      title: 'New Event Approved!',
      message: `${approved.name} is now official! Check it out in upcoming events.`,
      type: 'event'
    })
  }
}

async function handleReject(id) {
  await rejectEvent(id)
}

async function handleSubmitEvent() {
  if (!newEvent.name || !newEvent.start_datetime) return
  await createEvent({
    ...newEvent,
    created_by: `${currentUser.value.first_name} ${currentUser.value.last_name}`,
    school_id: currentUser.value.student_profile.school_id,
    status: 'pending'
  })
  showCreateEvent.value = false
  // Reset
  newEvent.name = ''
  newEvent.location = ''
  newEvent.start_datetime = ''
  newEvent.description = ''
}

async function handleSubmitAnnouncement() {
  if (!newAnnouncement.title || !newAnnouncement.content) return
  await createAnnouncement({
    ...newAnnouncement,
    school_id: currentUser.value.student_profile.school_id,
    author: `${currentUser.value.first_name} ${currentUser.value.last_name}`
  })
  showCreateAnnouncement.value = false
  newAnnouncement.title = ''
  newAnnouncement.content = ''
  
  await addNotification({
    title: 'New Announcement Posted',
    message: `A new announcement has been posted to your campus.`,
    type: 'info'
  })
}

function hasPermission(perm) {
  if (!currentUserRole.value) return false
  return (currentUserRole.value.permissions || []).includes(perm)
}

function formatDateShort(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-PH', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  })
}

function formatDate(dt) {
  if (!dt) return 'TBD'
  return new Date(dt).toLocaleString('en-PH', { 
    month: 'short', 
    day: 'numeric', 
    hour: 'numeric', 
    minute: '2-digit' 
  })
}

onMounted(async () => {
  const roles = await getRoles()
  await getAnnouncements()
  
  // Get active user from local storage
  const userJSON = localStorage.getItem('aura_user')
  currentUser.value = userJSON ? JSON.parse(userJSON) : null
  const user = currentUser.value
  const ssgRoleId = user?.student_profile?.ssg_role_id
  const schoolId = user?.student_profile?.school_id

  if (schoolId) {
    const savedCampuses = localStorage.getItem('aura_campuses')
    if (savedCampuses) {
      const campuses = JSON.parse(savedCampuses)
      const campus = campuses.find(c => c.id == schoolId)
      if (campus) universityName.value = campus.name
    }
  }

  if (ssgRoleId) {
    currentUserRole.value = roles.find(r => r.id == ssgRoleId)
  }
 else {
    // Fallback/Mock finding current user role: Zann (101) is President (Role ID 1)
    currentUserRole.value = roles.find(r => r.id === 1)
  }
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
