import { useState, useEffect } from 'react'

export default function QRCode({ value, size = 80, color = '#000000' }) {
  const [svg, setSvg] = useState(null)

  useEffect(() => {
    if (!value) {
      setSvg(null)
      return
    }

    const generateQR = async () => {
      try {
        const QRCode = (await import('qrcode')).default
        const svgString = await QRCode.toString(value, {
          type: 'svg',
          width: size,
          margin: 2,
          color: {
            dark: color,
            light: '#ffffff'
          }
        })
        setSvg(svgString)
      } catch (err) {
        console.error('QRCode generation failed:', err)
        setSvg(null)
      }
    }

    generateQR()
  }, [value, size, color])

  if (!value || !svg) return null

  return (
    <div 
      className="bg-white p-2 rounded-lg inline-block"
      dangerouslySetInnerHTML={{ __html: svg }}
      style={{ width: size + 16, height: size + 16 }}
    />
  )
}
