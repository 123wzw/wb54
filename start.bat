@echo off
echo ========================================
echo    Resume Builder - 简历生成器
echo ========================================
echo.
echo 正在启动 PDF 导出服务...
start "PDF Server" cmd /k "node server/pdfServer.js"
echo.
echo 等待 PDF 服务启动...
timeout /t 3 /nobreak >nul
echo.
echo 正在启动前端开发服务器...
echo.
npm run dev
