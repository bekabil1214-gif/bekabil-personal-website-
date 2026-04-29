@echo off
echo Starting Portfolio Server...
cd /d "%~dp0"
echo.
echo Opening http://localhost:3000 in your browser...
start http://localhost:3000
npx serve dist -l 3000