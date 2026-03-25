import { ref, watch } from 'vue'
import { mockCampuses } from '@/data/mockData.js'

// Help prevent references to mock data from being modified
const STORAGE_KEY = 'aura_campuses'

// Load initial state
const getInitialState = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved !== null) {
            const parsed = JSON.parse(saved)
            if (Array.isArray(parsed)) return parsed
        }
    } catch (e) {
        console.error('Failed to load campuses from storage:', e)
    }
    return [...mockCampuses] // Fallback to mock
}

// Global state
const campuses = ref(getInitialState().map(campus => {
    // Sync student counts from their own keys
    const savedStudents = localStorage.getItem(`aura_students_${campus.id}`)
    if (savedStudents) {
        try {
            const list = JSON.parse(savedStudents)
            return { ...campus, students: list.length }
        } catch (e) {}
    }
    return campus
}))

// Immediate save helper
const saveToStorage = () => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(campuses.value))
    } catch (e) {
        console.error('Failed to save campuses to storage:', e)
    }
}

// Sync watch (as backup)
watch(campuses, () => saveToStorage(), { deep: true })

export function useCampuses() {
    function addCampus(campus) {
        const newCampus = {
            ...campus,
            id: Date.now(),
            students: 0,
            staff: 0,
            status: 'Active'
        }
        campuses.value.unshift(newCampus)
        saveToStorage() // Force immediate save
    }

    function updateCampus(id, updatedData) {
        const index = campuses.value.findIndex(c => c.id === id)
        if (index !== -1) {
            campuses.value[index] = { ...campuses.value[index], ...updatedData }
            saveToStorage() // Force immediate save
        }
    }

    function deleteCampus(id) {
        const index = campuses.value.findIndex(c => c.id === id)
        if (index !== -1) {
            campuses.value.splice(index, 1)
            
            // Cascaded Cleanup
            localStorage.removeItem(`aura_students_${id}`)
            localStorage.removeItem(`aura_campus_branding_${id}`)
            localStorage.removeItem(`aura_ssg_members_${id}`)
            localStorage.removeItem(`aura_ssg_roles_${id}`)
            
            saveToStorage() // Force immediate save
        }
    }

    function refreshStudentCounts() {
        campuses.value = campuses.value.map(campus => {
            const savedStudents = localStorage.getItem(`aura_students_${campus.id}`)
            if (savedStudents) {
                try {
                    const studentsList = JSON.parse(savedStudents)
                    return { ...campus, students: studentsList.length }
                } catch (e) {}
            }
            return campus
        })
    }

    // Listen for storage changes
    window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY) {
            const newVal = JSON.parse(e.newValue)
            if (newVal) campuses.value = newVal
        }
        if (e.key && e.key.startsWith('aura_students_')) {
            refreshStudentCounts()
        }
    })

    return {
        campuses,
        addCampus,
        updateCampus,
        deleteCampus,
        refreshStudentCounts
    }
}
