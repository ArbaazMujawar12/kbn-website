@echo off
setlocal
cd /d "%~dp0"
echo.
echo =============================================
echo   KBN Marathi Website - Development Server
echo =============================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed.
  echo Install Node.js 20 or newer, then run this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing required packages. This may take a few minutes...
  call npm install
  if errorlevel 1 (
    echo.
    echo npm install failed. Please open a terminal in this folder and run:
    echo npm install
    pause
    exit /b 1
  )
)
echo.
echo Starting the website...
echo Keep this window open while using the website.
start "KBN Website" http://localhost:5173/
call npm run dev
