const puppeteer = require('puppeteer')
const path = require('path')
const { defaultResume } = require('./src/data/defaultResume.js')

async function debug() {
  const browser = await puppeteer.launch({ headless: 'new' })
  const page = await browser.newPage()

  page.on('console', msg => {
    console.log(`[${msg.type()}] ${msg.text()}`)
  })
  page.on('pageerror', err => {
    console.error('Page error:', err.message)
  })

  const rendererUrl = `file://${path.join(__dirname, 'server', 'pdf-renderer', 'index.html')}`
  console.log('Loading:', rendererUrl)

  await page.goto(rendererUrl, {
    waitUntil: ['load', 'domcontentloaded'],
    timeout: 15000
  })

  console.log('Page loaded')

  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 3000))
        ])
        console.log('Fonts ready')
      } catch (e) {
        console.warn('Font load timeout')
      }
    }
  })

  console.log('Testing renderResume...')

  const result = await page.evaluate((data) => {
    try {
      window.renderResume(data)
      return { success: true, isReady: window.isResumeReady }
    } catch (e) {
      return { success: false, error: e.message, stack: e.stack }
    }
  }, {
    resumeData: defaultResume,
    colors: { primary: '#3b82f6', text: '#1f2937', textSecondary: '#6b7280' },
    layout: 'two-column',
    fontFamily: 'Inter, system-ui, sans-serif',
    qrCodeDataUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
  })

  console.log('Result:', result)

  await new Promise(resolve => setTimeout(resolve, 1000))

  const isReady = await page.evaluate(() => window.isResumeReady)
  console.log('After 1s, isResumeReady:', isReady)

  const html = await page.evaluate(() => document.getElementById('resume-container').innerHTML.substring(0, 500))
  console.log('HTML preview:', html)

  await browser.close()
}

debug().catch(console.error)
