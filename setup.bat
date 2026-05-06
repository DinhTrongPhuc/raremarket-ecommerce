@echo off
REM RareMarket Project Setup Script for Windows

echo 🚀 RareMarket Setup
echo ====================

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js v16 or higher.
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✓ Node.js %NODE_VERSION% found

REM Backend setup
echo.
echo 📦 Setting up Backend...
cd backend
if not exist .env (
    copy .env.example .env
)

if not exist node_modules (
    call npm install
) else (
    echo ✓ Dependencies already installed
)

echo ✓ Backend setup complete
cd ..

REM Frontend setup
echo.
echo 📦 Setting up Frontend...
cd frontend
if not exist node_modules (
    call npm install
) else (
    echo ✓ Dependencies already installed
)

echo ✓ Frontend setup complete
cd ..

echo.
echo ✅ Setup complete!
echo.
echo Next steps:
echo 1. Backend: cd backend ^&^& npm run dev
echo 2. Frontend: cd frontend ^&^& npm run dev
echo 3. Open http://localhost:5173 in your browser
echo.
echo Or use Docker Compose:
echo   docker-compose up
