import api from './api'

export const userService = {
  async getMe() {
    const cachedUser = localStorage.getItem('aura_user')
    if (cachedUser) {
      const user = JSON.parse(cachedUser)
      const { mockSsgRoles } = await import('@/data/mockData.js')
      const rolesJSON = localStorage.getItem('aura_user_roles')
      const roles = rolesJSON ? JSON.parse(rolesJSON) : []
      
      return {
        ...user,
        roles: roles,
        is_active: true,
        created_at: new Date().toISOString()
      }
    }

    const response = await api.get('/users/me/')
    return response.data
  },
  
  async updateProfile(profileId, data) {
    const response = await api.patch(`/users/student-profiles/${profileId}`, data)
    return response.data
  }
}
