import { useState } from 'react'
import { useResume } from '../context/ResumeContext'
import PersonalInfoForm from './forms/PersonalInfoForm'
import EducationForm from './forms/EducationForm'
import ExperienceForm from './forms/ExperienceForm'
import SkillsForm from './forms/SkillsForm'
import ProjectsForm from './forms/ProjectsForm'
import LanguagesForm from './forms/LanguagesForm'
import CertificationsForm from './forms/CertificationsForm'
import ThemeSelector from './ThemeSelector'

const tabs = [
  { id: 'personal', label: '个人信息', icon: '👤' },
  { id: 'experience', label: '工作经历', icon: '💼' },
  { id: 'education', label: '教育经历', icon: '🎓' },
  { id: 'skills', label: '技能', icon: '⚡' },
  { id: 'projects', label: '项目经历', icon: '🚀' },
  { id: 'languages', label: '语言', icon: '🌍' },
  { id: 'certifications', label: '证书', icon: '🏆' },
  { id: 'theme', label: '主题设置', icon: '🎨' }
]

export default function FormSidebar({ onExport }) {
  const [activeTab, setActiveTab] = useState('personal')
  const { resetData } = useResume()

  const renderForm = () => {
    switch (activeTab) {
      case 'personal':
        return <PersonalInfoForm />
      case 'education':
        return <EducationForm />
      case 'experience':
        return <ExperienceForm />
      case 'skills':
        return <SkillsForm />
      case 'projects':
        return <ProjectsForm />
      case 'languages':
        return <LanguagesForm />
      case 'certifications':
        return <CertificationsForm />
      case 'theme':
        return <ThemeSelector />
      default:
        return <PersonalInfoForm />
    }
  }

  return (
    <div className="w-96 h-full flex flex-col bg-white border-r border-slate-200">
      <div className="p-4 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
            CV
          </div>
          <div>
            <h1 className="font-bold text-slate-800">简历生成器</h1>
            <p className="text-xs text-slate-500">Resume Builder</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onExport}
            className="btn btn-primary flex-1 text-sm"
          >
            📄 导出 PDF
          </button>
          <button
            onClick={resetData}
            className="btn btn-secondary text-sm px-3"
            title="重置数据"
          >
            🔄
          </button>
        </div>
      </div>

      <div className="flex gap-1 p-2 border-b border-slate-200 overflow-x-auto">
        {tabs.map((tab) => (
          <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`px-3 py-1.5 text-xs rounded-lg whitespace-nowrap transition-all ${
            activeTab === tab.id
              ? 'bg-primary text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
          title={tab.label}
        >
          {tab.icon} {tab.label}
        </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {renderForm()}
      </div>
    </div>
  )
}
