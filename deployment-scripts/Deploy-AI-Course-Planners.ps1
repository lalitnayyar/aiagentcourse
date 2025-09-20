# AI Course Planner Suite - Automated Deployment Script for WSL Ubuntu
# This script automates the complete setup and deployment process

param(
    [Parameter(Mandatory=$false)]
    [string]$WSLDistribution = "Ubuntu-22.04",
    
    [Parameter(Mandatory=$false)]
    [string]$ProjectPath = "ai-course-planner-suite",
    
    [Parameter(Mandatory=$false)]
    [switch]$SkipNodeInstall,
    
    [Parameter(Mandatory=$false)]
    [switch]$ProductionBuild,
    
    [Parameter(Mandatory=$false)]
    [switch]$StartServers
)

# Color functions for better output
function Write-ColorOutput($ForegroundColor) {
    $fc = $host.UI.RawUI.ForegroundColor
    $host.UI.RawUI.ForegroundColor = $ForegroundColor
    if ($args) {
        Write-Output $args
    }
    else {
        $input | Write-Output
    }
    $host.UI.RawUI.ForegroundColor = $fc
}

function Write-Success { Write-ColorOutput Green $args }
function Write-Warning { Write-ColorOutput Yellow $args }
function Write-Error { Write-ColorOutput Red $args }
function Write-Info { Write-ColorOutput Cyan $args }

# Progress tracking
$script:StepCount = 0
$script:TotalSteps = 15

function Write-Progress {
    param([string]$Activity, [string]$Status)
    $script:StepCount++
    Write-Progress -Activity $Activity -Status $Status -PercentComplete (($script:StepCount / $script:TotalSteps) * 100)
    Write-Info "[$script:StepCount/$script:TotalSteps] $Activity - $Status"
}

# Error handling
$ErrorActionPreference = "Stop"
trap {
    Write-Error "An error occurred: $_"
    Write-Error "Line: $($_.InvocationInfo.ScriptLineNumber)"
    exit 1
}

Write-Success "=== AI Course Planner Suite Deployment Script ==="
Write-Info "Starting automated deployment process..."

# Step 1: Verify WSL is installed and running
Write-Progress "WSL Verification" "Checking WSL installation"
try {
    $wslVersion = wsl --version 2>$null
    if ($LASTEXITCODE -ne 0) {
        throw "WSL not found or not properly installed"
    }
    Write-Success "WSL is installed and available"
} catch {
    Write-Error "WSL is not installed. Please install WSL first using: wsl --install"
    exit 1
}

# Step 2: Check if specified distribution exists
Write-Progress "Distribution Check" "Verifying $WSLDistribution"
$distributions = wsl -l -q
if ($distributions -notcontains $WSLDistribution) {
    Write-Warning "$WSLDistribution not found. Available distributions:"
    wsl -l -v
    Write-Info "Installing $WSLDistribution..."
    wsl --install -d $WSLDistribution
    Write-Success "$WSLDistribution installed successfully"
} else {
    Write-Success "$WSLDistribution is available"
}

# Step 3: Update system packages
Write-Progress "System Update" "Updating Ubuntu packages"
wsl -d $WSLDistribution -- bash -c "sudo apt update && sudo apt upgrade -y"
Write-Success "System packages updated"

# Step 4: Install essential build tools
Write-Progress "Build Tools" "Installing essential development tools"
wsl -d $WSLDistribution -- bash -c "sudo apt install -y curl wget git build-essential"
Write-Success "Build tools installed"

# Step 5: Install Node.js (if not skipped)
if (-not $SkipNodeInstall) {
    Write-Progress "Node.js Installation" "Installing Node.js 20.x"
    wsl -d $WSLDistribution -- bash -c @"
        curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
        sudo apt-get install -y nodejs
"@
    
    # Verify Node.js installation
    $nodeVersion = wsl -d $WSLDistribution -- node --version
    $npmVersion = wsl -d $WSLDistribution -- npm --version
    Write-Success "Node.js $nodeVersion and npm $npmVersion installed"
} else {
    Write-Info "Skipping Node.js installation as requested"
}

# Step 6: Install pnpm for faster package management
Write-Progress "Package Manager" "Installing pnpm"
wsl -d $WSLDistribution -- npm install -g pnpm
Write-Success "pnpm installed"

# Step 7: Create project directory structure
Write-Progress "Project Setup" "Creating directory structure"
wsl -d $WSLDistribution -- bash -c @"
    cd ~
    mkdir -p $ProjectPath
    cd $ProjectPath
    mkdir -p unified-course-hub production-course-planner llm-bootcamp-planner assets docs
"@
Write-Success "Project directory structure created"

# Step 8: Create React applications
Write-Progress "React Apps" "Creating React applications"

# Create Unified Course Hub
Write-Info "Creating Unified Course Hub..."
wsl -d $WSLDistribution -- bash -c @"
    cd ~/$ProjectPath/unified-course-hub
    npx create-react-app . --template typescript
    npm install react-router-dom lucide-react framer-motion
    npm install -D tailwindcss postcss autoprefixer @types/node
    npx tailwindcss init -p
"@

# Create Production Course Planner
Write-Info "Creating Production Course Planner..."
wsl -d $WSLDistribution -- bash -c @"
    cd ~/$ProjectPath/production-course-planner
    npx create-react-app . --template typescript
    npm install lucide-react framer-motion recharts date-fns
    npm install -D tailwindcss postcss autoprefixer @types/node
    npx tailwindcss init -p
"@

# Create LLM Bootcamp Planner
Write-Info "Creating LLM Bootcamp Planner..."
wsl -d $WSLDistribution -- bash -c @"
    cd ~/$ProjectPath/llm-bootcamp-planner
    npx create-react-app . --template typescript
    npm install lucide-react framer-motion recharts
    npm install -D tailwindcss postcss autoprefixer @types/node
    npx tailwindcss init -p
"@

Write-Success "React applications created"

# Step 9: Configure Tailwind CSS for all projects
Write-Progress "Styling Setup" "Configuring Tailwind CSS"
$tailwindConfig = @'
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
      },
    },
  },
  plugins: [],
}
'@

$indexCSS = @'
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
  }
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
'@

# Apply Tailwind config to all projects
$projects = @("unified-course-hub", "production-course-planner", "llm-bootcamp-planner")
foreach ($project in $projects) {
    wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath/$project && echo '$tailwindConfig' > tailwind.config.js"
    wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath/$project && echo '$indexCSS' > src/index.css"
}

Write-Success "Tailwind CSS configured for all projects"

# Step 10: Create root package.json for concurrent development
Write-Progress "Development Setup" "Creating root package.json"
$rootPackageJson = @'
{
  "name": "ai-course-planner-suite",
  "version": "1.0.0",
  "description": "Professional AI Course Planner Suite with unified interface",
  "scripts": {
    "dev": "concurrently \"npm run dev:hub\" \"npm run dev:production\" \"npm run dev:bootcamp\"",
    "dev:hub": "cd unified-course-hub && npm start",
    "dev:production": "cd production-course-planner && PORT=3001 npm start",
    "dev:bootcamp": "cd llm-bootcamp-planner && PORT=3002 npm start",
    "build:all": "npm run build:hub && npm run build:production && npm run build:bootcamp",
    "build:hub": "cd unified-course-hub && npm run build",
    "build:production": "cd production-course-planner && npm run build",
    "build:bootcamp": "cd llm-bootcamp-planner && npm run build",
    "install:all": "npm run install:hub && npm run install:production && npm run install:bootcamp",
    "install:hub": "cd unified-course-hub && npm install",
    "install:production": "cd production-course-planner && npm install",
    "install:bootcamp": "cd llm-bootcamp-planner && npm install",
    "serve:all": "concurrently \"npm run serve:hub\" \"npm run serve:production\" \"npm run serve:bootcamp\"",
    "serve:hub": "cd unified-course-hub && serve -s build -l 5000",
    "serve:production": "cd production-course-planner && serve -s build -l 5001",
    "serve:bootcamp": "cd llm-bootcamp-planner && serve -s build -l 5002"
  },
  "devDependencies": {
    "concurrently": "^8.2.2",
    "serve": "^14.2.1"
  },
  "keywords": ["ai", "course-planner", "react", "education", "llm", "bootcamp"],
  "author": "AI Course Planner Suite",
  "license": "MIT"
}
'@

wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath && echo '$rootPackageJson' > package.json"
wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath && npm install"
Write-Success "Root package.json created and dependencies installed"

# Step 11: Create sample course data files
Write-Progress "Data Setup" "Creating sample course data"
$sampleCourseData = @'
{
  "courseName": "Generative and Agentic AI in Production",
  "totalWeeks": 4,
  "totalLessons": 122,
  "sections": [
    {
      "week": "Week 1",
      "title": "SaaS Development Fundamentals",
      "lessons": 30,
      "topics": ["Vercel Deployment", "Next.js", "OpenAI Integration", "AWS Setup"]
    },
    {
      "week": "Week 2", 
      "title": "Platform Engineering",
      "lessons": 32,
      "topics": ["Terraform", "CI/CD", "Infrastructure as Code", "DevOps"]
    },
    {
      "week": "Week 3",
      "title": "Multi-Cloud Deployment", 
      "lessons": 25,
      "topics": ["Azure", "GCP", "SageMaker", "Cross-platform"]
    },
    {
      "week": "Week 4",
      "title": "Enterprise Systems",
      "lessons": 35, 
      "topics": ["Aurora", "LangFuse", "Multi-agent", "Production"]
    }
  ]
}
'@

$sampleBootcampData = @'
{
  "courseName": "LLM Agentic AI Engineer Bootcamp",
  "totalDays": 14,
  "totalLessons": 284,
  "parts": [
    {
      "name": "Part A: Closed-Source LLMs",
      "days": "Days 1-4",
      "lessons": 85,
      "focus": "API Integration & Gradio"
    },
    {
      "name": "Part B: Open-Source & RAG",
      "days": "Days 5-9", 
      "lessons": 120,
      "focus": "Hugging Face & Fine-tuning"
    },
    {
      "name": "Part C: Multi-Agent Systems",
      "days": "Days 10-14",
      "lessons": 79,
      "focus": "AutoGen, LangGraph, CrewAI"
    }
  ]
}
'@

wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath/assets && echo '$sampleCourseData' > course_content.json"
wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath/assets && echo '$sampleBootcampData' > bootcamp_course_content.json"
Write-Success "Sample course data files created"

# Step 12: Create environment files
Write-Progress "Environment Setup" "Creating environment configuration"
$envHub = @'
REACT_APP_COURSE_NAME="AI Course Planner Hub"
REACT_APP_PRODUCTION_PLANNER_URL="http://localhost:3001"
REACT_APP_BOOTCAMP_PLANNER_URL="http://localhost:3002"
REACT_APP_VERSION="1.0.0"
'@

$envProduction = @'
REACT_APP_COURSE_NAME="Generative and Agentic AI in Production"
REACT_APP_COURSE_TYPE="production"
REACT_APP_TOTAL_LESSONS="122"
REACT_APP_DURATION="4 weeks"
'@

$envBootcamp = @'
REACT_APP_COURSE_NAME="LLM Agentic AI Engineer Bootcamp"
REACT_APP_COURSE_TYPE="bootcamp"
REACT_APP_TOTAL_LESSONS="284"
REACT_APP_DURATION="14 days"
'@

wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath/unified-course-hub && echo '$envHub' > .env"
wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath/production-course-planner && echo '$envProduction' > .env"
wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath/llm-bootcamp-planner && echo '$envBootcamp' > .env"
Write-Success "Environment files created"

# Step 13: Install serve globally for production serving
Write-Progress "Production Tools" "Installing serve for production deployment"
wsl -d $WSLDistribution -- npm install -g serve
Write-Success "Serve installed globally"

# Step 14: Build applications if requested
if ($ProductionBuild) {
    Write-Progress "Production Build" "Building all applications for production"
    wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath && npm run build:all"
    Write-Success "All applications built for production"
}

# Step 15: Create deployment scripts
Write-Progress "Deployment Scripts" "Creating helper scripts"

$startDevScript = @'
#!/bin/bash
echo "Starting AI Course Planner Suite Development Servers..."
echo "Hub: http://localhost:3000"
echo "Production Planner: http://localhost:3001" 
echo "Bootcamp Planner: http://localhost:3002"
echo ""
echo "Press Ctrl+C to stop all servers"
npm run dev
'@

$buildScript = @'
#!/bin/bash
echo "Building AI Course Planner Suite for Production..."
npm run build:all
echo "Build complete! Built files are in each project's build/ directory"
'@

$serveScript = @'
#!/bin/bash
echo "Serving AI Course Planner Suite (Production Build)..."
echo "Hub: http://localhost:5000"
echo "Production Planner: http://localhost:5001"
echo "Bootcamp Planner: http://localhost:5002"
echo ""
echo "Press Ctrl+C to stop all servers"
npm run serve:all
'@

wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath && echo '$startDevScript' > start-dev.sh && chmod +x start-dev.sh"
wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath && echo '$buildScript' > build-all.sh && chmod +x build-all.sh"
wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath && echo '$serveScript' > serve-all.sh && chmod +x serve-all.sh"

Write-Success "Helper scripts created"

# Final step: Start servers if requested
if ($StartServers) {
    Write-Progress "Server Startup" "Starting development servers"
    Write-Info "Starting development servers..."
    Write-Info "Hub will be available at: http://localhost:3000"
    Write-Info "Production Planner at: http://localhost:3001"
    Write-Info "Bootcamp Planner at: http://localhost:3002"
    
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "wsl -d $WSLDistribution -- bash -c 'cd ~/$ProjectPath && ./start-dev.sh'"
}

# Completion summary
Write-Progress "Deployment Complete" "All tasks completed successfully"
Write-Success "`n=== DEPLOYMENT COMPLETED SUCCESSFULLY ==="
Write-Info "`nProject Location: ~/$ProjectPath (in WSL)"
Write-Info "Windows Path: \\wsl$\$WSLDistribution\home\$env:USERNAME\$ProjectPath"

Write-Info "`n📁 Project Structure:"
Write-Info "├── unified-course-hub/          (Main landing page - Port 3000)"
Write-Info "├── production-course-planner/   (Production course - Port 3001)"
Write-Info "├── llm-bootcamp-planner/        (Bootcamp course - Port 3002)"
Write-Info "├── assets/                      (Course data files)"
Write-Info "└── docs/                        (Documentation)"

Write-Info "`n🚀 Quick Start Commands (run in WSL):"
Write-Info "cd ~/$ProjectPath"
Write-Info "./start-dev.sh          # Start development servers"
Write-Info "./build-all.sh          # Build for production"
Write-Info "./serve-all.sh          # Serve production builds"

Write-Info "`n🌐 Development URLs:"
Write-Info "Main Hub: http://localhost:3000"
Write-Info "Production Planner: http://localhost:3001"
Write-Info "Bootcamp Planner: http://localhost:3002"

if ($ProductionBuild) {
    Write-Info "`n🏭 Production URLs:"
    Write-Info "Main Hub: http://localhost:5000"
    Write-Info "Production Planner: http://localhost:5001"
    Write-Info "Bootcamp Planner: http://localhost:5002"
}

Write-Info "`n📝 Next Steps:"
Write-Info "1. Open WSL terminal: wsl -d $WSLDistribution"
Write-Info "2. Navigate to project: cd ~/$ProjectPath"
Write-Info "3. Start development: ./start-dev.sh"
Write-Info "4. Open browser to http://localhost:3000"

Write-Success "`n✅ AI Course Planner Suite is ready for development!"

# Create a Windows batch file for easy access
$batchContent = @"
@echo off
echo Starting AI Course Planner Suite...
echo Opening WSL terminal in project directory...
wsl -d $WSLDistribution -- bash -c "cd ~/$ProjectPath && bash"
"@

$batchContent | Out-File -FilePath ".\Start-AI-Course-Planners.bat" -Encoding ASCII
Write-Info "`n📄 Created Start-AI-Course-Planners.bat for easy access"

Write-Success "Deployment script completed successfully! 🎉"
