<template>
  <div class="fixed top-20 right-4 md:right-10 z-[100] w-full max-w-sm overflow-hidden rounded-[32px] border shadow-2xl transition-all duration-300 transform origin-top-right" style="background: var(--color-card-bg); border-color: var(--color-border);">
    <div class="p-6 border-b flex justify-between items-center" style="border-color: var(--color-border);">
      <h3 class="text-xl font-black" style="color: var(--color-text-primary);">Notifications</h3>
      <button @click="markAllAsRead" class="text-xs font-black uppercase tracking-widest text-[var(--color-primary)] hover:opacity-80 transition-opacity">Mark all as read</button>
    </div>

    <div class="max-h-[400px] overflow-y-auto scrollbar-hide">
      <div v-if="notifications.length === 0" class="p-12 text-center opacity-40">
        <BellOff :size="48" class="mx-auto mb-4" />
        <p class="font-bold">No notifications yet</p>
      </div>
      
      <div v-else class="flex flex-col">
        <div 
          v-for="notif in notifications" 
          :key="notif.id"
          class="p-5 border-b last:border-0 transition-colors flex gap-4 relative group"
          :class="notif.is_read ? 'opacity-60' : 'bg-[var(--color-primary)]/5'"
          style="border-color: var(--color-border);"
          @click="handleMarkRead(notif.id)"
        >
          <div class="shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center" :class="getTypeClass(notif.type)">
            <component :is="getTypeIcon(notif.type)" :size="18" />
          </div>
          <div class="flex-1 min-w-0">
            <h4 class="font-black text-sm truncate" style="color: var(--color-text-primary);">{{ notif.title }}</h4>
            <p class="text-xs font-medium mt-1 leading-relaxed" style="color: var(--color-text-muted);">{{ notif.message }}</p>
            <span class="text-[10px] font-bold mt-2 block opacity-40" style="color: var(--color-text-muted);">{{ formatTime(notif.created_at) }}</span>
          </div>
          <!-- Unread dot -->
          <div v-if="!notif.is_read" class="w-2 h-2 rounded-full bg-[var(--color-primary)] absolute right-5 top-5"></div>
        </div>
      </div>
    </div>
    
    <div class="p-4 bg-black/10 flex justify-center">
      <button class="text-[10px] font-black uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity" style="color: var(--color-text-primary);">View All Notifications</button>
    </div>
  </div>
</template>

<script setup>
import { BellOff, Calendar, Info, AlertTriangle, CheckCircle } from 'lucide-vue-next'
import { useNotifications } from '@/composables/useNotifications.js'

const { notifications, markAsRead, markAllAsRead } = useNotifications()

function handleMarkRead(id) {
  markAsRead(id)
}

function getTypeIcon(type) {
  switch (type) {
    case 'event': return Calendar
    case 'announcement': return Info
    case 'warning': return AlertTriangle
    default: return CheckCircle
  }
}

function getTypeClass(type) {
  switch (type) {
    case 'event': return 'bg-indigo-500/10 text-indigo-500'
    case 'announcement': return 'bg-blue-500/10 text-blue-500'
    case 'warning': return 'bg-amber-500/10 text-amber-500'
    default: return 'bg-emerald-500/10 text-emerald-500'
  }
}

function formatTime(iso) {
  const date = new Date(iso)
  const now = new Date()
  const diff = now - date
  
  if (diff < 60000) return 'Just now'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
  return date.toLocaleDateString()
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar { display: none; }
</style>
