import { useResume } from '../../context/ResumeContext'
import QRCode from '../QRCode'

export default function ThreeColumnLayout() {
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
      <header className="mb-6 pb-4 border-b-4" style={{ borderColor: colors.primary }}>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-1" style={{ color: colors.text }}>
              {personalInfo.name || '您的姓名'}
            </h1>
            <div className="text-xl" style={{ color: colors.primary }}>
              {personalInfo.title || '目标职位'}
            </div>
          </div>
          <div className="text-right text-sm space-y-1" style={{ color: colors.textSecondary }}>
            {personalInfo.email && <div>📧 {personalInfo.email}</div>}
            {personalInfo.phone && <div>📱 {personalInfo.phone}</div>}
            {personalInfo.location && <div>📍 {personalInfo.location}</div>}
          </div>
        </div>
        <div className="flex gap-4 mt-2 text-sm" style={{ color: colors.primary }}>
          {personalInfo.website && <a href={personalInfo.website} className="hover:underline">🌐 {personalInfo.website}</a>}
          {personalInfo.github && <a href={personalInfo.github} className="hover:underline">💻 GitHub</a>}
          {personalInfo.linkedin && <a href={personalInfo.linkedin} className="hover:underline">💼 LinkedIn</a>}
        </div>
      </header>

      {personalInfo.summary && (
        <section className="mb-5">
          <p className="text-sm leading-relaxed italic border-l-4 pl-4" style={{ color: colors.text, borderColor: colors.primary }}>
            "{personalInfo.summary}"
          </p>
        </section>
      )}

      <div className="grid grid-cols-3 gap-5">
        <div>
          {experience.length > 0 && (
            <section className="mb-5">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
                工作经历
              </h2>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <h3 className="font-semibold text-sm" style={{ color: colors.text }}>{exp.position}</h3>
                    <div className="text-xs font-medium" style={{ color: colors.primary }}>{exp.company}</div>
                    <div className="text-xs mb-1" style={{ color: colors.textSecondary }}>
                      {exp.startDate} - {exp.endDate}
                    </div>
                    {exp.description && (
                      <ul className="space-y-0.5">
                        {formatDescription(exp.description).slice(0, 3).map((line, i) => (
                          <li key={i} className="text-xs pl-3 relative" style={{ color: colors.text }}>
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

          {education.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
                教育经历
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-semibold text-sm" style={{ color: colors.text }}>{edu.school}</h3>
                    <div className="text-xs" style={{ color: colors.textSecondary }}>
                      {edu.degree} · {edu.major}
                    </div>
                    <div className="text-xs" style={{ color: colors.primary }}>
                      {edu.startDate} - {edu.endDate}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div>
          {projects.length > 0 && (
            <section className="mb-5">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
                项目经历
              </h2>
              <div className="space-y-4">
                {projects.map((proj) => (
                  <div key={proj.id}>
                    <h3 className="font-semibold text-sm" style={{ color: colors.text }}>{proj.name}</h3>
                    <div className="text-xs font-medium" style={{ color: colors.primary }}>{proj.role}</div>
                    <div className="text-xs mb-1" style={{ color: colors.textSecondary }}>
                      {proj.startDate} - {proj.endDate}
                    </div>
                    {proj.description && (
                      <ul className="space-y-0.5">
                        {formatDescription(proj.description).slice(0, 3).map((line, i) => (
                          <li key={i} className="text-xs pl-3 relative" style={{ color: colors.text }}>
                            <span className="absolute left-0" style={{ color: colors.primary }}>•</span>
                            {line}
                          </li>
                        ))}
                      </ul>
                    )}
                    {proj.technologies && (
                      <div className="mt-1 text-xs" style={{ color: colors.textSecondary }}>
                        {proj.technologies}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {certifications.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
                证书认证
              </h2>
              <div className="space-y-2">
                {certifications.map((cert) => (
                  <div key={cert.id} className="text-sm">
                    <div style={{ color: colors.text }}>🏆 {cert.name}</div>
                    <div className="text-xs" style={{ color: colors.textSecondary }}>{cert.date}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div>
          {skills.length > 0 && (
            <section className="mb-5">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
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

          {languages.length > 0 && (
            <section className="mb-5">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
                语言能力
              </h2>
              <div className="space-y-2">
                {languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between items-center">
                    <span className="text-sm" style={{ color: colors.text }}>{lang.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: `${colors.primary}20`, color: colors.primary }}>
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b-2" style={{ color: colors.primary, borderColor: colors.primary }}>
              核心优势
            </h2>
            <div className="flex flex-wrap gap-2">
              {['团队协作', '问题解决', '快速学习', '沟通表达'].map((tag, i) => (
                <span 
                  key={i} 
                  className="text-xs px-2 py-1 rounded"
                  style={{ backgroundColor: `${colors.primary}15`, color: colors.primary }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          {personalInfo.qrCode && (
            <section className="text-center">
              <div className="inline-block">
                <QRCode value={personalInfo.qrCode} size={56} color={colors.text} />
              </div>
              <p className="text-xs mt-1" style={{ color: colors.textSecondary }}>扫码访问</p>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
