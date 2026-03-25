import { ref, watch, computed } from 'vue'
import { mockSsgRoles, mockSsgMembers, mockPendingEvents, mockAnnouncements } from '@/data/mockData.js'

// --- Global mapping to allow cross-campus access (e.g. for Super Admin) ---
const ssgState = ref({}) 

export function useSSG() {
    const schoolId = localStorage.getItem('aura_impersonate_school_id') || 
                   JSON.parse(localStorage.getItem('aura_user') || '{}')?.student_profile?.school_id || '0'

    // Get current school's state or initialize it
    if (!ssgState.value[schoolId]) {
        const savedRoles = localStorage.getItem(`aura_ssg_roles_${schoolId}`)
        const savedMembers = localStorage.getItem(`aura_ssg_members_${schoolId}`)
        const savedEvents = localStorage.getItem(`aura_ssg_events_${schoolId}`)
        const savedAnn = localStorage.getItem(`aura_ssg_announcements_${schoolId}`)

        ssgState.value[schoolId] = {
            roles: savedRoles ? JSON.parse(savedRoles) : [...mockSsgRoles],
            members: savedMembers ? JSON.parse(savedMembers) : [...mockSsgMembers],
            pendingEvents: savedEvents ? JSON.parse(savedEvents) : [...mockPendingEvents],
            announcements: savedAnn ? JSON.parse(savedAnn) : [...mockAnnouncements]
        }
    }

    const current = ssgState.value[schoolId]

    // Watchers for persistence (scoped to schoolId)
    watch(() => ssgState.value[schoolId], (newVal) => {
        if (!newVal) return
        localStorage.setItem(`aura_ssg_roles_${schoolId}`, JSON.stringify(newVal.roles))
        localStorage.setItem(`aura_ssg_members_${schoolId}`, JSON.stringify(newVal.members))
        localStorage.setItem(`aura_ssg_events_${schoolId}`, JSON.stringify(newVal.pendingEvents))
        localStorage.setItem(`aura_ssg_announcements_${schoolId}`, JSON.stringify(newVal.announcements))
    }, { deep: true })

    async function getRoles() { return current.roles }
    async function addRole(role) {
        current.roles.push({ id: Date.now(), permissions: [], ...role })
    }
    async function updateRole(roleId, data) {
        const idx = current.roles.findIndex(r => r.id === roleId)
        if (idx !== -1) current.roles[idx] = { ...current.roles[idx], ...data }
    }

    async function getMembers() { return current.members }
    async function assignMember(memberData) {
        current.members.unshift({ id: Date.now(), ...memberData, status: 'Active' })
    }
    async function updateMember(memberId, data) {
        const idx = current.members.findIndex(m => m.id === memberId)
        if (idx !== -1) current.members[idx] = { ...current.members[idx], ...data }
    }
    async function removeMember(memberId) {
        current.members = current.members.filter(m => m.id !== memberId)
        ssgState.value[schoolId].members = current.members
    }

    async function getPendingEvents() { return current.pendingEvents }
    async function createEvent(eventData) {
        current.pendingEvents.unshift({ id: Date.now(), status: 'pending', ...eventData })
    }

    async function approveEvent(eventId) {
        const idx = current.pendingEvents.findIndex(e => e.id === eventId)
        if (idx !== -1) {
            current.pendingEvents[idx].status = 'upcoming'
            return current.pendingEvents[idx]
        }
    }

    async function rejectEvent(eventId) {
        const idx = current.pendingEvents.findIndex(e => e.id === eventId)
        if (idx !== -1) current.pendingEvents[idx].status = 'rejected'
    }

    async function createAnnouncement(data) {
        current.announcements.unshift({ id: Date.now(), date: new Date().toISOString(), is_read: false, ...data })
    }
    async function getAnnouncements() { return current.announcements }

    // Helper to find the "Leader" (President/highest role) for the campus
    function getLead() {
        if (!current.members.length) return null
        // Sort roles so President (ID 1) is priority
        const rolesList = [...current.roles].sort((a, b) => a.id - b.id)
        for (const role of rolesList) {
            const member = current.members.find(m => m.role_id === role.id)
            if (member) return { ...member, roleName: role.name }
        }
        return current.members[0]
    }

    return {
        roles: computed(() => current.roles),
        members: computed(() => current.members),
        pendingEvents: computed(() => current.pendingEvents),
        announcements: computed(() => current.announcements),
        getRoles, addRole, updateRole, 
        getMembers, assignMember, updateMember, removeMember,
        getPendingEvents, createEvent, approveEvent, rejectEvent,
        createAnnouncement, getAnnouncements,
        getLead
    }
}
