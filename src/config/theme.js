import { ref } from 'vue'

/**
 * Global Dark Mode State
 */
export const isDarkMode = ref(localStorage.getItem('aura_dark_mode') === 'true')
export const activeAuraLogo = ref('/logos/aura_logo_white.png')
let currentActiveTheme = null

/**
 * Modern "Aura Premium" Theme Core
 * Supports both sophisticated deep slates and clean modern light.
 */
export const defaultTheme = {
    primaryColor: '#6366F1',       
    primaryDark: '#4F46E5',        
    primaryText: '#FFFFFF',        
    schoolName: 'Aura Intelligence',
    schoolSlogan: 'Advanced Campus Infrastructure',
    schoolLogo: '/logos/university_logo.svg',

    // Fixed Aura system colors (Base)
    background: '#F8FAFC',
    surfaceColor: '#FFFFFF',
    navColor: '#0F172A',
    navActiveColor: '#6366F1',
    textPrimary: '#0F172A',
    textSecondary: '#64748B',
    textMuted: '#94A3B8',
}

export function loadTheme(schoolSettings = null) {
    const impersonateId = localStorage.getItem('aura_impersonate_school_id')
    const impersonateName = localStorage.getItem('aura_impersonate_school_name')
    const impersonateLogo = localStorage.getItem('aura_impersonate_school_logo')

    if (impersonateId) {
        const isJrmsu = parseInt(impersonateId) === 2
        return {
            ...defaultTheme,
            primaryColor: isJrmsu ? '#00205B' : defaultTheme.primaryColor,
            primaryDark: isJrmsu ? '#00153D' : defaultTheme.primaryDark,
            schoolName: impersonateName || defaultTheme.schoolName,
            schoolLogo: impersonateLogo || defaultTheme.schoolLogo,
        }
    }
    return defaultTheme
}

export function toggleDarkMode() {
    isDarkMode.value = !isDarkMode.value
    localStorage.setItem('aura_dark_mode', isDarkMode.value)
    if (currentActiveTheme) {
        applyTheme(currentActiveTheme)
    }
}

/**
 * Apply theme CSS variables to the document root.
 */
export function applyTheme(theme) {
    currentActiveTheme = theme
    const root = document.documentElement

    // Theme Logic for both Modes
    let bgColor, surfaceColor, textPrimary, textSecondary, navPillBg, profileBg, cardBg, borderColor, inputBg;

    if (isDarkMode.value) {
        // Sophisticated "Not So Dark" (Deep Slate/Navy)
        bgColor = '#0B0F1A'
        cardBg = '#151C2C'
        surfaceColor = '#151C2C'
        textPrimary = '#F8FAFC'
        textSecondary = '#94A3B8'
        navPillBg = '#1E293B'
        profileBg = '#1E293B'
        borderColor = 'rgba(255,255,255,0.06)'
        inputBg = '#1E293B'
    } else {
        // Professional Modern Light
        bgColor = '#F8FAFC'
        cardBg = '#FFFFFF'
        surfaceColor = '#FFFFFF'
        textPrimary = '#0F172A'
        textSecondary = '#64748B'
        navPillBg = '#FFFFFF'
        profileBg = '#F1F5F9'
        borderColor = 'rgba(0,0,0,0.06)'
        inputBg = 'rgba(0,0,0,0.04)'
    }

    root.style.setProperty('--color-primary', theme.primaryColor)
    root.style.setProperty('--color-primary-dark', theme.primaryDark)
    root.style.setProperty('--color-primary-text', theme.primaryText)
    root.style.setProperty('--color-bg', bgColor)
    root.style.setProperty('--color-surface', surfaceColor)
    root.style.setProperty('--color-card-bg', cardBg)
    root.style.setProperty('--color-profile-bg', profileBg)
    root.style.setProperty('--color-nav-pill-bg', navPillBg)
    root.style.setProperty('--color-nav', isDarkMode.value ? '#FFFFFF' : theme.navColor)
    root.style.setProperty('--color-nav-active', theme.navActiveColor)
    root.style.setProperty('--color-text-primary', textPrimary)
    root.style.setProperty('--color-text-secondary', textSecondary)
    root.style.setProperty('--color-text-muted', isDarkMode.value ? '#64748B' : '#94A3B8')
    root.style.setProperty('--color-border', borderColor)
    root.style.setProperty('--color-input-bg', inputBg)

    // Contrast logic
    root.style.setProperty('--color-text-always-dark', isDarkMode.value ? '#FFFFFF' : '#0A0A0A')
    const bannerTextColor = getContrastYIQ(theme.primaryColor)
    root.style.setProperty('--color-banner-text', bannerTextColor)

    activeAuraLogo.value = isDarkMode.value || bannerTextColor === '#FFFFFF'
        ? '/logos/aura_logo_white.png'
        : '/logos/aura_logo_black.png'
}

function getContrastYIQ(hexcolor) {
    hexcolor = hexcolor.replace('#', '')
    if (hexcolor.length === 3) {
        hexcolor = hexcolor[0] + hexcolor[0] + hexcolor[1] + hexcolor[1] + hexcolor[2] + hexcolor[2]
    }
    const r = parseInt(hexcolor.substr(0, 2), 16)
    const g = parseInt(hexcolor.substr(2, 2), 16)
    const b = parseInt(hexcolor.substr(4, 2), 16)
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000
    return (yiq >= 128) ? '#0A0A0A' : '#FFFFFF'
}
