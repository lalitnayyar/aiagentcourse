@echo off
title AI Course Planner Suite - One Click Deploy
color 0A

echo.
echo  ╔══════════════════════════════════════════════════════════════╗
echo  ║                AI Course Planner Suite                       ║
echo  ║                   One-Click Deployment                       ║
echo  ╚══════════════════════════════════════════════════════════════╝
echo.

echo [INFO] Starting automated deployment...
echo.

REM Check if WSL is available
wsl --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] WSL is not installed or not available
    echo [INFO] Please install WSL first using: wsl --install
    pause
    exit /b 1
)

echo [SUCCESS] WSL is available
echo.

REM Set variables
set WSL_DISTRO=Ubuntu-22.04
set PROJECT_NAME=ai-course-planners

echo [INFO] Using WSL Distribution: %WSL_DISTRO%
echo [INFO] Project Name: %PROJECT_NAME%
echo.

REM Check if distribution exists
wsl -l -q | findstr /C:"%WSL_DISTRO%" >nul
if %errorlevel% neq 0 (
    echo [WARNING] %WSL_DISTRO% not found
    echo [INFO] Installing %WSL_DISTRO%...
    wsl --install -d %WSL_DISTRO%
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install %WSL_DISTRO%
        pause
        exit /b 1
    )
    echo [SUCCESS] %WSL_DISTRO% installed
)

echo [INFO] Setting up development environment...
echo.

REM Run the complete setup in WSL
wsl -d %WSL_DISTRO% -- bash -c "
    set -e
    
    echo '[INFO] Updating system packages...'
    sudo apt update -y >/dev/null 2>&1
    
    echo '[INFO] Installing essential tools...'
    sudo apt install -y curl wget git build-essential >/dev/null 2>&1
    
    echo '[INFO] Installing Node.js 20.x...'
    if ! command -v node &> /dev/null; then
        curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - >/dev/null 2>&1
        sudo apt-get install -y nodejs >/dev/null 2>&1
    fi
    
    echo '[INFO] Installing global packages...'
    npm install -g pnpm serve concurrently >/dev/null 2>&1
    
    echo '[INFO] Creating project structure...'
    mkdir -p ~/%PROJECT_NAME%
    cd ~/%PROJECT_NAME%
    
    # Create main package.json
    cat > package.json << 'EOF'
{
  \"name\": \"ai-course-planner-suite\",
  \"version\": \"1.0.0\",
  \"description\": \"Professional AI Course Planner Suite\",
  \"scripts\": {
    \"dev\": \"concurrently \\\"npm run dev:hub\\\" \\\"npm run dev:production\\\" \\\"npm run dev:bootcamp\\\"\",
    \"dev:hub\": \"cd unified-course-hub && npm start\",
    \"dev:production\": \"cd production-course-planner && PORT=3001 npm start\",
    \"dev:bootcamp\": \"cd llm-bootcamp-planner && PORT=3002 npm start\",
    \"build:all\": \"npm run build:hub && npm run build:production && npm run build:bootcamp\",
    \"build:hub\": \"cd unified-course-hub && npm run build\",
    \"build:production\": \"cd production-course-planner && npm run build\",
    \"build:bootcamp\": \"cd llm-bootcamp-planner && npm run build\",
    \"serve:all\": \"concurrently \\\"npm run serve:hub\\\" \\\"npm run serve:production\\\" \\\"npm run serve:bootcamp\\\"\",
    \"serve:hub\": \"cd unified-course-hub && serve -s build -l 5000\",
    \"serve:production\": \"cd production-course-planner && serve -s build -l 5001\",
    \"serve:bootcamp\": \"cd llm-bootcamp-planner && serve -s build -l 5002\"
  },
  \"devDependencies\": {
    \"concurrently\": \"^8.2.2\"
  }
}
EOF
    
    npm install >/dev/null 2>&1
    
    echo '[INFO] Creating React applications...'
    
    # Create Unified Course Hub
    if [ ! -d 'unified-course-hub' ]; then
        echo '[INFO] Creating Unified Course Hub...'
        npx create-react-app unified-course-hub >/dev/null 2>&1
        cd unified-course-hub
        npm install lucide-react react-router-dom >/dev/null 2>&1
        cd ..
    fi
    
    # Create Production Course Planner
    if [ ! -d 'production-course-planner' ]; then
        echo '[INFO] Creating Production Course Planner...'
        npx create-react-app production-course-planner >/dev/null 2>&1
        cd production-course-planner
        npm install lucide-react >/dev/null 2>&1
        cd ..
    fi
    
    # Create LLM Bootcamp Planner
    if [ ! -d 'llm-bootcamp-planner' ]; then
        echo '[INFO] Creating LLM Bootcamp Planner...'
        npx create-react-app llm-bootcamp-planner >/dev/null 2>&1
        cd llm-bootcamp-planner
        npm install lucide-react >/dev/null 2>&1
        cd ..
    fi
    
    echo '[INFO] Creating helper scripts...'
    
    # Create start script
    cat > start-dev.sh << 'EOF'
#!/bin/bash
echo \"🚀 AI Course Planner Suite - Development Mode\"
echo \"=============================================\"
echo \"\"
echo \"🌐 Applications will be available at:\"
echo \"   📱 Main Hub: http://localhost:3000\"
echo \"   🏭 Production Planner: http://localhost:3001\"
echo \"   🎓 Bootcamp Planner: http://localhost:3002\"
echo \"\"
echo \"⏳ Starting servers... (this may take a moment)\"
echo \"\"
echo \"Press Ctrl+C to stop all servers\"
echo \"\"
npm run dev
EOF
    chmod +x start-dev.sh
    
    # Create build script
    cat > build-production.sh << 'EOF'
#!/bin/bash
echo \"🏗️ AI Course Planner Suite - Production Build\"
echo \"=============================================\"
echo \"\"
echo \"Building all applications for production...\"
npm run build:all
echo \"\"
echo \"✅ Production build complete!\"
echo \"\"
echo \"📁 Built files are located in:\"
echo \"   - unified-course-hub/build/\"
echo \"   - production-course-planner/build/\"
echo \"   - llm-bootcamp-planner/build/\"
EOF
    chmod +x build-production.sh
    
    # Create serve script
    cat > serve-production.sh << 'EOF'
#!/bin/bash
echo \"🌐 AI Course Planner Suite - Production Server\"
echo \"=============================================\"
echo \"\"
echo \"🌐 Production applications available at:\"
echo \"   📱 Main Hub: http://localhost:5000\"
echo \"   🏭 Production Planner: http://localhost:5001\"
echo \"   🎓 Bootcamp Planner: http://localhost:5002\"
echo \"\"
echo \"Press Ctrl+C to stop all servers\"
echo \"\"
npm run serve:all
EOF
    chmod +x serve-production.sh
    
    # Create sample data
    mkdir -p assets
    cat > assets/course_content.json << 'EOF'
{
  \"courseName\": \"Generative and Agentic AI in Production\",
  \"totalWeeks\": 4,
  \"totalLessons\": 122,
  \"description\": \"Master enterprise-grade AI development with real-world projects\"
}
EOF
    
    cat > assets/bootcamp_course_content.json << 'EOF'
{
  \"courseName\": \"LLM Agentic AI Engineer Bootcamp\",
  \"totalDays\": 14,
  \"totalLessons\": 284,
  \"description\": \"Intensive bootcamp covering the complete spectrum of LLM engineering\"
}
EOF
    
    echo '[SUCCESS] Project setup complete!'
    echo ''
    echo '📁 Project location: ~/%PROJECT_NAME%'
    echo '🪟 Windows path: \\\\wsl$\\%WSL_DISTRO%\\home\\'\$USER'\\%PROJECT_NAME%'
    echo ''
    echo '🚀 Quick start commands:'
    echo '   ./start-dev.sh          # Start development servers'
    echo '   ./build-production.sh   # Build for production'
    echo '   ./serve-production.sh   # Serve production build'
"

if %errorlevel% neq 0 (
    echo [ERROR] Setup failed
    pause
    exit /b 1
)

echo.
echo [SUCCESS] Deployment completed successfully!
echo.

REM Create menu batch file
(
echo @echo off
echo title AI Course Planner Suite - Control Panel
echo color 0B
echo.
echo  ╔══════════════════════════════════════════════════════════════╗
echo  ║                AI Course Planner Suite                       ║
echo  ║                     Control Panel                            ║
echo  ╚══════════════════════════════════════════════════════════════╝
echo.
echo Choose an option:
echo.
echo  1. 🚀 Start Development Servers
echo  2. 🏗️  Build for Production
echo  3. 🌐 Serve Production Build
echo  4. 📁 Open Project in WSL Terminal
echo  5. 🌍 Open Main Hub in Browser
echo  6. ❌ Exit
echo.
set /p choice="Enter your choice (1-6): "
echo.
echo if "%%choice%%"=="1" (
echo     echo [INFO] Starting development servers...
echo     echo [INFO] This will open 3 servers on ports 3000, 3001, and 3002
echo     echo.
echo     wsl -d %WSL_DISTRO% -- bash -c "cd ~/%PROJECT_NAME% && ./start-dev.sh"
echo ^) else if "%%choice%%"=="2" (
echo     echo [INFO] Building for production...
echo     wsl -d %WSL_DISTRO% -- bash -c "cd ~/%PROJECT_NAME% && ./build-production.sh"
echo     echo.
echo     echo [SUCCESS] Build complete!
echo     pause
echo ^) else if "%%choice%%"=="3" (
echo     echo [INFO] Serving production build...
echo     echo [INFO] This will serve built apps on ports 5000, 5001, and 5002
echo     echo.
echo     wsl -d %WSL_DISTRO% -- bash -c "cd ~/%PROJECT_NAME% && ./serve-production.sh"
echo ^) else if "%%choice%%"=="4" (
echo     echo [INFO] Opening WSL terminal in project directory...
echo     wsl -d %WSL_DISTRO% -- bash -c "cd ~/%PROJECT_NAME% && bash"
echo ^) else if "%%choice%%"=="5" (
echo     echo [INFO] Opening browser...
echo     start http://localhost:3000
echo     echo [INFO] Make sure development servers are running first!
echo     pause
echo ^) else if "%%choice%%"=="6" (
echo     exit
echo ^) else (
echo     echo [ERROR] Invalid choice. Please try again.
echo     pause
echo     goto start
echo ^)
) > "AI-Course-Planner-Control-Panel.bat"

echo [INFO] Created control panel: AI-Course-Planner-Control-Panel.bat
echo.

REM Create quick start batch file
(
echo @echo off
echo title AI Course Planner Suite - Quick Start
echo echo 🚀 Starting AI Course Planner Suite...
echo echo.
echo echo 🌐 Opening development servers:
echo echo    Main Hub: http://localhost:3000
echo echo    Production: http://localhost:3001  
echo echo    Bootcamp: http://localhost:3002
echo echo.
echo echo ⏳ Please wait while servers start...
echo echo.
echo start http://localhost:3000
echo wsl -d %WSL_DISTRO% -- bash -c "cd ~/%PROJECT_NAME% && ./start-dev.sh"
) > "Quick-Start-AI-Planners.bat"

echo [INFO] Created quick start: Quick-Start-AI-Planners.bat
echo.

echo  ╔══════════════════════════════════════════════════════════════╗
echo  ║                    DEPLOYMENT COMPLETE!                     ║
echo  ╚══════════════════════════════════════════════════════════════╝
echo.
echo [SUCCESS] AI Course Planner Suite has been deployed successfully!
echo.
echo 📁 Project Location:
echo    WSL: ~/%PROJECT_NAME%
echo    Windows: \\wsl$\%WSL_DISTRO%\home\%USERNAME%\%PROJECT_NAME%
echo.
echo 🎮 Control Files Created:
echo    📋 AI-Course-Planner-Control-Panel.bat  (Full control panel)
echo    🚀 Quick-Start-AI-Planners.bat          (One-click start)
echo.
echo 🌐 Development URLs (after starting servers):
echo    📱 Main Hub: http://localhost:3000
echo    🏭 Production Planner: http://localhost:3001
echo    🎓 Bootcamp Planner: http://localhost:3002
echo.
echo 🚀 Quick Start:
echo    1. Double-click "Quick-Start-AI-Planners.bat"
echo    2. Wait for servers to start
echo    3. Browser will open automatically
echo.
echo ✅ Ready to use! Enjoy your AI Course Planner Suite!
echo.

pause
