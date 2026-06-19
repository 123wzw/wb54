import { useResume } from '../../context/ResumeContext'

export default function CertificationsForm() {
  const { resumeData, addCertification, updateCertification, removeCertification } = useResume()
  const { certifications } = resumeData

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="section-title mb-0">证书认证</h3>
        <button
          onClick={addCertification}
          className="btn btn-primary text-sm py-1.5 px-3"
        >
          + 添加
        </button>
      </div>

      <div className="space-y-3">
        {certifications.map((cert) => (
          <div key={cert.id} className="card p-3 flex items-center gap-3">
            <div className="flex-1">
              <input
                type="text"
                className="form-input"
                value={cert.name}
                onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                placeholder="证书名称"
              />
            </div>
            <div className="w-40">
              <input
                type="month"
                className="form-input"
                value={cert.date}
                onChange={(e) => updateCertification(cert.id, 'date', e.target.value)}
              />
            </div>
            <button
              onClick={() => removeCertification(cert.id)}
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
