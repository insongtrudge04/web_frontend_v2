/**
 * Mock Data - SYSTEM PRESET
 * Campuses and SSG Structure are included. 
 * Students, Events, and Announcements are empty.
 */

// ─── Core User (Super Admin Only) ───────────────────────────────────────────
export const mockSuperAdminUser = {
    id: 1,
    email: 'superadmin@aura.edu',
    first_name: 'Super',
    last_name: 'Admin',
    middle_name: null,
    is_active: true,
    created_at: new Date().toISOString(),
    school_id: null,
    roles: [
        { role: { id: 1, name: 'super_admin' } },
    ],
    ssg_profile: null,
    student_profile: null,
}

// Current Session Context
export const mockCurrentUser = mockSuperAdminUser

// ─── Data Containers ────────────────────────────────────────────────────────
export const mockEvents = []
export const mockAnnouncements = []
export const mockNotifications = []
export const mockPendingEvents = []
export const mockSsgMembers = []

// ─── Campuses & Admins ──────────────────────────────────────────────────────
export const mockCampuses = [
  {
    id: 1,
    name: 'Rizal Technological University',
    location: 'Mandaluyong, Philippines',
    logo: '/logos/university_logo.svg',
    color: '#6366F1',
    plan: 'Enterprise',
    students: 0,
    admin: {
      name: 'RTU Admin',
      email: 'admin@rtu.edu.ph',
      password: 'admin123'
    }
  },
  {
    id: 2,
    name: 'Jose Rizal Memorial State University',
    location: 'Dapitan City, Philippines',
    logo: '/logos/university_logo.svg',
    color: '#10B981',
    plan: 'Advanced',
    students: 0,
    admin: {
      name: 'JRMSU Admin',
      email: 'admin@jrmsu.edu.ph',
      password: 'admin123'
    }
  }
]

// ─── System Roles ───────────────────────────────────────────────────────────
export const mockSsgRoles = [
  { id: 1, name: 'President', permissions: ['create_event', 'approve_event', 'post_announcement', 'manage_roles'] },
  { id: 2, name: 'Vice President', permissions: ['create_event', 'post_announcement'] },
  { id: 3, name: 'Secretary', permissions: ['create_event', 'post_announcement'] },
  { id: 4, name: 'Treasurer', permissions: ['create_event'] },
  { id: 5, name: 'Auditor', permissions: ['create_event'] },
  { id: 6, name: 'PIO', permissions: ['post_announcement'] },
]

// ─── Default Settings Fallbacks ─────────────────────────────────────────────
export const mockRtuSettings = {
    school_id: 1,
    school_name: 'Rizal Technological University',
    primary_color: '#6366F1',
    secondary_color: '#0A0A0A',
    accent_color: '#4F46E5',
    logo_url: '/logos/university_logo.svg',
}

export const mockJrmsuSettings = {
  school_id: 2,
  school_name: 'Jose Rizal Memorial State University',
  primary_color: '#10B981',
  secondary_color: '#0A0A0A',
  accent_color: '#059669',
  logo_url: '/logos/university_logo.svg',
}

export const mockSchoolSettings = mockRtuSettings

// Placeholder for logic that might still reference these
export const mockRtuUser = mockSuperAdminUser
export const mockJrmsuUser = mockSuperAdminUser
