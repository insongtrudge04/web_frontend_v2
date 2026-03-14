<template>
  <div class="subscription-management-container">
    <div class="flex flex-col gap-6 px-4 md:px-10 pb-10">
      <!-- Top Bar -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-6">
        <div>
          <h1 class="text-[32px] font-black" style="color: var(--color-text-primary);">Subscription Management</h1>
          <p class="font-bold uppercase tracking-wider text-[12px] -mt-1" style="color: var(--color-text-muted);">Configure institution billing tiers and operational limits</p>
        </div>
      </div>

      <!-- Plan Management -->
      <div class="flex flex-col gap-6">
        <div class="flex items-center justify-between">
           <h2 class="text-2xl font-black" style="color: var(--color-text-primary);">Active Tiers</h2>
           <button @click="openCreateModal" class="bg-[var(--color-primary)] text-white px-8 py-3.5 rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-[var(--color-primary)]/20 flex items-center gap-2">
             <Plus :size="16" /> New Plan
           </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <div v-for="plan in subscriptionPlans" :key="plan.id" class="p-8 rounded-[48px] border shadow-sm flex flex-col gap-6 group hover:shadow-xl transition-all relative overflow-hidden" style="background: var(--color-card-bg); border-color: var(--color-border);">
              <div class="absolute -right-10 -top-10 w-32 h-32 opacity-[0.03] rounded-full blur-2xl transition-all duration-500" :style="{ background: plan.color }"></div>
              
              <div class="flex justify-between items-start">
                 <div class="w-14 h-14 rounded-2xl flex items-center justify-center" :style="{ background: plan.color + '10' }">
                    <Package :size="28" :style="{ color: plan.color }" />
                 </div>
                 <div class="flex flex-col items-end">
                  <span class="text-[10px] font-black uppercase tracking-widest opacity-40">{{ plan.tenants || 0 }} Institutions</span>
                  <span v-if="plan.isDefault" class="text-[8px] font-black bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded mt-1 uppercase tracking-tighter">System Default</span>
                 </div>
              </div>
              
              <div>
                 <h3 class="text-xl font-black uppercase tracking-tight" style="color: var(--color-text-primary);">{{ plan.name }}</h3>
                 <p class="text-3xl font-black mt-2" style="color: var(--color-text-primary);">${{ plan.price }}<span class="text-sm font-bold opacity-40">/mo</span></p>
              </div>

              <div class="flex flex-col gap-3 py-4 border-t" style="border-color: var(--color-border);">
                 <div v-for="feature in plan.features" :key="feature" class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 rounded-full" :style="{ background: plan.color }"></div>
                    <span class="text-[13px] font-bold" style="color: var(--color-text-primary);">{{ feature }}</span>
                 </div>
              </div>

              <div class="flex gap-2 mt-auto">
                 <button @click="openEditModal(plan)" class="flex-1 py-4 rounded-full font-black text-xs uppercase tracking-widest bg-black/5 hover:bg-black/10 transition-all" style="color: var(--color-text-primary);">Configure</button>
                 <button @click="deletePlan(plan.id)" v-if="!plan.isDefault" class="p-4 rounded-full font-black text-xs uppercase tracking-widest text-red-500 hover:bg-red-500/10 transition-all">
                   <Trash2 :size="16" />
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>

    <!-- Create/Edit Plan Modal -->
    <Transition name="fade">
      <div v-if="showPlanModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/80 backdrop-blur-xl" @click="showPlanModal = false"></div>
        <div class="relative w-full max-w-xl p-10 rounded-[48px] border shadow-2xl overflow-y-auto max-h-[90vh]" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div class="mb-10 text-center">
            <h2 class="text-3xl font-black mb-2" style="color: var(--color-text-primary);">{{ isEditing ? 'Edit Plan' : 'New Subscription' }}</h2>
            <p class="text-xs font-bold text-zinc-500 uppercase tracking-widest">Define operational limits & pricing tiers</p>
          </div>

          <div class="grid grid-cols-1 gap-6">
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Plan Name</label>
                <input v-model="form.name" type="text" placeholder="e.g. Pro Plus" class="w-full h-14 px-6 rounded-2xl border-none outline-none font-bold placeholder:opacity-20" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Monthly Price ($)</label>
                <input v-model="form.price" type="text" placeholder="99.00" class="w-full h-14 px-6 rounded-2xl border-none outline-none font-bold placeholder:opacity-20" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Accent Color (HEX)</label>
              <div class="flex gap-3">
                <input v-model="form.color" type="text" placeholder="#6366F1" class="flex-1 h-14 px-6 rounded-2xl border-none outline-none font-bold placeholder:opacity-20" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
                <div class="w-14 h-14 rounded-2xl border border-white/10" :style="{ backgroundColor: form.color }"></div>
              </div>
            </div>

            <div class="space-y-3">
              <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Included Features</label>
              <div v-for="(feature, idx) in form.features" :key="idx" class="flex gap-2">
                <input v-model="form.features[idx]" type="text" class="flex-1 h-12 px-5 rounded-xl border-none outline-none font-bold text-sm" style="background: var(--color-input-bg); color: var(--color-text-primary);" />
                <button @click="removeFeature(idx)" class="p-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-all"><X :size="16" /></button>
              </div>
              <button @click="addFeature" class="w-full py-3 rounded-xl border border-dashed border-white/10 text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:border-white/20 transition-all flex items-center justify-center gap-2">
                <Plus :size="12" /> Add Feature
              </button>
            </div>
          </div>

          <div class="mt-12 flex gap-4">
            <button @click="showPlanModal = false" class="flex-1 py-4.5 rounded-full font-black text-xs uppercase tracking-widest border border-white/5 text-zinc-500">Cancel</button>
            <button @click="savePlan" class="flex-1 py-4.5 rounded-full font-black text-xs uppercase tracking-widest bg-white text-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/10">
              {{ isEditing ? 'Update Plan' : 'Commit Tier' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { Package, Plus, Trash2, X, ChevronRight, Settings } from 'lucide-vue-next'

const subscriptionPlans = ref([])
const showPlanModal = ref(false)
const isEditing = ref(false)
const currentPlanId = ref(null)

const defaultPlans = [
    { 
        id: 1, 
        name: 'Standard', 
        price: '299', 
        tenants: 28, 
        color: '#6366F1',
        isDefault: true,
        features: ['Up to 5k Students', 'Local Support', 'Basic Analytics']
    },
    { 
        id: 2, 
        name: 'Advanced', 
        price: '599', 
        tenants: 12, 
        color: '#10B981',
        features: ['Up to 15k Students', 'FaceRec Cloud Ready', 'Priority Support']
    },
    { 
        id: 3, 
        name: 'Enterprise', 
        price: '1,299', 
        tenants: 2, 
        color: '#F59E0B',
        features: ['Unlimited Scale', 'SLA Guarantee', 'Dedicated Node']
    }
]

const form = reactive({
  name: '',
  price: '',
  color: '#6366F1',
  features: []
})

function loadPlans() {
  const saved = localStorage.getItem('aura_subscription_plans')
  if (saved) {
    subscriptionPlans.value = JSON.parse(saved)
  } else {
    subscriptionPlans.value = [...defaultPlans]
  }
}

watch(subscriptionPlans, (newVal) => {
  localStorage.setItem('aura_subscription_plans', JSON.stringify(newVal))
}, { deep: true })

function openCreateModal() {
  isEditing.value = false
  currentPlanId.value = null
  Object.assign(form, {
    name: '',
    price: '',
    color: '#6366F1',
    features: ['New Feature']
  })
  showPlanModal.value = true
}

function openEditModal(plan) {
  isEditing.value = true
  currentPlanId.value = plan.id
  Object.assign(form, {
    name: plan.name,
    price: plan.price,
    color: plan.color,
    features: [...plan.features]
  })
  showPlanModal.value = true
}

function addFeature() {
  form.features.push('Describe benefit...')
}

function removeFeature(idx) {
  form.features.splice(idx, 1)
}

function savePlan() {
  if (!form.name || !form.price) return

  if (isEditing.value) {
    const idx = subscriptionPlans.value.findIndex(p => p.id === currentPlanId.value)
    if (idx !== -1) {
      subscriptionPlans.value[idx] = { 
        ...subscriptionPlans.value[idx], 
        ...form,
        features: [...form.features]
      }
    }
  } else {
    subscriptionPlans.value.push({
      id: Date.now(),
      ...form,
      tenants: 0,
      features: [...form.features]
    })
  }

  showPlanModal.value = false
}

function deletePlan(id) {
  if (confirm('Permanently decommission this billing tier?')) {
    subscriptionPlans.value = subscriptionPlans.value.filter(p => p.id !== id)
  }
}

onMounted(() => {
  loadPlans()
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
::-webkit-scrollbar { width: 0px; }
</style>
