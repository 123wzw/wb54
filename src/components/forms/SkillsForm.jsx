import { useResume } from '../../context/ResumeContext'

export default function SkillsForm() {
  const { resumeData, addSkill, updateSkill, removeSkill } = useResume()
  const { skills } = resumeData

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="section-title mb-0">专业技能</h3>
        <button
          onClick={addSkill}
          className="btn btn-primary text-sm py-1.5 px-3"
        >
          + 添加
        </button>
      </div>

      <div className="space-y-3">
        {skills.map((skill) => (
          <div key={skill.id} className="card p-3 flex items-center gap-3">
            <div className="flex-1">
              <input
                type="text"
                className="form-input"
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                placeholder="技能名称"
              />
            </div>
            <div className="w-32">
              <input
                type="range"
                min="0"
                max="100"
                value={skill.level}
                onChange={(e) => updateSkill(skill.id, 'level', parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="text-xs text-center text-slate-500">{skill.level}%</div>
            </div>
            <button
              onClick={() => removeSkill(skill.id)}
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
