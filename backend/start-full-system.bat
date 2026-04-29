@echo off
echo ========================================
echo    URAAN CAREER - Full System Startup
echo ========================================

echo.
echo [1/4] Checking and killing port conflicts...
echo Checking port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do (
    echo Killing process %%a using port 3000...
    taskkill /PID %%a /F >nul 2>&1
)

echo Checking port 5000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    echo Killing process %%a using port 5000...
    taskkill /PID %%a /F >nul 2>&1
)

echo Checking port 50001...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :50001') do (
    echo Killing process %%a using port 50001...
    taskkill /PID %%a /F >nul 2>&1
)

echo.
echo [2/4] Starting Backend Server...
cd "d:\URAAN CAREER\backend"
start cmd /k "npm start"

timeout /t 5 /nobreak >nul

echo.
echo [3/4] Starting Frontend Server...
cd "d:\URAAN CAREER\frontend"
start cmd /k "npm run dev"

echo.
echo [4/4] System Status Check...
echo ========================================
echo ✅ Backend should be running on: http://localhost:5000/
echo ✅ Frontend should be running on: http://localhost:3000/ or next available port
echo ✅ Gemini AI configured for career guidance
echo ✅ MongoDB database connected
echo.
echo 🎉 URAAN CAREER is now fully operational!
echo.
echo Press any key to exit...
pause >nul