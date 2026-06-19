import { useResume } from '../../context/ResumeContext'

export default function PersonalInfoForm() {
  const { resumeData, updatePersonalInfo } = useResume()
  const { personalInfo } = resumeData

  return (
    <div className="space-y-4">
      <h3 className="section-title">个人信息</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">姓名</label>
          <input
            type="text"
            className="form-input"
            value={personalInfo.name}
            onChange={(e) => updatePersonalInfo('name', e.target.value)}
            placeholder="请输入姓名"
          />
        </div>
        <div>
          <label className="form-label">职位</label>
          <input
            type="text"
            className="form-input"
            value={personalInfo.title}
            onChange={(e) => updatePersonalInfo('title', e.target.value)}
            placeholder="请输入目标职位"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">邮箱</label>
          <input
            type="email"
            className="form-input"
            value={personalInfo.email}
            onChange={(e) => updatePersonalInfo('email', e.target.value)}
            placeholder="email@example.com"
          />
        </div>
        <div>
          <label className="form-label">电话</label>
          <input
            type="tel"
            className="form-input"
            value={personalInfo.phone}
            onChange={(e) => updatePersonalInfo('phone', e.target.value)}
            placeholder="138-0000-0000"
          />
        </div>
      </div>

      <div>
        <label className="form-label">所在城市</label>
        <input
          type="text"
          className="form-input"
          value={personalInfo.location}
          onChange={(e) => updatePersonalInfo('location', e.target.value)}
          placeholder="北京市朝阳区"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="form-label">个人网站</label>
          <input
            type="url"
            className="form-input"
            value={personalInfo.website}
            onChange={(e) => updatePersonalInfo('website', e.target.value)}
            placeholder="https://..."
          />
        </div>
        <div>
          <label className="form-label">GitHub</label>
          <input
            type="url"
            className="form-input"
            value={personalInfo.github}
            onChange={(e) => updatePersonalInfo('github', e.target.value)}
            placeholder="https://github.com/..."
          />
        </div>
        <div>
          <label className="form-label">LinkedIn</label>
          <input
            type="url"
            className="form-input"
            value={personalInfo.linkedin}
            onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
            placeholder="https://linkedin.com/..."
          />
        </div>
      </div>

      <div>
        <label className="form-label">二维码链接</label>
        <div className="flex gap-3">
          <input
            type="url"
            className="form-input flex-1"
            value={personalInfo.qrCode || ''}
            onChange={(e) => updatePersonalInfo('qrCode', e.target.value)}
            placeholder="扫码访问的链接，如个人主页、作品集等"
          />
          {personalInfo.qrCode && (
            <div className="w-12 h-12 flex items-center justify-center bg-slate-100 rounded-lg text-2xl">
              📱
            </div>
          )}
        </div>
        <p className="text-xs text-slate-500 mt-1">简历上会显示二维码，扫码可直接访问</p>
      </div>

      <div>
        <label className="form-label">个人简介</label>
        <textarea
          className="form-input min-h-[100px] resize-none"
          value={personalInfo.summary}
          onChange={(e) => updatePersonalInfo('summary', e.target.value)}
          placeholder="简要介绍自己的专业背景和核心优势..."
        />
      </div>
    </div>
  )
}
