@echo off
echo 开始自动部署到GitHub...

REM 检查Git状态
git status

REM 添加所有更改
git add .

REM 提交更改
git commit -m "自动部署: %date% %time%"

REM 推送到GitHub
git push origin gh-pages

echo 部署完成！
echo 您的网站将在几分钟后生效: https://asyiyu.github.io/yiyu-website/
pause