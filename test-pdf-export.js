const http = require('http');
const fs = require('fs');
const path = require('path');
const { defaultResume } = require('./src/data/defaultResume.js');

const resumeData = defaultResume;

const postData = JSON.stringify({
  resumeData,
  colorTheme: 'blue',
  layout: 'two-column',
  fontFamily: 'modern'
});

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/export-pdf',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log('📝 正在测试 PDF 导出功能...');
console.log('📄 简历姓名:', resumeData.personalInfo.name);
console.log('🎨 主题色调: blue');
console.log('📐 布局方式: two-column');
console.log('⏳ 请稍候，PDF 生成需要一点时间...\n');

const startTime = Date.now();
const outputFile = path.join(__dirname, 'test-output.pdf');

const req = http.request(options, (res) => {
  console.log(`✅ 服务器响应状态: ${res.statusCode}`);
  
  if (res.statusCode !== 200) {
    let errorData = '';
    res.on('data', (chunk) => {
      errorData += chunk;
    });
    res.on('end', () => {
      console.error('❌ 导出失败:', errorData);
      process.exit(1);
    });
    return;
  }

  const fileStream = fs.createWriteStream(outputFile);
  res.pipe(fileStream);

  let totalBytes = 0;
  res.on('data', (chunk) => {
    totalBytes += chunk.length;
    process.stdout.write(`\r📦 已接收数据: ${(totalBytes / 1024).toFixed(1)} KB`);
  });

  fileStream.on('finish', () => {
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log('');
    console.log('\n🎉 PDF 导出成功！');
    console.log(`📂 输出文件: ${outputFile}`);
    console.log(`📏 文件大小: ${(fs.statSync(outputFile).size / 1024).toFixed(1)} KB`);
    console.log(`⏱️  耗时: ${elapsed} 秒`);
    console.log('\n请打开 test-output.pdf 查看效果，检查：');
    console.log('  ✅ 中文是否正常显示（无乱码）');
    console.log('  ✅ 分页是否合理（无文字被切断）');
    console.log('  ✅ 布局是否和预览一致');
    console.log('  ✅ 主题色调是否正确');
    process.exit(0);
  });
});

req.on('error', (e) => {
  console.error('❌ 请求失败:', e.message);
  if (e.code === 'ECONNREFUSED') {
    console.error('\n💡 提示: 请先启动 PDF 导出服务：');
    console.error('   node server/pdfServer.js');
    console.error('   或双击 start-pdf-server.bat');
  }
  process.exit(1);
});

req.write(postData);
req.end();
