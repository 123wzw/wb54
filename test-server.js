const http = require('http');

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/health',
  method: 'GET'
};

console.log('正在测试 PDF 服务器连接...');

const req = http.request(options, (res) => {
  console.log(`状态码: ${res.statusCode}`);
  console.log(`响应头: ${JSON.stringify(res.headers)}`);
  
  res.setEncoding('utf8');
  res.on('data', (chunk) => {
    console.log(`响应体: ${chunk}`);
  });
  res.on('end', () => {
    console.log('测试完成');
    process.exit(0);
  });
});

req.on('error', (e) => {
  console.error(`请求遇到问题: ${e.message}`);
  console.log('正在尝试启动 PDF 服务器...');
  
  const { startServer } = require('./server/pdfServer');
  startServer(3001).then(port => {
    console.log(`服务器已启动在端口 ${port}`);
    
    setTimeout(() => {
      const req2 = http.request({ ...options, port }, (res2) => {
        console.log(`第二次请求状态码: ${res2.statusCode}`);
        res2.on('data', (chunk) => {
          console.log(`第二次响应体: ${chunk}`);
        });
        res2.on('end', () => {
          console.log('服务器运行正常！按 Ctrl+C 退出');
        });
      });
      req2.end();
    }, 1000);
  }).catch(err => {
    console.error('启动服务器失败:', err);
    process.exit(1);
  });
});

req.end();
