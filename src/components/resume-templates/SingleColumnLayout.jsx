import { useResume } from '../../context/ResumeContext'
import QRCode from '../QRCode'

export default function SingleColumnLayout() {
  const { resumeData, currentColorTheme, currentFont } = useResume()
  const { personalInfo, education, experience, skills, projects, languages, certifications } = resumeData
  const { colors } = currentColorTheme

  const formatDescription = (text) => {
    return text.split('\n').filter(line => line.trim())
  }

  return (
    <div 
      className="resume-page"
      style={{ 
        fontFamily: currentFont.fontFamily,
        '--resume-primary': colors.primary,
        '--resume-text': colors.text,
        '--resume-secondary': colors.textSecondary
      }}
    >
      <header className="relative mb-8 pb-6 border-b-2" style={{ borderColor: colors.primary }}>
        <div className="flex items-start justify-between">
          <div className="flex-1 text-center">
            <h1 className="text-3xl font-bold mb-2" style={{ color: colors.text }}>
              {personalInfo.name || '您的姓名'}
            </h1>
            <div className="text-xl mb-4" style={{ color: colors.primary }}>
              {personalInfo.title || '目标职位'}
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm" style={{ color: colors.textSecondary }}>
              {personalInfo.email && <span>📧 {personalInfo.email}</span>}
              {personalInfo.phone && <span>📱 {personalInfo.phone}</span>}
              {personalInfo.location && <span>📍 {personalInfo.location}</span>}
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm mt-2" style={{ color: colors.primary }}>
              {personalInfo.website && <a href={personalInfo.website} className="hover:underline">🌐 个人网站</a>}
              {personalInfo.github && <a href={personalInfo.github} className="hover:underline">💻 GitHub</a>}
              {personalInfo.linkedin && <a href={personalInfo.linkedin} className="hover:underline">💼 LinkedIn</a>}
            </div>
          </div>
          {personalInfo.qrCode && (
            <div className="ml-6 flex-shrink-0">
            <QRCode value={personalInfo.qrCode} size={72} color={colors.text} />
              <p className="text-xs text-center mt-1" style={{ color: colors.textSecondary }}>扫码访问</p>
            </div>
          )}
        </div>
      </header>

      {personalInfo.summary && (
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-3 pb-2 border-b" style={{ color: colors.primary, borderColor: `${colors.primary}30` }}>
            个人简介
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: colors.text }}>
            {personalInfo.summary}
          </p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-3 pb-2 border-b" style={{ color: colors.primary, borderColor: `${colors.primary}30` }}>
            工作经历
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold" style={{ color: colors.text }}>{exp.position}</h3>
                    <div className="text-sm font-medium" style={{ color: colors.primary }}>{exp.company}</div>
                  </div>
                  <div className="text-sm text-right" style={{ color: colors.textSecondary }}>
                    {exp.startDate} - {exp.endDate}
                  </div>
                </div>
                {exp.description && (
                  <ul className="mt-2 space-y-1">
                    {formatDescription(exp.description).map((line, i) => (
                      <li key={i} className="text-sm pl-4 relative" style={{ color: colors.text }}>
                        <span className="absolute left-0" style={{ color: colors.primary }}>•</span>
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
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-3 pb-2 border-b" style={{ color: colors.primary, borderColor: `${colors.primary}30` }}>
            项目经历
          </h2>
          <div className="space-y-4">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold" style={{ color: colors.text }}>{proj.name}</h3>
                    <div className="text-sm" style={{ color: colors.primary }}>{proj.role}</div>
                  </div>
                  <div className="text-sm text-right" style={{ color: colors.textSecondary }}>
                    {proj.startDate} - {proj.endDate}
                  </div>
                </div>
                {proj.description && (
                  <ul className="mt-2 space-y-1">
                    {formatDescription(proj.description).map((line, i) => (
                      <li key={i} className="text-sm pl-4 relative" style={{ color: colors.text }}>
                        <span className="absolute left-0" style={{ color: colors.primary }}>•</span>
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

      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-3 pb-2 border-b" style={{ color: colors.primary, borderColor: `${colors.primary}30` }}>
            教育经历
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold" style={{ color: colors.text }}>{edu.school}</h3>
                  <div className="text-sm" style={{ color: colors.textSecondary }}>
                    {edu.degree} · {edu.major}
                  </div>
                  {edu.description && (
                    <div className="text-sm mt-1" style={{ color: colors.textSecondary }}>{edu.description}</div>
                  )}
                </div>
                <div className="text-sm text-right" style={{ color: colors.textSecondary }}>
                  {edu.startDate} - {edu.endDate}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-3 pb-2 border-b" style={{ color: colors.primary, borderColor: `${colors.primary}30` }}>
            专业技能
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {skills.map((skill) => (
              <div key={skill.id}>
                <div className="flex justify-between text-sm mb-1">
                  <span style={{ color: colors.text }}>{skill.name}</span>
                  <span style={{ color: colors.textSecondary }}>{skill.level}%</span>
                </div>
                <div className="w-full h-2 rounded-full" style={{ backgroundColor: `${colors.primary}20` }}>
                  <div 
                    className="h-full rounded-full transition-all"
                    style={{ width: `${skill.level}%`, backgroundColor: colors.primary }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-2 gap-6">
        {languages.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3 pb-2 border-b" style={{ color: colors.primary, borderColor: `${colors.primary}30` }}>
              语言能力
            </h2>
            <div className="space-y-2">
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
          <section>
            <h2 className="text-lg font-semibold mb-3 pb-2 border-b" style={{ color: colors.primary, borderColor: `${colors.primary}30` }}>
              证书认证
            </h2>
            <div className="space-y-2">
              {certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between text-sm">
                  <span style={{ color: colors.text }}>{cert.name}</span>
                  <span style={{ color: colors.textSecondary }}>{cert.date}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
