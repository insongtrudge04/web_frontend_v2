import { ref, computed, watch } from 'vue'
import { mockNotifications } from '@/data/mockData.js'

// Try to load from localStorage, otherwise use mock data
let initialNotifications = mockNotifications
try {
    const saved = localStorage.getItem('aura_notifications')
    if (saved) {
        initialNotifications = JSON.parse(saved)
    }
} catch (e) {
    console.error('Failed to parse saved notifications:', e)
}

// Globally shared state
const notifications = ref(initialNotifications)

// Watch for changes and save to localStorage
watch(notifications, (newVal) => {
    localStorage.setItem('aura_notifications', JSON.stringify(newVal))
}, { deep: true })

export function useNotifications() {
    // Current user context for filtering
    const userJSON = localStorage.getItem('aura_user')
    const userRolesJSON = localStorage.getItem('aura_user_roles')
    
    const currentUser = userJSON ? JSON.parse(userJSON) : null
    const userRoles = userRolesJSON ? JSON.parse(userRolesJSON).map(r => r.role.name) : []

    // Filtered notifications based on audience
    const filteredNotifications = computed(() => {
        return notifications.value.filter(n => {
            // If no target set, show to all (backward compatibility)
            if (!n.target_audience || n.target_audience === 'all') return true
            
            // If super admin, show everything
            if (userRoles.includes('super-admin')) return true

            // Target Students
            if (n.target_audience === 'students' && userRoles.includes('student')) return true
            
            // Target Admins
            if (n.target_audience === 'admins' && userRoles.includes('campus-admin')) return true
            
            // Target Staff
            if (n.target_audience === 'staff' && userRoles.includes('staff')) return true

            return false
        })
    })

    const unreadCount = computed(() => filteredNotifications.value.filter(n => !n.is_read).length)

    async function fetchNotifications() {
        return filteredNotifications.value
    }

    async function markAsRead(notificationId) {
        const index = notifications.value.findIndex(n => n.id === notificationId)
        if (index !== -1) {
            notifications.value[index].is_read = true
        }
    }

    async function markAllAsRead() {
        const idsToUpdate = filteredNotifications.value.map(n => n.id)
        notifications.value = notifications.value.map(n => {
            if (idsToUpdate.includes(n.id)) {
                return { ...n, is_read: true }
            }
            return n
        })
    }

    async function addNotification(notification) {
        notifications.value.unshift({
            id: Date.now(),
            created_at: new Date().toISOString(),
            is_read: false,
            target_audience: 'all', // default
            ...notification
        })
    }

    return {
        notifications: filteredNotifications, // Return the filtered version
        unreadCount,
        fetchNotifications,
        markAsRead,
        markAllAsRead,
        addNotification
    }
}
