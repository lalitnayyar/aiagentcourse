# AI Agent Course Planner Suite

A comprehensive, professional course planning system for AI education with interactive dashboards, progress tracking, and achievement systems.

![AI Course Planner](assets/pasted_file_hm6dE3_image.png)

## 🎯 Overview

This repository contains a complete suite of AI course planners designed to provide an engaging, professional learning experience for two major AI courses:

1. **Generative and Agentic AI in Production** - 4-week production-focused curriculum (122 lessons)
2. **LLM Agentic AI Engineer Bootcamp** - 14-day intensive hands-on bootcamp (284 lessons)
3. **Unified Course Hub** - Main landing page for course selection and navigation

## ✨ Features

### 🎮 Interactive Learning Experience
- **Progress Tracking**: Real-time completion percentages and lesson counters
- **Achievement System**: Unlock badges and milestones as you progress
- **Visual Feedback**: Color-coded progress bars and completion indicators
- **Data Persistence**: All progress automatically saved to browser storage

### 📊 Professional Dashboards
- **Course Overview**: Comprehensive stats and progress visualization
- **Weekly/Daily Structure**: Organized learning paths with clear objectives
- **Flexible Scheduling**: Multiple intensity options (Intensive, Balanced, Extended)
- **Analytics Dashboard**: Detailed progress analytics and learning statistics

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Glass-morphism Effects**: Modern, professional visual design
- **Interactive Animations**: Smooth hover effects and transitions
- **Accessibility**: Proper contrast ratios and keyboard navigation

### 🚀 Easy Deployment
- **One-Click Setup**: Automated deployment scripts for Windows/WSL
- **Multiple Options**: PowerShell scripts and batch files for different needs
- **Production Ready**: Built-in production build and serving capabilities

## 📁 Repository Structure

```
aiagentcourse/
├── README.md                    # This file
├── docs/                        # Documentation
│   ├── course_analysis.md       # Production course analysis
│   ├── bootcamp_analysis.md     # Bootcamp course analysis
│   ├── planner_design.md        # Design specifications
│   └── unified_planner_design.md
├── deployment-scripts/          # Automated deployment
│   ├── Deploy-AI-Course-Planners.ps1  # Full-featured deployment
│   ├── Quick-Deploy.ps1         # Simplified deployment
│   └── One-Click-Deploy.bat     # Windows batch deployment
├── react-components/            # React components
│   ├── App.jsx                  # Main unified hub component
│   ├── ProductionCoursePlanner.jsx
│   └── BootcampCoursePlanner.jsx
├── course-data/                 # Course content data
│   ├── course_content.json      # Production course data
│   └── bootcamp_course_content.json
├── assets/                      # Static assets
│   ├── index.html files         # HTML templates
│   └── pasted_file_hm6dE3_image.png
└── LICENSE                      # MIT License
```

## 🚀 Quick Start

### Option 1: One-Click Deployment (Easiest)
1. Download `deployment-scripts/One-Click-Deploy.bat`
2. Double-click to run
3. Wait for automatic setup
4. Use generated control files to start servers

### Option 2: PowerShell Deployment (Advanced)
```powershell
# Download and run the deployment script
.\deployment-scripts\Deploy-AI-Course-Planners.ps1 -StartServers

# Or for quick deployment
.\deployment-scripts\Quick-Deploy.ps1 -StartServers
```

### Option 3: Manual Setup
```bash
# Clone the repository
git clone https://github.com/lalitnayyar/aiagentcourse.git
cd aiagentcourse

# Follow the detailed setup instructions in docs/README.md
```

## 🌐 Live Applications

After deployment, access your course planners at:

**Development Mode:**
- **Main Hub**: http://localhost:3000
- **Production Planner**: http://localhost:3001
- **Bootcamp Planner**: http://localhost:3002

**Production Mode:**
- **Main Hub**: http://localhost:5000
- **Production Planner**: http://localhost:5001
- **Bootcamp Planner**: http://localhost:5002

## 📚 Course Content

### Generative and Agentic AI in Production
- **Duration**: 4 weeks
- **Lessons**: 122 total
- **Focus**: Enterprise-grade AI development
- **Technologies**: AWS, Vercel, Next.js, Terraform, Docker
- **Projects**: Healthcare App, Digital Twin, Cybersecurity Analyst, Financial Planner

### LLM Agentic AI Engineer Bootcamp
- **Duration**: 14 days
- **Lessons**: 284 total
- **Focus**: Complete LLM engineering spectrum
- **Technologies**: OpenAI API, Hugging Face, LangChain, AutoGen, CrewAI
- **Projects**: Character AI, Vision AI, Multi-Agent Teams, MCP Systems

## 🛠️ Technical Stack

- **Frontend**: React 18+ with TypeScript
- **Styling**: Tailwind CSS with custom components
- **Icons**: Lucide React
- **State Management**: React Hooks + localStorage
- **Build Tool**: Vite
- **Package Manager**: npm/pnpm
- **Deployment**: Static hosting compatible

## 📖 Documentation

Comprehensive documentation is available in the `docs/` directory:

- **[Course Analysis](docs/course_analysis.md)** - Detailed breakdown of course content
- **[Bootcamp Analysis](docs/bootcamp_analysis.md)** - Bootcamp structure and projects
- **[Design Specifications](docs/planner_design.md)** - UI/UX design details
- **[Deployment Guide](docs/README.md)** - Complete setup instructions

## 🎯 Key Features

### Progress Tracking
- ✅ Real-time completion percentages
- ✅ Lesson-by-lesson progress tracking
- ✅ Weekly/daily progress visualization
- ✅ Persistent data storage

### Achievement System
- 🏆 Milestone badges (10, 25, 50, 100+ lessons)
- 🏆 Week/day completion achievements
- 🏆 Special project completion rewards
- 🏆 Course mastery certificates

### Flexible Scheduling
- ⏰ Intensive mode (original timeline)
- ⏰ Balanced mode (extended timeline)
- ⏰ Custom scheduling options
- ⏰ Date-based planning

### Analytics Dashboard
- 📊 Progress visualization charts
- 📊 Learning velocity tracking
- 📊 Achievement progress
- 📊 Time-to-completion estimates

## 🔧 Development

### Prerequisites
- Node.js 18+ 
- npm or pnpm
- Git
- WSL2 (for Windows users)

### Local Development
```bash
# Install dependencies
npm install

# Start development servers
npm run dev

# Build for production
npm run build:all

# Serve production build
npm run serve:all
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines
1. Follow React best practices
2. Use TypeScript for type safety
3. Maintain responsive design
4. Test on multiple browsers
5. Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Course Content**: Based on Udemy courses by industry experts
- **UI Components**: Inspired by modern design systems
- **Icons**: Lucide React icon library
- **Styling**: Tailwind CSS framework

## 📞 Support

For questions, issues, or suggestions:

1. **GitHub Issues**: Open an issue in this repository
2. **Documentation**: Check the `docs/` directory
3. **Deployment Help**: Use the automated deployment scripts

## 🚀 Deployment Options

### For Beginners
- Use `One-Click-Deploy.bat` for automatic setup
- No technical knowledge required
- Includes control panel for easy management

### For Developers
- Use PowerShell scripts with custom parameters
- Full control over deployment process
- Advanced configuration options

### For Production
- Built-in production build process
- Static hosting compatible
- Optimized for performance

---

**Built with ❤️ for AI education and professional development**

Start your AI learning journey today with these professional, interactive course planners!
