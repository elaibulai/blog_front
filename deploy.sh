#!/bin/bash
set -e  # 任何命令失败立即退出
echo "--------目标服务器执行部署脚本---------"
# 必要变量检查：缺失则直接退出
if [ -z "$PROJECT_NAME" ]; then
    echo "错误：缺少环境变量 PROJECT_NAME"
    exit 1
fi

if [ -z "$PM2_NAME" ]; then
    echo "错误：缺少环境变量 PM2_NAME"
    exit 1
fi

if [ -z "$PROJECT_PATH" ]; then
    echo "错误：缺少环境变量 PROJECT_PATH"
    exit 1
fi

# 进入项目目录
cd "$PROJECT_PATH" || { echo "无法进入目录 $PROJECT_PATH"; exit 1; }

echo "[$(date '+%Y-%m-%d %H:%M:%S')] 开始部署：$PM2_NAME"

# 使用配置文件启动/重启
pm2 reload "$PM2_NAME" --update-env || pm2 start npm --name "$PM2_NAME" -- start

#检查状态
pm2 list


echo "[$(date '+%Y-%m-%d %H:%M:%S')] 部署完成"