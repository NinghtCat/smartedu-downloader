@echo off
chcp 65001 >nul
echo ========================================
echo   国家中小学智慧教育平台 - 资源下载工具
echo ========================================
echo.
where node >nul 2>nul
if %errorlevel% neq 0 (
echo [提示] 检测到未安装Node.js
echo.
echo 请先安装Node.js：
echo 1. 双击运行 nodejs-v20.11.0-x64.msi
echo 2. 安装完成后重新打开此脚本
echo.
pause
exit)
echo [√] Node.js已安装:
node --version
echo.
if not exist node_modules (
echo [提示] 正在安装依赖包...
npm install
echo.
)
echo [√] 启动服务器...
echo 访问地址: http://localhost:3000
echo.
node server.js
pause
