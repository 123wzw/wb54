import { useResume } from '../context/ResumeContext'

export default function ThemeSelector() {
  const {
    colorTheme,
    layout,
    fontFamily,
    colorThemes,
    layoutTemplates,
    fontOptions,
    setColorTheme,
    setLayout,
    setFontFamily
  } = useResume()

  return (
    <div className="space-y-6">
      <h3 className="section-title">主题设置</h3>

      <div>
        <label className="form-label">主题色调</label>
        <div className="grid grid-cols-6 gap-2">
          {colorThemes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setColorTheme(theme.id)}
              className={`relative w-full aspect-square rounded-lg transition-all ${
                colorTheme === theme.id
                  ? 'ring-2 ring-offset-2 scale-110'
                  : 'hover:scale-105'
              }`}
              style={{
                backgroundColor: theme.colors.primary,
                ringColor: theme.colors.primary
              }}
              title={theme.name}
            >
              {colorTheme === theme.id && (
                <svg className="w-5 h-5 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-2">
          当前: {colorThemes.find(t => t.id === colorTheme)?.name}
        </p>
      </div>

      <div>
        <label className="form-label">排版布局</label>
        <div className="space-y-2">
          {layoutTemplates.map((template) => (
            <button
              key={template.id}
              onClick={() => setLayout(template.id)}
              className={`w-full p-3 rounded-lg text-left transition-all ${
                layout === template.id
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <div className="font-medium">{template.name}</div>
              <div className={`text-xs mt-1 ${layout === template.id ? 'text-primary-light' : 'text-slate-500'}`}>
                {template.description}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="form-label">字体风格</label>
        <div className="space-y-2">
          {fontOptions.map((font) => (
            <button
              key={font.id}
              onClick={() => setFontFamily(font.id)}
              className={`w-full p-3 rounded-lg text-left transition-all ${
                fontFamily === font.id
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
              style={{ fontFamily: font.fontFamily }}
            >
              <div className="font-medium">{font.name}</div>
              <div className={`text-sm mt-1 ${fontFamily === font.id ? 'text-primary-light' : 'text-slate-500'}`}>
                The quick brown fox jumps over the lazy dog
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
