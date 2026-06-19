export const colorThemes = [
  {
    id: 'blue',
    name: '经典蓝',
    colors: {
      primary: '#3b82f6',
      primaryLight: '#60a5fa',
      primaryDark: '#1d4ed8',
      secondary: '#64748b',
      background: '#f8fafc',
      surface: '#ffffff',
      text: '#1e293b',
      textSecondary: '#64748b'
    }
  },
  {
    id: 'green',
    name: '清新绿',
    colors: {
      primary: '#10b981',
      primaryLight: '#34d399',
      primaryDark: '#059669',
      secondary: '#64748b',
      background: '#f0fdf4',
      surface: '#ffffff',
      text: '#14532d',
      textSecondary: '#64748b'
    }
  },
  {
    id: 'purple',
    name: '优雅紫',
    colors: {
      primary: '#8b5cf6',
      primaryLight: '#a78bfa',
      primaryDark: '#7c3aed',
      secondary: '#64748b',
      background: '#faf5ff',
      surface: '#ffffff',
      text: '#581c87',
      textSecondary: '#64748b'
    }
  },
  {
    id: 'orange',
    name: '活力橙',
    colors: {
      primary: '#f97316',
      primaryLight: '#fb923c',
      primaryDark: '#ea580c',
      secondary: '#64748b',
      background: '#fff7ed',
      surface: '#ffffff',
      text: '#7c2d12',
      textSecondary: '#64748b'
    }
  },
  {
    id: 'red',
    name: '热情红',
    colors: {
      primary: '#ef4444',
      primaryLight: '#f87171',
      primaryDark: '#dc2626',
      secondary: '#64748b',
      background: '#fef2f2',
      surface: '#ffffff',
      text: '#7f1d1d',
      textSecondary: '#64748b'
    }
  },
  {
    id: 'dark',
    name: '商务黑',
    colors: {
      primary: '#1e293b',
      primaryLight: '#334155',
      primaryDark: '#0f172a',
      secondary: '#475569',
      background: '#f1f5f9',
      surface: '#ffffff',
      text: '#0f172a',
      textSecondary: '#475569'
    }
  }
]

export const layoutTemplates = [
  {
    id: 'single',
    name: '经典纵向',
    description: '单栏布局，内容按时间线纵向排列，简洁大方'
  },
  {
    id: 'two-column',
    name: '两栏布局',
    description: '左右分栏，左侧展示个人信息和技能，右侧展示经历'
  },
  {
    id: 'three-column',
    name: '三栏布局',
    description: '三栏分布，信息密度高，适合内容丰富的简历'
  }
]

export const fontOptions = [
  { id: 'modern', name: '现代无衬线', fontFamily: "'Inter', system-ui, sans-serif" },
  { id: 'classic', name: '经典衬线', fontFamily: "'Georgia', serif" },
  { id: 'minimal', name: '极简风格', fontFamily: "'Helvetica Neue', Arial, sans-serif" }
]
