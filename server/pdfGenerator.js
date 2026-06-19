const puppeteer = require('puppeteer')
const path = require('path')
const QRCode = require('qrcode')

const colorThemes = {
  blue: {
    primary: '#3b82f6',
    primaryLight: '#60a5fa',
    primaryDark: '#1d4ed8',
    secondary: '#64748b',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#1e293b',
    textSecondary: '#64748b'
  },
  green: {
    primary: '#10b981',
    primaryLight: '#34d399',
    primaryDark: '#059669',
    secondary: '#64748b',
    background: '#f0fdf4',
    surface: '#ffffff',
    text: '#14532d',
    textSecondary: '#64748b'
  },
  purple: {
    primary: '#8b5cf6',
    primaryLight: '#a78bfa',
    primaryDark: '#7c3aed',
    secondary: '#64748b',
    background: '#faf5ff',
    surface: '#ffffff',
    text: '#581c87',
    textSecondary: '#64748b'
  },
  orange: {
    primary: '#f97316',
    primaryLight: '#fb923c',
    primaryDark: '#ea580c',
    secondary: '#64748b',
    background: '#fff7ed',
    surface: '#ffffff',
    text: '#7c2d12',
    textSecondary: '#64748b'
  },
  red: {
    primary: '#ef4444',
    primaryLight: '#f87171',
    primaryDark: '#dc2626',
    secondary: '#64748b',
    background: '#fef2f2',
    surface: '#ffffff',
    text: '#7f1d1d',
    textSecondary: '#64748b'
  },
  dark: {
    primary: '#1e293b',
    primaryLight: '#334155',
    primaryDark: '#0f172a',
    secondary: '#475569',
    background: '#f1f5f9',
    surface: '#ffffff',
    text: '#0f172a',
    textSecondary: '#475569'
  }
}

const fontOptions = {
  modern: "'Inter', system-ui, sans-serif",
  classic: "'Georgia', serif",
  minimal: "'Helvetica Neue', Arial, sans-serif"
}

let browser = null
let browserInitializing = false
let browserInitPromise = null
let warmUpPage = null

async function initBrowser() {
  if (browser) return browser
  if (browserInitializing && browserInitPromise) return browserInitPromise

  browserInitializing = true
  browserInitPromise = (async () => {
    try {
      const launchOptions = {
        headless: 'new',
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-gpu',
          '--font-render-hinting=none',
          '--enable-font-antialiasing',
          '--force-color-profile=srgb',
          '--disable-extensions',
          '--disable-component-extensions-with-background-pages',
          '--disable-default-apps',
          '--hide-scrollbars',
          '--mute-audio',
          '--disable-background-networking',
          '--disable-background-timer-throttling',
          '--disable-backgrounding-occluded-windows',
          '--disable-renderer-backgrounding',
          '--disable-ipc-flooding-protection',
          '--disable-background-networking'
        ],
        executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
        ignoreHTTPSErrors: true
      }

      browser = await puppeteer.launch(launchOptions)

      browser.on('disconnected', () => {
        console.log('Browser disconnected, will reinitialize on next request')
        browser = null
        browserInitializing = false
        warmUpPage = null
      })

      warmUpPage = await browser.newPage()
      await warmUpPage.setViewport({
        width: 2480,
        height: 3508,
        deviceScaleFactor: 2
      })

      const rendererUrl = `file://${path.join(__dirname, 'pdf-renderer', 'index.html')}`
      await warmUpPage.goto(rendererUrl, {
        waitUntil: ['load', 'networkidle2'],
        timeout: 30000
      })

      try {
        await warmUpPage.evaluate(async () => {
          if (document.fonts && document.fonts.ready) {
            await document.fonts.ready
          }
        })
      } catch (e) {}

      console.log('Browser initialized and warmed up successfully')
      return browser
    } catch (error) {
      browser = null
      browserInitializing = false
      warmUpPage = null
      throw error
    }
  })()

  return browserInitPromise
}

async function getBrowser() {
  if (!browser) {
    return await initBrowser()
  }
  return browser
}

async function generatePDF({ resumeData, colorTheme = 'blue', layout = 'two-column', fontFamily = 'modern' }) {
  let page = null
  try {
    const browserInstance = await getBrowser()

    page = await browserInstance.newPage()

    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.error('Page console error:', msg.text())
      }
    })
    page.on('pageerror', err => {
      console.error('Page error:', err.message)
    })

    await page.setViewport({
      width: 2480,
      height: 3508,
      deviceScaleFactor: 2
    })

    const colors = colorThemes[colorTheme] || colorThemes.blue
    const font = fontOptions[fontFamily] || fontOptions.modern

    let qrCodeDataUrl = null
    if (resumeData.personalInfo?.qrCode) {
      try {
        qrCodeDataUrl = await QRCode.toDataURL(resumeData.personalInfo.qrCode, {
          width: 200,
          margin: 2,
          color: {
            dark: colors.text,
            light: '#ffffff'
          }
        })
      } catch (e) {
        console.warn('QRCode generation failed:', e.message)
      }
    }

    const rendererUrl = `file://${path.join(__dirname, 'pdf-renderer', 'index.html')}`

    await page.goto(rendererUrl, {
      waitUntil: ['load', 'domcontentloaded'],
      timeout: 15000
    })

    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) {
        try {
          await Promise.race([
            document.fonts.ready,
            new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 3000))
          ])
        } catch (e) {}
      }
    })

    await page.evaluate((data) => {
      window.renderResume(data)
    }, {
      resumeData,
      colors,
      layout,
      fontFamily: font,
      qrCodeDataUrl
    })

    await page.waitForFunction(() => window.isResumeReady, {
      timeout: 5000
    })

    await new Promise(resolve => setTimeout(resolve, 100))

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
      margin: {
        top: '0mm',
        right: '0mm',
        bottom: '0mm',
        left: '0mm'
      },
      scale: 1
    })

    await page.close()
    return pdfBuffer
  } catch (error) {
    if (page) {
      try {
        await page.close()
      } catch (e) {}
    }
    throw error
  }
}

function closeBrowser() {
  if (browser) {
    browser.close()
    browser = null
    browserInitializing = false
    warmUpPage = null
  }
}

module.exports = { generatePDF, initBrowser, closeBrowser, getBrowser }
