const http = require('http');
const fs = require('fs');
const path = require('path');
const { defaultResume } = require('./src/data/defaultResume.js');

const tests = [
  { name: '经典纵向-蓝色', layout: 'single', theme: 'blue', output: 'test-single-blue.pdf' },
  { name: '两栏布局-绿色', layout: 'two-column', theme: 'green', output: 'test-two-green.pdf' },
  { name: '三栏布局-紫色', layout: 'three-column', theme: 'purple', output: 'test-three-purple.pdf' },
  { name: '两栏布局-橙色', layout: 'two-column', theme: 'orange', output: 'test-two-orange.pdf' },
];

function runTest(testConfig) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      resumeData: defaultResume,
      colorTheme: testConfig.theme,
      layout: testConfig.layout,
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

    const startTime = Date.now();
    const outputFile = path.join(__dirname, testConfig.output);

    const req = http.request(options, (res) => {
      if (res.statusCode !== 200) {
        let errorData = '';
        res.on('data', (chunk) => errorData += chunk);
        res.on('end', () => reject(new Error(`状态码 ${res.statusCode}: ${errorData}`)));
        return;
      }

      const fileStream = fs.createWriteStream(outputFile);
      res.pipe(fileStream);

      fileStream.on('finish', () => {
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
        const size = (fs.statSync(outputFile).size / 1024).toFixed(1);
        resolve({ name: testConfig.name, file: outputFile, size, elapsed });
      });
    });

    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

async function main() {
  console.log('🚀 开始多布局/多主题 PDF 导出测试\n');

  for (let i = 0; i < tests.length; i++) {
    const test = tests[i];
    process.stdout.write(`[${i + 1}/${tests.length}] 正在导出 ${test.name}...`);
    try {
      const result = await runTest(test);
      process.stdout.write(` ✅ 完成 (${result.size}KB, ${result.elapsed}s)\n`);
      console.log(`   📂 ${result.file}`);
    } catch (err) {
      process.stdout.write(` ❌ 失败\n`);
      console.error(`   错误: ${err.message}`);
    }
  }

  console.log('\n🎉 所有测试完成！');
  console.log('\n请在浏览器中打开导出的 PDF 文件，检查以下内容：');
  console.log('  ✅ 中文是否正常显示（无乱码、无方框）');
  console.log('  ✅ 文字是否有被分页切断的情况');
  console.log('  ✅ 各模块（经历、项目、技能等）是否完整');
  console.log('  ✅ 主题色调是否正确');
  console.log('  ✅ 布局是否符合预期');
}

main().catch(console.error);
