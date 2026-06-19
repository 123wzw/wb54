const express = require('express')
const path = require('path')
const { generatePDF, initBrowser, closeBrowser, getBrowser } = require('./pdfGenerator')

const app = express()
app.use(express.json({ limit: '10mb' }))

let serverReady = false
let warmUpStartTime = null

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.header('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200)
  }
  next()
})

app.get('/api/health', async (req, res) => {
  try {
    const browser = await getBrowser()
    res.json({ 
      status: 'ok', 
      ready: serverReady,
      timestamp: new Date().toISOString(),
      warmUpDuration: warmUpStartTime ? (Date.now() - warmUpStartTime) + 'ms' : null
    })
  } catch (e) {
    res.json({ 
      status: 'warming', 
      ready: false,
      message: 'Browser is warming up'
    })
  }
})

app.get('/api/warmup', async (req, res) => {
  try {
    warmUpStartTime = Date.now()
    await initBrowser()
    serverReady = true
    const duration = Date.now() - warmUpStartTime
    res.json({ 
      status: 'ok', 
      message: 'Browser warmed up successfully',
      duration: duration + 'ms'
    })
  } catch (error) {
    console.error('Warmup failed:', error)
    res.status(500).json({ error: 'Warmup failed', message: error.message })
  }
})

app.post('/api/export-pdf', async (req, res) => {
  try {
    const { resumeData, colorTheme, layout, fontFamily } = req.body
    
    if (!resumeData) {
      return res.status(400).json({ error: '缺少简历数据' })
    }

    console.log('收到 PDF 导出请求:', {
      name: resumeData.personalInfo?.name,
      colorTheme,
      layout,
      fontFamily
    })

    const pdfBuffer = await generatePDF({
      resumeData,
      colorTheme,
      layout,
      fontFamily
    })

    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', 'attachment; filename="resume.pdf"')
    res.setHeader('Content-Length', pdfBuffer.length)
    
    res.send(pdfBuffer)
  } catch (error) {
    console.error('导出 PDF 失败:', error)
    res.status(500).json({ 
      error: '导出 PDF 失败', 
      message: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    })
  }
})

app.use('/pdf-renderer', express.static(path.join(__dirname, 'pdf-renderer')))

function startServer(port = 3001) {
  return new Promise((resolve, reject) => {
    const server = app.listen(port, () => {
      console.log(`PDF 导出服务器运行在 http://localhost:${port}`)
      console.log('正在预热浏览器...')
      
      warmUpStartTime = Date.now()
      initBrowser().then(() => {
        serverReady = true
        const duration = Date.now() - warmUpStartTime
        console.log(`✅ 浏览器预热完成，耗时 ${duration}ms`)
        console.log('✅ PDF 导出服务已就绪')
      }).catch(err => {
        console.warn('⚠️  浏览器预热失败，将在首次请求时初始化:', err.message)
      })
      
      resolve(port)
    })

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.log(`端口 ${port} 已被占用，尝试端口 ${port + 1}`)
        startServer(port + 1).then(resolve).catch(reject)
      } else {
        reject(err)
      }
    })

    process.on('SIGTERM', () => {
      console.log('收到 SIGTERM，正在关闭浏览器...')
      closeBrowser()
      server.close(() => process.exit(0))
    })

    process.on('SIGINT', () => {
      console.log('\n收到 SIGINT，正在关闭浏览器...')
      closeBrowser()
      server.close(() => process.exit(0))
    })
  })
}

module.exports = { startServer, app }

if (require.main === module) {
  const port = process.env.PORT || 3001
  startServer(port)
}
