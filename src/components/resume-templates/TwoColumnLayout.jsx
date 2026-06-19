import { useResume } from '../../context/ResumeContext'
import QRCode from '../QRCode'

export default function TwoColumnLayout() {
  const { resumeData, currentColorTheme, currentFont } = useResume()
  const { personalInfo, education, experience, skills, projects, languages, certifications } = resumeData
  const { colors } = currentColorTheme

  const formatDescription = (text) => {
    return text.split('\n').filter(line => line.trim())
  }

  return (
    <div 
      className="resume-page flex gap-6"
      style={{ 
        fontFamily: currentFont.fontFamily,
        '--resume-primary': colors.primary,
        '--resume-text': colors.text,
        '--resume-secondary': colors.textSecondary
      }}
    >
      <div className="w-2/5 pr-6 border-r-2" style={{ borderColor: `${colors.primary}30` }}>
        <header className="mb-6">
          <h1 className="text-2xl font-bold mb-1" style={{ color: colors.text }}>
            {personalInfo.name || '您的姓名'}
          </h1>
          <div className="text-lg mb-4" style={{ color: colors.primary }}>
            {personalInfo.title || '目标职位'}
          </div>
        </header>

        <section className="mb-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
            联系方式
          </h2>
          <div className="space-y-2 text-sm">
            {personalInfo.email && (
              <div className="flex items-start gap-2">
                <span style={{ color: colors.primary }}>📧</span>
                <span style={{ color: colors.text }}>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-start gap-2">
                <span style={{ color: colors.primary }}>📱</span>
                <span style={{ color: colors.text }}>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-start gap-2">
                <span style={{ color: colors.primary }}>📍</span>
                <span style={{ color: colors.text }}>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-start gap-2">
                <span style={{ color: colors.primary }}>🌐</span>
                <a href={personalInfo.website} className="hover:underline" style={{ color: colors.primary }}>{personalInfo.website}</a>
              </div>
            )}
            {personalInfo.github && (
              <div className="flex items-start gap-2">
                <span style={{ color: colors.primary }}>💻</span>
                <a href={personalInfo.github} className="hover:underline" style={{ color: colors.primary }}>GitHub</a>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-start gap-2">
                <span style={{ color: colors.primary }}>💼</span>
                <a href={personalInfo.linkedin} className="hover:underline" style={{ color: colors.primary }}>LinkedIn</a>
              </div>
            )}
          </div>
        </section>

        {personalInfo.summary && (
          <section className="mb-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
              个人简介
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: colors.text }}>
              {personalInfo.summary}
            </p>
          </section>
        )}

        {skills.length > 0 && (
          <section className="mb-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
              专业技能
            </h2>
            <div className="space-y-2">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between text-xs mb-1">
                    <span style={{ color: colors.text }}>{skill.name}</span>
                    <span style={{ color: colors.textSecondary }}>{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: `${colors.primary}20` }}>
                    <div 
                      className="h-full rounded-full"
                      style={{ width: `${skill.level}%`, backgroundColor: colors.primary }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="mb-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
              教育经历
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-semibold text-sm" style={{ color: colors.text }}>{edu.school}</h3>
                  <div className="text-xs" style={{ color: colors.textSecondary }}>
                    {edu.degree} · {edu.major}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: colors.primary }}>
                    {edu.startDate} - {edu.endDate}
                  </div>
                  {edu.description && (
                    <div className="text-xs mt-1" style={{ color: colors.textSecondary }}>{edu.description}</div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {languages.length > 0 && (
          <section className="mb-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
              语言能力
            </h2>
            <div className="space-y-1">
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between text-sm">
                  <span style={{ color: colors.text }}>{lang.name}</span>
                  <span style={{ color: colors.textSecondary }}>{lang.level}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section className="mb-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
              证书认证
            </h2>
            <div className="space-y-1">
              {certifications.map((cert) => (
                <div key={cert.id} className="text-sm">
                  <div style={{ color: colors.text }}>{cert.name}</div>
                  <div className="text-xs" style={{ color: colors.textSecondary }}>{cert.date}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {personalInfo.qrCode && (
          <section className="text-center">
            <div className="inline-block">
              <QRCode value={personalInfo.qrCode} size={64} color={colors.text} />
            </div>
            <p className="text-xs mt-1" style={{ color: colors.textSecondary }}>扫码访问主页</p>
          </section>
        )}
      </div>

      <div className="w-3/5">
        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider mb-4 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
              工作经历
            </h2>
            <div className="space-y-5">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold" style={{ color: colors.text }}>{exp.position}</h3>
                    <span className="text-xs" style={{ color: colors.textSecondary }}>
                      {exp.startDate} - {exp.endDate}
                    </span>
                  </div>
                  <div className="text-sm font-medium mb-2" style={{ color: colors.primary }}>{exp.company}</div>
                  {exp.description && (
                    <ul className="space-y-1">
                      {formatDescription(exp.description).map((line, i) => (
                        <li key={i} className="text-sm pl-4 relative" style={{ color: colors.text }}>
                          <span className="absolute left-0" style={{ color: colors.primary }}>▸</span>
                          {line}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider mb-4 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
              项目经历
            </h2>
            <div className="space-y-5">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold" style={{ color: colors.text }}>{proj.name}</h3>
                    <span className="text-xs" style={{ color: colors.textSecondary }}>
                      {proj.startDate} - {proj.endDate}
                    </span>
                  </div>
                  <div className="text-sm font-medium mb-2" style={{ color: colors.primary }}>{proj.role}</div>
                  {proj.description && (
                    <ul className="space-y-1">
                      {formatDescription(proj.description).map((line, i) => (
                        <li key={i} className="text-sm pl-4 relative" style={{ color: colors.text }}>
                          <span className="absolute left-0" style={{ color: colors.primary }}>▸</span>
                          {line}
                        </li>
                      ))}
                    </ul>
                  )}
                  {proj.technologies && (
                    <div className="mt-2 text-xs" style={{ color: colors.textSecondary }}>
                      <span className="font-medium">技术栈：</span>{proj.technologies}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
