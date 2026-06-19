import { useResume } from '../../context/ResumeContext'

export default function LanguagesForm() {
  const { resumeData, addLanguage, updateLanguage, removeLanguage } = useResume()
  const { languages } = resumeData

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="section-title mb-0">语言能力</h3>
        <button
          onClick={addLanguage}
          className="btn btn-primary text-sm py-1.5 px-3"
        >
          + 添加
        </button>
      </div>

      <div className="space-y-3">
        {languages.map((lang) => (
          <div key={lang.id} className="card p-3 flex items-center gap-3">
            <div className="flex-1">
              <input
                type="text"
                className="form-input"
                value={lang.name}
                onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)}
                placeholder="语言名称"
              />
            </div>
            <div className="flex-1">
              <input
                type="text"
                className="form-input"
                value={lang.level}
                onChange={(e) => updateLanguage(lang.id, 'level', e.target.value)}
                placeholder="熟练度"
              />
            </div>
            <button
              onClick={() => removeLanguage(lang.id)}
              className="text-slate-400 hover:text-red-500 transition-colors"
              title="删除"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
