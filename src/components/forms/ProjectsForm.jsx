import { useResume } from '../../context/ResumeContext'

export default function ProjectsForm() {
  const { resumeData, addProject, updateProject, removeProject } = useResume()
  const { projects } = resumeData

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="section-title mb-0">项目经历</h3>
        <button
          onClick={addProject}
          className="btn btn-primary text-sm py-1.5 px-3"
        >
          + 添加
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((proj) => (
          <div key={proj.id} className="card p-4 relative">
            <button
              onClick={() => removeProject(proj.id)}
              className="absolute top-2 right-2 text-slate-400 hover:text-red-500 transition-colors"
              title="删除"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="form-label">项目名称</label>
                <input
                  type="text"
                  className="form-input"
                  value={proj.name}
                  onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                  placeholder="企业级设计系统"
                />
              </div>
              <div>
                <label className="form-label">担任角色</label>
                <input
                  type="text"
                  className="form-input"
                  value={proj.role}
                  onChange={(e) => updateProject(proj.id, 'role', e.target.value)}
                  placeholder="技术负责人"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div>
                <label className="form-label">开始时间</label>
                <input
                  type="month"
                  className="form-input"
                  value={proj.startDate}
                  onChange={(e) => updateProject(proj.id, 'startDate', e.target.value)}
                />
              </div>
              <div>
                <label className="form-label">结束时间</label>
                <input
                  type="month"
                  className="form-input"
                  value={proj.endDate}
                  onChange={(e) => updateProject(proj.id, 'endDate', e.target.value)}
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="form-label">项目描述</label>
              <textarea
                className="form-input resize-none min-h-[80px]"
                value={proj.description}
                onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                placeholder="项目背景、你的贡献、取得的成果..."
              />
            </div>

            <div className="mt-3">
              <label className="form-label">技术栈</label>
              <input
                type="text"
                className="form-input"
                value={proj.technologies}
                onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)}
                placeholder="React, TypeScript, Node.js..."
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
