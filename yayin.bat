@echo off
cd /d "%~dp0"
chcp 65001 >nul
where node >nul 2>nul || (echo Node.js LTS kurun https://nodejs.org/ & pause & exit /b 1)
node kurulum.mjs yayin
pause
