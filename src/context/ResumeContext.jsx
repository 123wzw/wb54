import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { defaultResume } from '../data/defaultResume'
import { colorThemes, layoutTemplates, fontOptions } from '../data/themes'

const ResumeContext = createContext(null)

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem('resumeData')
    return saved ? JSON.parse(saved) : defaultResume
  })
  
  const [colorTheme, setColorTheme] = useState(() => {
    const saved = localStorage.getItem('colorTheme')
    return saved || 'blue'
  })
  
  const [layout, setLayout] = useState(() => {
    const saved = localStorage.getItem('layout')
    return saved || 'two-column'
  })
  
  const [fontFamily, setFontFamily] = useState(() => {
    const saved = localStorage.getItem('fontFamily')
    return saved || 'modern'
  })

  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData))
  }, [resumeData])

  useEffect(() => {
    localStorage.setItem('colorTheme', colorTheme)
  }, [colorTheme])

  useEffect(() => {
    localStorage.setItem('layout', layout)
  }, [layout])

  useEffect(() => {
    localStorage.setItem('fontFamily', fontFamily)
  }, [fontFamily])

  const updatePersonalInfo = useCallback((field, value) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }))
  }, [])

  const addEducation = useCallback(() => {
    const newItem = {
      id: Date.now().toString(),
      school: '',
      degree: '',
      major: '',
      startDate: '',
      endDate: '',
      description: ''
    }
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newItem]
    }))
  }, [])

  const updateEducation = useCallback((id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }))
  }, [])

  const removeEducation = useCallback((id) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(item => item.id !== id)
    }))
  }, [])

  const addExperience = useCallback(() => {
    const newItem = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: ''
    }
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, newItem]
    }))
  }, [])

  const updateExperience = useCallback((id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }))
  }, [])

  const removeExperience = useCallback((id) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(item => item.id !== id)
    }))
  }, [])

  const addSkill = useCallback(() => {
    const newItem = {
      id: Date.now().toString(),
      name: '',
      level: 70
    }
    setResumeData(prev => ({
      ...prev,
      skills: [...prev.skills, newItem]
    }))
  }, [])

  const updateSkill = useCallback((id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }))
  }, [])

  const removeSkill = useCallback((id) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(item => item.id !== id)
    }))
  }, [])

  const addProject = useCallback(() => {
    const newItem = {
      id: Date.now().toString(),
      name: '',
      role: '',
      startDate: '',
      endDate: '',
      description: '',
      technologies: ''
    }
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, newItem]
    }))
  }, [])

  const updateProject = useCallback((id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }))
  }, [])

  const removeProject = useCallback((id) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(item => item.id !== id)
    }))
  }, [])

  const addLanguage = useCallback(() => {
    const newItem = {
      id: Date.now().toString(),
      name: '',
      level: ''
    }
    setResumeData(prev => ({
      ...prev,
      languages: [...prev.languages, newItem]
    }))
  }, [])

  const updateLanguage = useCallback((id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      languages: prev.languages.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }))
  }, [])

  const removeLanguage = useCallback((id) => {
    setResumeData(prev => ({
      ...prev,
      languages: prev.languages.filter(item => item.id !== id)
    }))
  }, [])

  const addCertification = useCallback(() => {
    const newItem = {
      id: Date.now().toString(),
      name: '',
      date: ''
    }
    setResumeData(prev => ({
      ...prev,
      certifications: [...prev.certifications, newItem]
    }))
  }, [])

  const updateCertification = useCallback((id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }))
  }, [])

  const removeCertification = useCallback((id) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(item => item.id !== id)
    }))
  }, [])

  const resetData = useCallback(() => {
    setResumeData(defaultResume)
  }, [])

  const currentColorTheme = colorThemes.find(t => t.id === colorTheme) || colorThemes[0]
  const currentLayout = layoutTemplates.find(l => l.id === layout) || layoutTemplates[0]
  const currentFont = fontOptions.find(f => f.id === fontFamily) || fontOptions[0]

  const applyTheme = useCallback((themeId) => {
    const theme = colorThemes.find(t => t.id === themeId)
    if (theme) {
      const root = document.documentElement
      root.style.setProperty('--color-primary', theme.colors.primary)
      root.style.setProperty('--color-primary-light', theme.colors.primaryLight)
      root.style.setProperty('--color-primary-dark', theme.colors.primaryDark)
      root.style.setProperty('--color-secondary', theme.colors.secondary)
      root.style.setProperty('--color-background', theme.colors.background)
      root.style.setProperty('--color-surface', theme.colors.surface)
      root.style.setProperty('--color-text', theme.colors.text)
      root.style.setProperty('--color-text-secondary', theme.colors.textSecondary)
    }
  }, [])

  useEffect(() => {
    applyTheme(colorTheme)
  }, [colorTheme, applyTheme])

  const value = {
    resumeData,
    colorTheme,
    layout,
    fontFamily,
    currentColorTheme,
    currentLayout,
    currentFont,
    colorThemes,
    layoutTemplates,
    fontOptions,
    setColorTheme,
    setLayout,
    setFontFamily,
    updatePersonalInfo,
    addEducation,
    updateEducation,
    removeEducation,
    addExperience,
    updateExperience,
    removeExperience,
    addSkill,
    updateSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    addLanguage,
    updateLanguage,
    removeLanguage,
    addCertification,
    updateCertification,
    removeCertification,
    resetData,
    applyTheme
  }

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  )
}

export function useResume() {
  const context = useContext(ResumeContext)
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider')
  }
  return context
}
