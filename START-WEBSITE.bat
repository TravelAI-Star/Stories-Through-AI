@echo off
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo Python is required. Open Anaconda Prompt, cd into this folder, and run python -m http.server 8000 --bind 127.0.0.1
  pause
  exit /b 1
)
start "Stories Through AI" cmd /k python -m http.server 8000 --bind 127.0.0.1
timeout /t 2 /nobreak >nul
start "" http://127.0.0.1:8000/index.html
