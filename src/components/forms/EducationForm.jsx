import { useResume } from '../../context/ResumeContext'

export default function EducationForm() {
  const { resumeData, addEducation, updateEducation, removeEducation } = useResume()
  const { education } = resumeData

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="section-title mb-0">教育经历</h3>
        <button
          onClick={addEducation}
          className="btn btn-primary text-sm py-1.5 px-3"
        >
          + 添加
        </button>
      </div>

      <div className="space-y-4">
        {education.map((edu, index) => (
          <div key={edu.id} className="card p-4 relative">
            <button
              onClick={() => removeEducation(edu.id)}
              className="absolute top-2 right-2 text-slate-400 hover:text-red-500 transition-colors"
              title="删除"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="form-label">学校名称</label>
                <input
                  type="text"
                  className="form-input"
                  value={edu.school}
                  onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                  placeholder="北京大学"
                />
              </div>
              <div>
                <label className="form-label">学位</label>
                <select
                  className="form-input"
                  value={edu.degree}
                  onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                >
                  <option value="">请选择</option>
                  <option value="博士">博士</option>
                  <option value="硕士">硕士</option>
                  <option value="学士">学士</option>
                  <option value="大专">大专</option>
                  <option value="高中">高中</option>
                </select>
              </div>
            </div>

            <div className="mt-3">
              <label className="form-label">专业</label>
              <input
                type="text"
                className="form-input"
                value={edu.major}
                onChange={(e) => updateEducation(edu.id, 'major', e.target.value)}
                placeholder="计算机科学与技术"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div>
                <label className="form-label">开始时间</label>
                <input
                  type="month"
                  className="form-input"
                  value={edu.startDate}
                  onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                />
              </div>
              <div>
                <label className="form-label">结束时间</label>
                <input
                  type="month"
                  className="form-input"
                  value={edu.endDate}
                  onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="form-label">描述</label>
              <textarea
                className="form-input resize-none min-h-[60px]"
                value={edu.description}
                onChange={(e) => updateEducation(edu.id, 'description', e.target.value)}
                placeholder="GPA、获奖经历等..."
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
