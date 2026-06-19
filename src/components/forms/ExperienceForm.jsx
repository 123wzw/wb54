import { useResume } from '../../context/ResumeContext'

export default function ExperienceForm() {
  const { resumeData, addExperience, updateExperience, removeExperience } = useResume()
  const { experience } = resumeData

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="section-title mb-0">工作经历</h3>
        <button
          onClick={addExperience}
          className="btn btn-primary text-sm py-1.5 px-3"
        >
          + 添加
        </button>
      </div>

      <div className="space-y-4">
        {experience.map((exp) => (
          <div key={exp.id} className="card p-4 relative">
            <button
              onClick={() => removeExperience(exp.id)}
              className="absolute top-2 right-2 text-slate-400 hover:text-red-500 transition-colors"
              title="删除"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="form-label">公司名称</label>
                <input
                  type="text"
                  className="form-input"
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                  placeholder="阿里巴巴"
                />
              </div>
              <div>
                <label className="form-label">职位</label>
                <input
                  type="text"
                  className="form-input"
                  value={exp.position}
                  onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                  placeholder="高级前端工程师"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div>
                <label className="form-label">开始时间</label>
                <input
                  type="month"
                  className="form-input"
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                />
              </div>
              <div>
                <label className="form-label">结束时间</label>
                <input
                  type="text"
                  className="form-input"
                  value={exp.endDate}
                  onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                  placeholder="至今"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="form-label">工作描述</label>
              <textarea
                className="form-input resize-none min-h-[100px]"
                value={exp.description}
                onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                placeholder="每行描述一项工作内容或成果..."
              />
              <p className="text-xs text-slate-500 mt-1">使用换行分隔多个要点</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
