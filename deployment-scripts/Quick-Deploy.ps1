# Quick Deploy Script for AI Course Planners
# Simplified version for immediate deployment

param(
    [switch]$StartServers,
    [switch]$BuildProduction
)

Write-Host "🚀 AI Course Planner Quick Deploy" -ForegroundColor Green
Write-Host "=================================" -ForegroundColor Green

# Check WSL
Write-Host "Checking WSL..." -ForegroundColor Yellow
if (!(Get-Command wsl -ErrorAction SilentlyContinue)) {
    Write-Host "❌ WSL not found. Please install WSL first." -ForegroundColor Red
    exit 1
}

# Set distribution
$WSL_DISTRO = "Ubuntu-22.04"
$PROJECT_DIR = "ai-course-planners"

Write-Host "✅ WSL found. Using distribution: $WSL_DISTRO" -ForegroundColor Green

# Create project and install Node.js
Write-Host "Setting up environment..." -ForegroundColor Yellow
wsl -d $WSL_DISTRO -- bash -c @"
    # Update system
    sudo apt update -y
    
    # Install Node.js if not present
    if ! command -v node &> /dev/null; then
        echo "Installing Node.js..."
        curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
        sudo apt-get install -y nodejs
    fi
    
    # Install global packages
    npm install -g pnpm serve concurrently
    
    # Create project directory
    mkdir -p ~/$PROJECT_DIR
    cd ~/$PROJECT_DIR
    
    # Create package.json for the suite
    cat > package.json << 'EOF'
{
  "name": "ai-course-planner-suite",
  "version": "1.0.0",
  "scripts": {
    "dev": "concurrently \"npm run dev:hub\" \"npm run dev:production\" \"npm run dev:bootcamp\"",
    "dev:hub": "cd unified-course-hub && npm start",
    "dev:production": "cd production-course-planner && PORT=3001 npm start",
    "dev:bootcamp": "cd llm-bootcamp-planner && PORT=3002 npm start",
    "build:all": "npm run build:hub && npm run build:production && npm run build:bootcamp",
    "build:hub": "cd unified-course-hub && npm run build",
    "build:production": "cd production-course-planner && npm run build", 
    "build:bootcamp": "cd llm-bootcamp-planner && npm run build"
  },
  "devDependencies": {
    "concurrently": "^8.2.2"
  }
}
EOF
    
    npm install
"@

Write-Host "✅ Environment setup complete" -ForegroundColor Green

# Create React apps
Write-Host "Creating React applications..." -ForegroundColor Yellow
wsl -d $WSL_DISTRO -- bash -c @"
    cd ~/$PROJECT_DIR
    
    # Create apps if they don't exist
    if [ ! -d "unified-course-hub" ]; then
        echo "Creating Unified Course Hub..."
        npx create-react-app unified-course-hub
        cd unified-course-hub
        npm install lucide-react react-router-dom
        cd ..
    fi
    
    if [ ! -d "production-course-planner" ]; then
        echo "Creating Production Course Planner..."
        npx create-react-app production-course-planner
        cd production-course-planner
        npm install lucide-react
        cd ..
    fi
    
    if [ ! -d "llm-bootcamp-planner" ]; then
        echo "Creating LLM Bootcamp Planner..."
        npx create-react-app llm-bootcamp-planner
        cd llm-bootcamp-planner
        npm install lucide-react
        cd ..
    fi
"@

Write-Host "✅ React applications created" -ForegroundColor Green

# Create start script
Write-Host "Creating helper scripts..." -ForegroundColor Yellow
wsl -d $WSL_DISTRO -- bash -c @"
    cd ~/$PROJECT_DIR
    
    # Create start script
    cat > start.sh << 'EOF'
#!/bin/bash
echo "🚀 Starting AI Course Planner Suite"
echo "=================================="
echo "Hub: http://localhost:3000"
echo "Production: http://localhost:3001"
echo "Bootcamp: http://localhost:3002"
echo ""
echo "Press Ctrl+C to stop all servers"
npm run dev
EOF
    chmod +x start.sh
    
    # Create build script
    cat > build.sh << 'EOF'
#!/bin/bash
echo "🏗️ Building AI Course Planner Suite"
echo "=================================="
npm run build:all
echo "✅ Build complete!"
EOF
    chmod +x build.sh
"@

Write-Host "✅ Helper scripts created" -ForegroundColor Green

# Build if requested
if ($BuildProduction) {
    Write-Host "Building for production..." -ForegroundColor Yellow
    wsl -d $WSL_DISTRO -- bash -c "cd ~/$PROJECT_DIR && ./build.sh"
    Write-Host "✅ Production build complete" -ForegroundColor Green
}

# Start servers if requested
if ($StartServers) {
    Write-Host "Starting development servers..." -ForegroundColor Yellow
    Write-Host "🌐 Opening servers at:" -ForegroundColor Cyan
    Write-Host "   Hub: http://localhost:3000" -ForegroundColor White
    Write-Host "   Production: http://localhost:3001" -ForegroundColor White
    Write-Host "   Bootcamp: http://localhost:3002" -ForegroundColor White
    
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "wsl -d $WSL_DISTRO -- bash -c 'cd ~/$PROJECT_DIR && ./start.sh'"
    
    # Wait a moment then open browser
    Start-Sleep 3
    Start-Process "http://localhost:3000"
}

# Create Windows shortcuts
$shortcutContent = @"
@echo off
title AI Course Planner Suite
echo 🚀 AI Course Planner Suite
echo ==========================
echo.
echo Choose an option:
echo 1. Start Development Servers
echo 2. Build for Production
echo 3. Open Project in WSL
echo 4. Exit
echo.
set /p choice="Enter choice (1-4): "

if "%choice%"=="1" (
    echo Starting development servers...
    wsl -d $WSL_DISTRO -- bash -c "cd ~/$PROJECT_DIR && ./start.sh"
) else if "%choice%"=="2" (
    echo Building for production...
    wsl -d $WSL_DISTRO -- bash -c "cd ~/$PROJECT_DIR && ./build.sh"
    pause
) else if "%choice%"=="3" (
    echo Opening WSL terminal...
    wsl -d $WSL_DISTRO -- bash -c "cd ~/$PROJECT_DIR && bash"
) else if "%choice%"=="4" (
    exit
) else (
    echo Invalid choice. Please try again.
    pause
    goto start
)
"@

$shortcutContent | Out-File -FilePath ".\AI-Course-Planner-Menu.bat" -Encoding ASCII

Write-Host ""
Write-Host "🎉 Quick Deploy Complete!" -ForegroundColor Green
Write-Host "=========================" -ForegroundColor Green
Write-Host ""
Write-Host "📁 Project created at: ~/$PROJECT_DIR (in WSL)" -ForegroundColor Cyan
Write-Host "🪟 Windows path: \\wsl$\$WSL_DISTRO\home\$env:USERNAME\$PROJECT_DIR" -ForegroundColor Cyan
Write-Host ""
Write-Host "🚀 Quick Commands:" -ForegroundColor Yellow
Write-Host "   wsl -d $WSL_DISTRO" -ForegroundColor White
Write-Host "   cd ~/$PROJECT_DIR" -ForegroundColor White
Write-Host "   ./start.sh" -ForegroundColor White
Write-Host ""
Write-Host "📄 Created AI-Course-Planner-Menu.bat for easy access" -ForegroundColor Cyan
Write-Host ""
Write-Host "✅ Ready to develop! Open http://localhost:3000 after starting servers" -ForegroundColor Green
