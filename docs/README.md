# AI Course Planner Suite - Deployment Guide

## Overview

This repository contains two professional AI course planners with a unified main page for course selection:

1. **Generative and Agentic AI in Production Course Planner** - 4-week production-focused curriculum
2. **LLM Agentic AI Engineer Bootcamp Planner** - 14-day intensive hands-on bootcamp
3. **Unified Course Selection Interface** - Main landing page for choosing between courses

## System Requirements

### Prerequisites for WSL Linux

**Operating System:**
- Windows 10 version 2004 and higher (Build 19041 and higher) or Windows 11
- WSL 2 enabled with Ubuntu 20.04 or later

**Required Software:**
- Node.js 18.0 or higher
- npm 8.0 or higher (or pnpm/yarn)
- Git 2.25 or higher
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation Guide for WSL Linux

### Step 1: Enable WSL and Install Ubuntu

```bash
# Enable WSL (run in PowerShell as Administrator)
wsl --install

# Or if WSL is already enabled, install Ubuntu
wsl --install -d Ubuntu-22.04

# Update WSL to version 2
wsl --set-default-version 2
```

### Step 2: Setup Development Environment in WSL

```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Install essential build tools
sudo apt install -y curl wget git build-essential

# Install Node.js using NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installations
node --version  # Should be v20.x.x or higher
npm --version   # Should be 10.x.x or higher
git --version   # Should be 2.x.x or higher
```

### Step 3: Install Package Managers (Optional but Recommended)

```bash
# Install pnpm (faster package manager)
npm install -g pnpm

# Or install yarn
npm install -g yarn

# Verify installation
pnpm --version
```

## Project Setup and Deployment

### Method 1: Clone from Repository (If Available)

```bash
# Clone the repository
git clone <repository-url>
cd ai-course-planner-suite

# Install dependencies for all projects
./setup.sh
```

### Method 2: Manual Setup (Recreate Projects)

#### Step 1: Create Project Directory Structure

```bash
# Create main project directory
mkdir ~/ai-course-planner-suite
cd ~/ai-course-planner-suite

# Create subdirectories
mkdir production-course-planner
mkdir llm-bootcamp-planner
mkdir unified-course-hub
mkdir docs
mkdir assets
```

#### Step 2: Setup Production Course Planner

```bash
cd ~/ai-course-planner-suite/production-course-planner

# Create React app
npx create-react-app . --template typescript
# Or use the custom template if available
# npx create-react-app . --template @manus/react-template

# Install additional dependencies
npm install @radix-ui/react-tabs @radix-ui/react-progress @radix-ui/react-badge
npm install lucide-react recharts date-fns
npm install tailwindcss @tailwindcss/typography
npm install framer-motion

# Copy course content data
# (You'll need to extract this from the Udemy course or use provided JSON files)
mkdir src/data
# Copy course_content.json to src/data/
```

#### Step 3: Setup LLM Bootcamp Planner

```bash
cd ~/ai-course-planner-suite/llm-bootcamp-planner

# Create React app
npx create-react-app . --template typescript

# Install dependencies
npm install @radix-ui/react-tabs @radix-ui/react-progress @radix-ui/react-badge
npm install @radix-ui/react-card @radix-ui/react-button
npm install lucide-react recharts
npm install tailwindcss @tailwindcss/typography
npm install framer-motion

# Copy bootcamp content data
mkdir src/data
# Copy bootcamp_course_content.json to src/data/
```

#### Step 4: Setup Unified Course Hub

```bash
cd ~/ai-course-planner-suite/unified-course-hub

# Create React app with routing
npx create-react-app . --template typescript
npm install react-router-dom
npm install @radix-ui/react-card @radix-ui/react-button
npm install lucide-react
npm install tailwindcss @tailwindcss/typography
npm install framer-motion
```

### Step 3: Configure Tailwind CSS (For Each Project)

```bash
# In each project directory, run:
npx tailwindcss init -p

# Update tailwind.config.js
cat > tailwind.config.js << 'EOF'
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
EOF

# Update src/index.css
cat > src/index.css << 'EOF'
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
EOF
```

## Development Workflow

### Running Development Servers

#### Option 1: Run Individual Projects

```bash
# Terminal 1: Production Course Planner
cd ~/ai-course-planner-suite/production-course-planner
npm start
# Runs on http://localhost:3000

# Terminal 2: LLM Bootcamp Planner
cd ~/ai-course-planner-suite/llm-bootcamp-planner
npm start
# Runs on http://localhost:3001

# Terminal 3: Unified Course Hub
cd ~/ai-course-planner-suite/unified-course-hub
npm start
# Runs on http://localhost:3002
```

#### Option 2: Use Concurrent Development (Recommended)

```bash
# Install concurrently globally
npm install -g concurrently

# Create package.json in root directory
cd ~/ai-course-planner-suite
cat > package.json << 'EOF'
{
  "name": "ai-course-planner-suite",
  "version": "1.0.0",
  "scripts": {
    "dev": "concurrently \"npm run dev:hub\" \"npm run dev:production\" \"npm run dev:bootcamp\"",
    "dev:hub": "cd unified-course-hub && npm start",
    "dev:production": "cd production-course-planner && npm start",
    "dev:bootcamp": "cd llm-bootcamp-planner && npm start",
    "build:all": "npm run build:hub && npm run build:production && npm run build:bootcamp",
    "build:hub": "cd unified-course-hub && npm run build",
    "build:production": "cd production-course-planner && npm run build",
    "build:bootcamp": "cd llm-bootcamp-planner && npm run build"
  }
}
EOF

# Install concurrently locally
npm install concurrently --save-dev

# Run all development servers
npm run dev
```

## Production Deployment

### Step 1: Build All Projects

```bash
cd ~/ai-course-planner-suite

# Build all projects
npm run build:all

# Or build individually
cd production-course-planner && npm run build
cd ../llm-bootcamp-planner && npm run build
cd ../unified-course-hub && npm run build
```

### Step 2: Local Production Testing

```bash
# Install serve globally
npm install -g serve

# Test each build
serve -s production-course-planner/build -p 5000
serve -s llm-bootcamp-planner/build -p 5001
serve -s unified-course-hub/build -p 5002
```

### Step 3: Deploy to Static Hosting

#### Option 1: Netlify Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy unified hub (main entry point)
cd unified-course-hub
netlify deploy --prod --dir=build

# Deploy other planners as separate sites or subdirectories
cd ../production-course-planner
netlify deploy --prod --dir=build

cd ../llm-bootcamp-planner
netlify deploy --prod --dir=build
```

#### Option 2: Vercel Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy each project
cd unified-course-hub
vercel --prod

cd ../production-course-planner
vercel --prod

cd ../llm-bootcamp-planner
vercel --prod
```

#### Option 3: GitHub Pages Deployment

```bash
# Install gh-pages
npm install -g gh-pages

# For each project, add to package.json:
"homepage": "https://yourusername.github.io/project-name",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}

# Deploy
npm run deploy
```

## File Structure

```
ai-course-planner-suite/
├── README.md
├── package.json
├── docs/
│   ├── course_analysis.md
│   ├── bootcamp_analysis.md
│   └── unified_planner_design.md
├── assets/
│   ├── course_content.json
│   ├── bootcamp_course_content.json
│   └── images/
├── unified-course-hub/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── data/
│   │   └── styles/
│   ├── package.json
│   └── build/
├── production-course-planner/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   └── styles/
│   ├── package.json
│   └── build/
└── llm-bootcamp-planner/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── data/
    │   └── styles/
    ├── package.json
    └── build/
```

## Environment Configuration

### Create Environment Files

```bash
# For each project, create .env file
cd production-course-planner
cat > .env << 'EOF'
REACT_APP_COURSE_NAME="Generative and Agentic AI in Production"
REACT_APP_COURSE_TYPE="production"
REACT_APP_API_BASE_URL="http://localhost:3000"
EOF

cd ../llm-bootcamp-planner
cat > .env << 'EOF'
REACT_APP_COURSE_NAME="LLM Agentic AI Engineer Bootcamp"
REACT_APP_COURSE_TYPE="bootcamp"
REACT_APP_API_BASE_URL="http://localhost:3001"
EOF

cd ../unified-course-hub
cat > .env << 'EOF'
REACT_APP_PRODUCTION_PLANNER_URL="http://localhost:3000"
REACT_APP_BOOTCAMP_PLANNER_URL="http://localhost:3001"
REACT_APP_MAIN_HUB_URL="http://localhost:3002"
EOF
```

## Troubleshooting

### Common WSL Issues

**Node.js Permission Issues:**
```bash
# Fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

**Port Already in Use:**
```bash
# Find and kill process using port
sudo lsof -ti:3000 | xargs kill -9
# Or use different ports
PORT=3001 npm start
```

**Memory Issues:**
```bash
# Increase Node.js memory limit
export NODE_OPTIONS="--max-old-space-size=4096"
```

### Build Issues

**Out of Memory During Build:**
```bash
# Increase memory for build
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

**Missing Dependencies:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

## Development Tips

### VS Code Setup for WSL

1. Install "Remote - WSL" extension
2. Open WSL terminal: `code .`
3. Install recommended extensions:
   - ES7+ React/Redux/React-Native snippets
   - Tailwind CSS IntelliSense
   - Auto Rename Tag
   - Bracket Pair Colorizer

### Git Configuration

```bash
# Configure Git in WSL
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --global init.defaultBranch main
```

### Performance Optimization

```bash
# Enable WSL2 memory optimization
echo '[wsl2]
memory=4GB
processors=4' >> /mnt/c/Users/$USER/.wslconfig

# Restart WSL
wsl --shutdown
```

## Maintenance and Updates

### Regular Updates

```bash
# Update all dependencies
cd ~/ai-course-planner-suite
npm update

# Update each project
cd production-course-planner && npm update
cd ../llm-bootcamp-planner && npm update
cd ../unified-course-hub && npm update
```

### Security Audits

```bash
# Run security audit
npm audit
npm audit fix

# For high-severity issues
npm audit fix --force
```

## Support and Documentation

### Additional Resources

- [React Documentation](https://reactjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [WSL Documentation](https://docs.microsoft.com/en-us/windows/wsl/)
- [Node.js Documentation](https://nodejs.org/en/docs/)

### Getting Help

1. Check the troubleshooting section above
2. Review error logs in browser console
3. Check WSL and Node.js versions
4. Verify all dependencies are installed correctly

This comprehensive guide should help you successfully deploy and run the AI Course Planner Suite on your WSL Linux system. Each step is designed to be clear and actionable, ensuring a smooth setup process.
