import api from './api'

export const eventService = {
  async getEvents(params = {}) {
    const token = localStorage.getItem('aura_token')
    if (token && (token.startsWith('aura_dev_token_') || token.startsWith('aura_student_token_'))) {
      const { mockEvents } = await import('@/data/mockData.js')
      return mockEvents
    }
    const response = await api.get('/events/', { params })
    return response.data
  },
  
  async getOngoingEvents() {
    const token = localStorage.getItem('aura_token')
    if (token && (token.startsWith('aura_dev_token_') || token.startsWith('aura_student_token_'))) {
      const { mockEvents } = await import('@/data/mockData.js')
      return mockEvents.filter(e => e.status === 'ongoing')
    }
    const response = await api.get('/events/ongoing')
    return response.data
  },
  
  async getMyAttendance() {
    const token = localStorage.getItem('aura_token')
    if (token && (token.startsWith('aura_dev_token_') || token.startsWith('aura_student_token_'))) {
      return [] // Return empty array for dev bypass users
    }
    const response = await api.get('/attendance/me/records')
    return response.data
  }
}
