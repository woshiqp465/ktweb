@echo off
REM KT智能拓客翻译 - Windows本地服务器启动脚本

echo =========================================
echo   KT智能拓客翻译 - 本地服务器
echo =========================================
echo.

echo 正在启动HTTP服务器...
echo.

REM 获取本机IP地址
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
    set IP_ADDRESS=%%a
    goto :found
)
:found

echo 访问地址：
echo   本地访问: http://localhost:8000
echo   内网访问: http://%IP_ADDRESS:~1%:8000
echo.
echo 按 Ctrl+C 停止服务器
echo =========================================
echo.

REM 启动Python HTTP服务器
python -m http.server 8000

pause
