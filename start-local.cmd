@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>nul || goto :missing
where npm.cmd >nul 2>nul || goto :missing
if not exist "node_modules\next\dist\bin\next" (
  call npm.cmd ci
  if errorlevel 1 goto :error
)
set NEXT_TELEMETRY_DISABLED=1
node scripts\start-local.mjs
if errorlevel 1 goto :error
exit /b 0
:missing
echo Please install Node.js 22 with npm.
:error
pause
exit /b 1
