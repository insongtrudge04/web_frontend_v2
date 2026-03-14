import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api.js'

export function useAuth() {
    const router = useRouter()
    const userJSON = localStorage.getItem('aura_user')
    const user = ref(userJSON ? JSON.parse(userJSON) : null)
    const isLoading = ref(false)
    const error = ref(null)

    async function login(email, password) {
        isLoading.value = true
        error.value = null

        // 🟢 DEVELOPMENT BYPASS: Super Admin
        if (email === 'superadmin@aura.edu' && password === 'admin123') {
            const mockToken = 'aura_dev_token_superadmin'
            const mockRoles = [{ role: { id: 1, name: 'super_admin' } }]
            const mockUserObj = { id: 1, first_name: 'Super', last_name: 'Admin', email }
            
            localStorage.setItem('aura_token', mockToken)
            localStorage.setItem('aura_user_roles', JSON.stringify(mockRoles))
            localStorage.setItem('aura_user', JSON.stringify(mockUserObj))
            user.value = mockUserObj
            
            router.push({ name: 'SuperAdminDashboard' })
            isLoading.value = false
            return
        }

        // 🟡 DEVELOPMENT BYPASS: Campus Admins
        const savedCampuses = localStorage.getItem('aura_campuses')
        if (savedCampuses) {
            try {
                const campuses = JSON.parse(savedCampuses)
                const targetCampus = campuses.find(c => c.admin?.email === email && c.admin?.password === password)
                
                if (targetCampus) {
                    const mockToken = `aura_dev_token_${targetCampus.id}`
                    const mockRoles = [{ role: { id: 3, name: 'admin' } }]
                    const mockUserObj = { 
                        id: targetCampus.id + 1000, 
                        first_name: targetCampus.admin.name.split(' ')[0], 
                        last_name: targetCampus.admin.name.split(' ').slice(1).join(' '),
                        email 
                    }
                    
                    localStorage.setItem('aura_token', mockToken)
                    localStorage.setItem('aura_user_roles', JSON.stringify(mockRoles))
                    localStorage.setItem('aura_user', JSON.stringify(mockUserObj))
                    user.value = mockUserObj

                    localStorage.setItem('aura_impersonate_school_id', targetCampus.id)
                    localStorage.setItem('aura_impersonate_school_name', targetCampus.name)
                    localStorage.setItem('aura_impersonate_school_logo', targetCampus.logo)
                    
                    router.push('/admin')
                    isLoading.value = false
                    return
                }
            } catch (e) {
                console.error('Bypass check error:', e)
            }
        }

        // 🔵 DEVELOPMENT BYPASS: Students
        const allKeys = Object.keys(localStorage)
        const studentKeys = allKeys.filter(k => k.startsWith('aura_students_'))
        
        for (const key of studentKeys) {
            try {
                const students = JSON.parse(localStorage.getItem(key))
                const targetStudent = students.find(s => 
                    s.email.toLowerCase().trim() === email.toLowerCase().trim() && 
                    s.password.trim() === password.trim()
                )
                
                if (targetStudent) {
                    const schoolId = key.split('_')[2]
                    const mockToken = `aura_student_token_${targetStudent.id}`
                    
                    // Use roles from student object if they exist, otherwise default to student role
                    const mockRoles = targetStudent.roles || [{ role: { id: 4, name: 'student' } }]
                    
                    const mockUserObj = { 
                        id: targetStudent.id,
                        first_name: targetStudent.first_name,
                        last_name: targetStudent.last_name,
                        email: targetStudent.email,
                        student_profile: { 
                            school_id: parseInt(schoolId),
                            student_id: targetStudent.student_id,
                            ssg_id: targetStudent.ssg_id, // Pass Unique SSG ID
                            ssg_role_id: targetStudent.ssg_role_id, 
                            year_level: targetStudent.year_level || 'N/A',
                            department: { name: targetStudent.department || 'N/A' },
                            program: { name: targetStudent.program || 'N/A' }
                        }
                    }
                    
                    localStorage.setItem('aura_token', mockToken)
                    localStorage.setItem('aura_user_roles', JSON.stringify(mockRoles))
                    localStorage.setItem('aura_user', JSON.stringify(mockUserObj))
                    user.value = mockUserObj

                    // Clear any impersonation data if a real student logs in
                    localStorage.removeItem('aura_impersonate_school_id')
                    localStorage.removeItem('aura_impersonate_school_name')
                    localStorage.removeItem('aura_impersonate_school_logo')
                    
                    // Redirect based on role
                    if (mockRoles.some(r => r?.role?.name === 'ssg')) {
                        router.push({ name: 'SSGPortal' })
                    } else {
                        router.push({ name: 'Home' })
                    }
                    
                    isLoading.value = false
                    return
                }
            } catch (e) {
                console.warn('Error parsing student key:', key, e)
            }
        }

        try {
            const response = await api.post('/login', { email, password })
            
            if (response.data && response.data.access_token) {
                localStorage.setItem('aura_token', response.data.access_token)
                
                if (response.data.roles) {
                    localStorage.setItem('aura_user_roles', JSON.stringify(response.data.roles))
                }
                
                // Store simulated user info from API
                const userData = response.data.user || { email }
                localStorage.setItem('aura_user', JSON.stringify(userData))
                user.value = userData
                
                const roles = response.data.roles || []
                if (roles.some(r => r?.role?.name === 'super_admin' || r?.role?.name === 'superadmin')) {
                    router.push({ name: 'SuperAdminDashboard' })
                } else if (roles.some(r => r?.role?.name === 'ssg')) {
                    router.push({ name: 'SSGPortal' })
                } else {
                    router.push({ name: 'Home' })
                }
            } else {
                throw new Error('Login failed. No token received.')
            }
        } catch (err) {
            console.error('Login error:', err)
            error.value = err.response?.data?.detail || err.message || 'Login failed.'
        } finally {
            isLoading.value = false
        }
    }

    function logout() {
        localStorage.removeItem('aura_token')
        localStorage.removeItem('aura_user_roles')
        localStorage.removeItem('aura_user')
        localStorage.removeItem('aura_impersonate_school_id')
        localStorage.removeItem('aura_impersonate_school_name')
        localStorage.removeItem('aura_impersonate_school_logo')
        user.value = null
        router.push({ name: 'Login' })
    }

    return { login, logout, isLoading, error, user }
}
