<template>
  <div class="min-h-screen p-8" style="background: var(--color-bg);">
    <!-- Header -->
    <div class="mb-12 flex justify-between items-start">
      <div>
        <h1 class="text-4xl font-black mb-2 flex items-center gap-3" style="color: var(--color-text-primary);">
          <Users class="text-[var(--color-primary)]" :size="40" />
          Student User Management
        </h1>
        <p style="color: var(--color-text-muted);" class="font-bold text-lg">Onboard and manage student accounts for your campus.</p>
      </div>

      <!-- Notification Bell -->
      <div class="relative">
        <button 
          @click="showNotifications = !showNotifications"
          class="w-12 h-12 rounded-2xl flex items-center justify-center transition-all bg-white/5 border border-white/5 hover:bg-white/10 relative"
        >
          <Bell :size="24" :style="{ color: unreadCount > 0 ? 'var(--color-primary)' : 'var(--color-text-muted)' }" />
          <div v-if="unreadCount > 0" class="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[var(--color-bg)]"></div>
        </button>

        <Transition name="fade">
          <NotificationsPanel v-if="showNotifications" @close="showNotifications = false" />
        </Transition>
      </div>
    </div>

    <!-- Main Content -->
    <div class="space-y-6">
      <div class="p-8 rounded-[40px] border shadow-sm" style="background: var(--color-card-bg); border-color: var(--color-border);">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div class="relative flex-1 max-w-md">
            <Search :size="18" class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="Search students by name or ID..." 
              class="w-full h-12 pl-12 pr-6 rounded-2xl bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all font-bold"
              style="color: var(--color-text-primary);"
            />
          </div>
          <button @click="showAddModal = true" class="px-8 py-4 bg-[var(--color-primary)] text-white rounded-full font-black flex items-center gap-2 hover:scale-[1.02] transition-all shadow-xl shadow-[var(--color-primary)]/20">
            <UserPlus :size="20" /> Register New Student
          </button>
        </div>

        <!-- Student Table -->
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b" style="border-color: var(--color-border);">
                <th class="px-8 py-4 text-xs font-black uppercase tracking-widest" style="color: var(--color-text-muted);">Student info</th>
                <th class="px-8 py-4 text-xs font-black uppercase tracking-widest" style="color: var(--color-text-muted);">Student ID</th>
                <th class="px-8 py-4 text-xs font-black uppercase tracking-widest" style="color: var(--color-text-muted);">Department</th>
                <th class="px-8 py-4 text-xs font-black uppercase tracking-widest" style="color: var(--color-text-muted);">Program</th>
                <th class="px-8 py-4 text-xs font-black uppercase tracking-widest" style="color: var(--color-text-muted);">Year Level</th>
                <th class="px-8 py-4 text-xs font-black uppercase tracking-widest" style="color: var(--color-text-muted);">Status</th>
                <th class="px-8 py-4 text-xs font-black uppercase tracking-widest text-right" style="color: var(--color-text-muted);">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="filteredStudents.length === 0">
                <td colspan="5" class="px-8 py-20 text-center opacity-40">
                  <div class="flex flex-col items-center gap-4">
                    <Users :size="48" />
                    <p class="font-bold text-lg">No students registered yet</p>
                    <p class="text-sm">Kickstart your campus by adding your first student!</p>
                  </div>
                </td>
              </tr>
              <tr v-for="student in filteredStudents" :key="student.id" class="border-b last:border-0 hover:bg-white/5 transition-colors" style="border-color: var(--color-border);">
                <td class="px-8 py-6">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--color-primary)] to-indigo-600 flex items-center justify-center text-white font-black">
                      {{ student.first_name[0] }}{{ student.last_name[0] }}
                    </div>
                    <div>
                      <p class="font-black" style="color: var(--color-text-primary);">{{ student.first_name }} {{ student.last_name }}</p>
                      <p class="text-[10px] font-bold opacity-60" style="color: var(--color-text-muted);">{{ student.email }}</p>
                    </div>
                  </div>
                </td>
                <td class="px-8 py-6">
                  <span class="font-bold font-mono tracking-wider" style="color: var(--color-text-primary);">{{ student.student_id }}</span>
                </td>
                <td class="px-8 py-6">
                  <span class="font-bold" style="color: var(--color-text-muted);">{{ student.department || 'N/A' }}</span>
                </td>
                <td class="px-8 py-6">
                  <span class="font-bold" style="color: var(--color-text-muted);">{{ student.program || 'N/A' }}</span>
                </td>
                <td class="px-8 py-6">
                  <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-white/5 border border-white/10" style="color: var(--color-text-muted);">
                    {{ student.year_level || 'N/A' }}
                  </span>
                </td>
                <td class="px-8 py-6">
                  <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-500">Active</span>
                </td>
                <td class="px-8 py-6 text-right">
                  <button class="p-2 hover:bg-white/10 rounded-lg transition-colors inline-block mr-2">
                    <Edit :size="16" />
                  </button>
                  <button class="p-2 hover:bg-red-500/10 hover:text-red-500 rounded-lg transition-colors inline-block">
                    <Trash2 :size="16" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Register Modal -->
    <Transition name="fade">
      <div v-if="showAddModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/85 backdrop-blur-md" @click="showAddModal = false"></div>
        <div class="relative w-full max-w-2xl p-10 rounded-[40px] border shadow-2xl" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div class="flex justify-between items-center mb-8">
            <h2 class="text-3xl font-black" style="color: var(--color-text-primary);">Register Student</h2>
            <button @click="showAddModal = false" class="p-3 rounded-full hover:bg-white/5 transition-colors"><X :size="24" /></button>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">First Name</label>
              <input v-model="newStudent.first_name" type="text" placeholder="John" class="w-full h-14 px-6 rounded-3xl border-none outline-none font-bold" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
            </div>
            <div>
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">Last Name</label>
              <input v-model="newStudent.last_name" type="text" placeholder="Doe" class="w-full h-14 px-6 rounded-3xl border-none outline-none font-bold" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
            </div>
            <div class="md:col-span-2">
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">Email Address</label>
              <input v-model="newStudent.email" type="email" placeholder="john.doe@university.edu" class="w-full h-14 px-6 rounded-3xl border-none outline-none font-bold" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
            </div>
            
            <!-- New Fields -->
            <div>
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">Department</label>
              <input v-model="newStudent.department" type="text" placeholder="e.g. College of Engineering" class="w-full h-14 px-6 rounded-3xl border-none outline-none font-bold" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
            </div>
            <div>
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">Program</label>
              <input v-model="newStudent.program" type="text" placeholder="e.g. BSCS" class="w-full h-14 px-6 rounded-3xl border-none outline-none font-bold" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
            </div>
            <div class="md:col-span-2">
              <label class="block text-xs font-black uppercase tracking-widest mb-3 ml-1" style="color: var(--color-text-muted);">Year Level</label>
              <select v-model="newStudent.year_level" class="w-full h-14 px-6 rounded-3xl border-none outline-none font-bold appearance-none" style="background: var(--color-input-bg); color: var(--color-text-primary);">
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="5th Year">5th Year</option>
                <option value="Irregular">Irregular</option>
              </select>
            </div>

            <div class="md:col-span-2">
              <div class="p-6 rounded-3xl bg-indigo-500/5 border border-indigo-500/10">
                <p class="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-1">Security Note</p>
                <p class="text-xs font-bold opacity-60">The student's password will be automatically set to: <span class="text-indigo-400">lastname123</span></p>
              </div>
            </div>
          </div>
          
          <div class="flex gap-4">
            <button @click="showAddModal = false" class="flex-1 py-4.5 rounded-full font-black bg-white/5 text-white">Cancel</button>
            <button @click="handleAddStudent" class="flex-1 py-4.5 rounded-full font-black bg-[var(--color-primary)] text-white shadow-xl shadow-[var(--color-primary)]/20">Register Student</button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { 
  Users, UserPlus, Search, Edit, Trash2, Mail, 
  ChevronRight, X, GraduationCap, Building2, BookText, 
  Layers, School, Bell
} from 'lucide-vue-next'
import NotificationsPanel from '@/components/notifications/NotificationsPanel.vue'
import { useNotifications } from '@/composables/useNotifications.js'

const searchQuery = ref('')
const showAddModal = ref(false)
const showNotifications = ref(false)
const { unreadCount } = useNotifications()
const students = ref([])

const newStudent = reactive({
  first_name: '',
  last_name: '',
  email: '',
  department: '',
  program: '',
  year_level: '1st Year'
})

const filteredStudents = computed(() => {
  if (!searchQuery.value) return students.value
  const q = searchQuery.value.toLowerCase()
  return students.value.filter(s => 
    s.first_name.toLowerCase().includes(q) || 
    s.last_name.toLowerCase().includes(q) || 
    s.student_id.toLowerCase().includes(q)
  )
})

function handleAddStudent() {
  if (!newStudent.first_name || !newStudent.last_name || !newStudent.email) return
  
  const schoolId = localStorage.getItem('aura_impersonate_school_id') || '0'
  const year = new Date().getFullYear()
  const random = Math.floor(1000 + Math.random() * 9000)
  
  const student_id = `${schoolId}-${year}-${random}`
  const password = `${newStudent.last_name.toLowerCase()}123`
  
  const id = Date.now()
  students.value.push({
    id,
    ...newStudent,
    student_id,
    password,
    status: 'active'
  })
  
  // Save to localStorage
  localStorage.setItem(`aura_students_${schoolId}`, JSON.stringify(students.value))
  
  showAddModal.value = false
  // Reset
  newStudent.first_name = ''
  newStudent.last_name = ''
  newStudent.email = ''
  newStudent.department = ''
  newStudent.program = ''
  newStudent.year_level = '1st Year'
}

onMounted(() => {
  const schoolId = localStorage.getItem('aura_impersonate_school_id')
  const saved = localStorage.getItem(`aura_students_${schoolId}`)
  if (saved) {
    students.value = JSON.parse(saved)
  }
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
