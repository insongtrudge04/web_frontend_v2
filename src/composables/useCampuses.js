import { ref, watch } from 'vue'
import { mockCampuses } from '@/data/mockData.js'

// Try to load from localStorage, otherwise use mock data
let initialCampuses = mockCampuses
try {
    const saved = localStorage.getItem('aura_campuses')
    if (saved) {
        initialCampuses = JSON.parse(saved)
    }
} catch (e) {
    console.error('Failed to parse saved campuses:', e)
}

// Create a globally shared ref
const campuses = ref((Array.isArray(initialCampuses) ? initialCampuses : []).map(campus => {
    // Sync real student counts from localStorage
    const savedStudents = localStorage.getItem(`aura_students_${campus.id}`)
    if (savedStudents) {
        try {
            const studentsList = JSON.parse(savedStudents)
            return {
                ...campus,
                students: studentsList.length
            }
        } catch (e) {
            console.error(`Error syncing students for campus ${campus.id}:`, e)
        }
    }
    return campus
}))

// Watch for changes and save to localStorage
watch(campuses, (newVal) => {
    localStorage.setItem('aura_campuses', JSON.stringify(newVal))
}, { deep: true })

export function useCampuses() {
    function addCampus(campus) {
        campuses.value.unshift({
            ...campus,
            id: Date.now(), // Unique ID
            students: 0,
            staff: 0,
            status: 'Active'
        })
    }

    function updateCampus(id, updatedData) {
        const index = campuses.value.findIndex(c => c.id === id)
        if (index !== -1) {
            campuses.value[index] = { ...campuses.value[index], ...updatedData }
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

    // Listen for storage changes (e.g. students added in another tab/window)
    window.addEventListener('storage', (e) => {
        if (e.key && e.key.startsWith('aura_students_')) {
            refreshStudentCounts()
        }
    })

    return {
        campuses,
        addCampus,
        updateCampus,
        refreshStudentCounts
    }
}
