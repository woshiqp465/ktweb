#!/bin/bash

# KT智能拓客翻译 - 本地服务器启动脚本

echo "========================================="
echo "  KT智能拓客翻译 - 本地服务器"
echo "========================================="
echo ""

# 获取本机IP地址
IP_ADDRESS=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -1)

echo "正在启动HTTP服务器..."
echo ""
echo "访问地址："
echo "  本地访问: http://localhost:8000"
echo "  内网访问: http://$IP_ADDRESS:8000"
echo ""
echo "按 Ctrl+C 停止服务器"
echo "========================================="
echo ""

# 进入项目目录
cd "$(dirname "$0")"

# 启动Python HTTP服务器
python3 -m http.server 8000
