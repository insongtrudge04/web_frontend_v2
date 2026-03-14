<template>
  <div class="min-h-screen pb-20 px-6 md:px-12 pt-10" style="background: var(--color-bg);">
    <!-- Header Area -->
    <div class="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <div class="flex items-center gap-3 mb-3">
          <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">Revenue & Scale</span>
          <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">• Plan & Billing Control</span>
        </div>
        <h1 class="text-[42px] font-black tracking-tight leading-none" style="color: var(--color-text-primary);">Subscriptions</h1>
      </div>

      <div class="flex items-center gap-4">
        <button 
          @click="openCreateModal"
          class="h-14 bg-black text-[#10B981] px-10 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20"
        >
          <Plus :size="18" /> Create Tier
        </button>
      </div>
    </div>

    <!-- Tier Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div 
        v-for="plan in subscriptionPlans" 
        :key="plan.id" 
        class="group relative p-10 rounded-[56px] border shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
        style="background: var(--color-card-bg); border-color: var(--color-border);"
      >
        <!-- Dynamic Glow -->
        <div class="absolute -right-20 -top-20 w-64 h-64 opacity-5 rounded-full blur-3xl transition-all duration-700" :style="{ background: plan.color }"></div>

        <div class="relative z-10 flex flex-col h-full">
          <!-- Card Header -->
          <div class="flex justify-between items-start mb-10">
            <div class="w-16 h-16 rounded-3xl flex items-center justify-center border shadow-inner" :style="{ background: plan.color + '10', borderColor: plan.color + '20' }">
               <Package :size="32" :style="{ color: plan.color }" class="opacity-80" />
            </div>
            <div class="flex flex-col items-end">
               <span 
                v-if="plan.isDefault"
                class="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
               >
                 Default Tier
               </span>
               <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-2">{{ plan.tenants || 0 }} Active Campuses</span>
            </div>
          </div>

          <!-- Pricing -->
          <div class="mb-10">
            <h3 class="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">{{ plan.name }}</h3>
            <div class="flex items-baseline gap-2">
              <span class="text-[44px] font-black tracking-tighter" style="color: var(--color-text-primary);">${{ plan.price }}</span>
              <span class="text-xs font-bold text-zinc-500 uppercase">/ per cycle</span>
            </div>
          </div>

          <!-- Features -->
          <div class="space-y-4 mb-12 flex-grow">
            <div 
              v-for="feature in plan.features" 
              :key="feature" 
              class="flex items-center gap-4 group/item"
            >
              <div class="w-1.5 h-1.5 rounded-full transition-all group-hover/item:scale-150" :style="{ background: plan.color }"></div>
              <span class="text-[13px] font-bold" style="color: var(--color-text-primary);">{{ feature }}</span>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-2">
            <button 
              @click="openEditModal(plan)"
              class="flex-1 h-14 rounded-2xl bg-black text-white font-black text-[11px] uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20"
            >
              Configure
            </button>
            <button 
              v-if="!plan.isDefault"
              @click="deletePlan(plan.id)"
              class="w-14 h-14 rounded-2xl bg-red-500/5 border border-red-500/10 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all"
            >
              <Trash2 :size="18" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Plan Modal -->
    <Transition name="fade">
      <div v-if="showPlanModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/90 backdrop-blur-xl" @click="showPlanModal = false"></div>
        <div class="relative w-full max-w-2xl p-12 rounded-[56px] border shadow-2xl space-y-10" style="background: var(--color-card-bg); border-color: var(--color-border);">
          <div>
            <h2 class="text-3xl font-black mb-2" style="color: var(--color-text-primary);">{{ isEditing ? 'Edit Subscription Tier' : 'New Tier Definition' }}</h2>
            <p class="text-sm font-bold text-zinc-500">Configure parameters for billing cycles and campus capacity.</p>
          </div>
          
          <div class="space-y-8">
            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Tier Designation</label>
                <input v-model="form.name" type="text" placeholder="e.g. Enterprise" class="w-full h-16 px-8 rounded-2xl bg-white/5 border-none outline-none font-bold text-lg" style="color: var(--color-text-primary);" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Monthly Quote ($)</label>
                <input v-model="form.price" type="text" placeholder="599.00" class="w-full h-16 px-8 rounded-2xl bg-white/5 border-none outline-none font-bold text-lg" style="color: var(--color-text-primary);" />
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Brand Accent (Hex Code)</label>
              <div class="flex gap-4">
                <input v-model="form.color" type="text" placeholder="#6366F1" class="flex-1 h-14 px-8 rounded-2xl bg-white/5 border-none outline-none font-bold" style="color: var(--color-text-primary);" />
                <div class="w-14 h-14 rounded-2xl border border-white/10 shadow-lg" :style="{ backgroundColor: form.color }"></div>
              </div>
            </div>

            <div class="space-y-4">
              <label class="text-[10px] font-black uppercase tracking-widest ml-1 text-zinc-500">Included Features</label>
              <div v-for="(feature, idx) in form.features" :key="idx" class="flex gap-3">
                <input v-model="form.features[idx]" type="text" class="flex-1 h-12 px-6 rounded-xl bg-black/20 text-white border-none outline-none font-bold text-sm" />
                <button @click="removeFeature(idx)" class="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"><X :size="16" /></button>
              </div>
              <button @click="addFeature" class="w-full py-4 rounded-xl border border-dashed border-white/10 text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:border-indigo-500/50 hover:text-indigo-400 transition-all flex items-center justify-center gap-2">
                <Plus :size="14" /> Add Feature
              </button>
            </div>
          </div>

          <div class="flex gap-4 pt-4">
            <button @click="showPlanModal = false" class="flex-1 py-5 rounded-full font-black text-xs uppercase tracking-widest text-zinc-500">Abort</button>
            <button @click="savePlan" class="flex-1 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] bg-[#10B981] text-white hover:scale-105 active:scale-95 transition-all shadow-xl shadow-emerald-500/20">
              {{ isEditing ? 'Update Tier' : 'Create Tier' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { Package, Plus, Trash2, X } from 'lucide-vue-next'

const subscriptionPlans = ref([])
const showPlanModal = ref(false)
const isEditing = ref(false)
const currentPlanId = ref(null)

const defaultPlans = [
    { id: 1, name: 'Standard', price: '299', tenants: 28, color: '#6366F1', isDefault: true, features: ['Up to 5k Students', 'Local Support', 'Basic Analytics'] },
    { id: 2, name: 'Advanced', price: '599', tenants: 12, color: '#10B981', features: ['Up to 15k Students', 'FaceRec Cloud Ready', 'Priority Support'] },
    { id: 3, name: 'Enterprise', price: '1,299', tenants: 2, color: '#F59E0B', features: ['Unlimited Scale', 'SLA Guarantee', 'Dedicated Node'] }
]

const form = reactive({ name: '', price: '', color: '#6366F1', features: [] })

function loadPlans() {
  const saved = localStorage.getItem('aura_subscription_plans')
  subscriptionPlans.value = saved ? JSON.parse(saved) : [...defaultPlans]
}

watch(subscriptionPlans, (newVal) => {
  localStorage.setItem('aura_subscription_plans', JSON.stringify(newVal))
}, { deep: true })

function openCreateModal() {
  isEditing.value = false; currentPlanId.value = null
  Object.assign(form, { name: '', price: '', color: '#6366F1', features: ['Core Module'] })
  showPlanModal.value = true
}

function openEditModal(plan) {
  isEditing.value = true; currentPlanId.value = plan.id
  Object.assign(form, { name: plan.name, price: plan.price, color: plan.color, features: [...plan.features] })
  showPlanModal.value = true
}

function addFeature() { form.features.push('New Capability...') }
function removeFeature(idx) { form.features.splice(idx, 1) }

function savePlan() {
  if (!form.name || !form.price) return
  if (isEditing.value) {
    const idx = subscriptionPlans.value.findIndex(p => p.id === currentPlanId.value)
    if (idx !== -1) subscriptionPlans.value[idx] = { ...subscriptionPlans.value[idx], ...form, features: [...form.features] }
  } else {
    subscriptionPlans.value.push({ id: Date.now(), ...form, tenants: 0, features: [...form.features] })
  }
  showPlanModal.value = false
}

function deletePlan(id) {
  if (confirm('Permanently deleting this tier will affect active campuses. Proceed?')) {
    subscriptionPlans.value = subscriptionPlans.value.filter(p => p.id !== id)
  }
}

onMounted(loadPlans)
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.fade-enter-from, .fade-leave-to { opacity: 0; }
::-webkit-scrollbar { width: 0px; }
</style>
