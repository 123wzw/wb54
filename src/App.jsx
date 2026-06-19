import { useState } from 'react'
import { ResumeProvider } from './context/ResumeContext'
import FormSidebar from './components/FormSidebar'
import ResumePreview from './components/ResumePreview'

function AppContent() {
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = async () => {
    if (isExporting) return
    
    setIsExporting(true)
    try {
      const resumeData = JSON.parse(localStorage.getItem('resumeData'))
      const colorTheme = localStorage.getItem('colorTheme') || 'blue'
      const layout = localStorage.getItem('layout') || 'two-column'
      const fontFamily = localStorage.getItem('fontFamily') || 'modern'

      const response = await fetch('http://localhost:3001/api/export-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          resumeData,
          colorTheme,
          layout,
          fontFamily
        })
      })

      if (!response.ok) {
        throw new Error('导出失败')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${resumeData.personalInfo.name || '简历'}.pdf`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)

      if (window.electronAPI) {
        window.electronAPI.showNotification('导出成功', '简历已成功导出为 PDF')
      }
    } catch (error) {
      console.error('导出失败:', error)
      alert(`导出失败: ${error.message}`)
      if (window.electronAPI) {
        window.electronAPI.showNotification('导出失败', error.message)
      }
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="flex h-screen w-full">
      <FormSidebar onExport={handleExport} />
      <div className="flex-1 relative">
        <ResumePreview />
        {isExporting && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 text-center">
              <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-slate-800 font-medium">正在生成 PDF...</p>
              <p className="text-slate-500 text-sm mt-1">请稍候</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ResumeProvider>
      <AppContent />
    </ResumeProvider>
  )
}
