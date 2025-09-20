import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Calendar, Clock, Trophy, Target, BookOpen, CheckCircle, Circle, Play, Award, 
  TrendingUp, Zap, Brain, Code, Users, Workflow, Rocket, Star, GitBranch,
  Database, Bot, Network, Settings, ChevronRight, Timer, FlaskConical, ArrowLeft
} from 'lucide-react'
import bootcampData from '../assets/bootcamp/bootcamp_course_content.json'

function BootcampCoursePlanner({ onBack }) {
  const [completedLessons, setCompletedLessons] = useState(new Set())
  const [selectedSchedule, setSelectedSchedule] = useState('intensive')
  const [startDate, setStartDate] = useState(new Date())
  const [achievements, setAchievements] = useState(new Set())
  const [currentDay, setCurrentDay] = useState(1)

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('bootcampProgress')
    if (savedProgress) {
      setCompletedLessons(new Set(JSON.parse(savedProgress)))
    }
    
    const savedAchievements = localStorage.getItem('bootcampAchievements')
    if (savedAchievements) {
      setAchievements(new Set(JSON.parse(savedAchievements)))
    }

    const savedDay = localStorage.getItem('currentDay')
    if (savedDay) {
      setCurrentDay(parseInt(savedDay))
    }
  }, [])

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('bootcampProgress', JSON.stringify([...completedLessons]))
  }, [completedLessons])

  useEffect(() => {
    localStorage.setItem('bootcampAchievements', JSON.stringify([...achievements]))
  }, [achievements])

  useEffect(() => {
    localStorage.setItem('currentDay', currentDay.toString())
  }, [currentDay])

  const toggleLessonCompletion = (lessonId) => {
    const newCompleted = new Set(completedLessons)
    if (newCompleted.has(lessonId)) {
      newCompleted.delete(lessonId)
    } else {
      newCompleted.add(lessonId)
      checkAchievements(newCompleted)
    }
    setCompletedLessons(newCompleted)
  }

  const checkAchievements = (completed) => {
    const newAchievements = new Set(achievements)
    
    // First lesson achievement
    if (completed.size === 1 && !achievements.has('first-lesson')) {
      newAchievements.add('first-lesson')
    }
    
    // Day completion achievements
    bootcampData.forEach((section, index) => {
      if (section.day && section.day.startsWith('Day')) {
        const dayLessons = section.lectures.map(l => `${section.section}-${l.number}`)
        const dayCompleted = dayLessons.every(id => completed.has(id))
        const achievementId = `day-${section.day.split(' ')[1]}-complete`
        
        if (dayCompleted && !achievements.has(achievementId)) {
          newAchievements.add(achievementId)
        }
      }
    })
    
    // Milestone achievements
    const milestones = [25, 50, 100, 150, 200, 250]
    milestones.forEach(milestone => {
      const achievementId = `milestone-${milestone}`
      if (completed.size >= milestone && !achievements.has(achievementId)) {
        newAchievements.add(achievementId)
      }
    })
    
    setAchievements(newAchievements)
  }

  const totalLessons = bootcampData.reduce((sum, section) => sum + section.totalLectures, 0)
  const completionPercentage = Math.round((completedLessons.size / totalLessons) * 100)

  const scheduleOptions = {
    intensive: { name: 'Intensive (14 days)', duration: 14, hoursPerDay: 6, description: 'Full bootcamp experience' },
    balanced: { name: 'Balanced (4 weeks)', duration: 28, hoursPerDay: 3, description: 'Steady progress' },
    extended: { name: 'Extended (8 weeks)', duration: 56, hoursPerDay: 1.5, description: 'Part-time learning' }
  }

  const getScheduleEndDate = () => {
    const endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + scheduleOptions[selectedSchedule].duration)
    return endDate.toLocaleDateString()
  }

  const getPartIcon = (day) => {
    if (['Day 1', 'Day 2', 'Day 3', 'Day 4'].includes(day)) return <Zap className="h-4 w-4" />
    if (['Day 5', 'Day 6', 'Day 7', 'Day 8', 'Day 9'].includes(day)) return <Brain className="h-4 w-4" />
    if (['Day 10', 'Day 11', 'Day 12', 'Day 13', 'Day 14'].includes(day)) return <Network className="h-4 w-4" />
    return <BookOpen className="h-4 w-4" />
  }

  const getPartColor = (day) => {
    if (['Day 1', 'Day 2', 'Day 3', 'Day 4'].includes(day)) return 'bg-blue-500'
    if (['Day 5', 'Day 6', 'Day 7', 'Day 8', 'Day 9'].includes(day)) return 'bg-green-500'
    if (['Day 10', 'Day 11', 'Day 12', 'Day 13', 'Day 14'].includes(day)) return 'bg-purple-500'
    return 'bg-gray-500'
  }

  const achievementsList = [
    { id: 'first-lesson', name: 'Getting Started', description: 'Complete your first lesson', icon: Play, color: 'text-blue-600' },
    { id: 'day-1-complete', name: 'Character AI Master', description: 'Complete Day 1 Project', icon: Bot, color: 'text-green-600' },
    { id: 'day-2-complete', name: 'Vision AI Expert', description: 'Complete Day 2 Project', icon: FlaskConical, color: 'text-orange-600' },
    { id: 'day-3-complete', name: 'Adaptive Tutor Builder', description: 'Complete Day 3 Project', icon: Brain, color: 'text-purple-600' },
    { id: 'day-4-complete', name: 'Multi-LLM Architect', description: 'Complete Day 4 Project', icon: Code, color: 'text-red-600' },
    { id: 'day-10-complete', name: 'AutoGen Specialist', description: 'Complete Day 10 Project', icon: Users, color: 'text-purple-600' },
    { id: 'day-14-complete', name: 'MCP Agent Builder', description: 'Complete Day 14 Project', icon: Rocket, color: 'text-red-600' },
    { id: 'milestone-100', name: 'Century Club', description: 'Complete 100 lessons', icon: Trophy, color: 'text-gold-600' },
    { id: 'milestone-250', name: 'Bootcamp Graduate', description: 'Complete 250 lessons', icon: Award, color: 'text-rainbow' }
  ]

  const getDayProjects = () => {
    return bootcampData.filter(section => 
      section.day && section.day.startsWith('Day') && 
      !section.day.includes('Intro') && 
      !section.day.includes('Part')
    ).sort((a, b) => {
      const dayA = parseInt(a.day.split(' ')[1])
      const dayB = parseInt(b.day.split(' ')[1])
      return dayA - dayB
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="outline" 
            onClick={onBack}
            className="flex items-center gap-2 text-white border-gray-600 hover:bg-gray-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Course Selection
          </Button>
          <div className="flex-1 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full">
                <Rocket className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                LLM Agentic AI Engineer Bootcamp
              </h1>
            </div>
            <p className="text-lg text-gray-300">
              Master LLM Engineering & AI Agents: Build 14 Projects in 14 Days
            </p>
          </div>
        </div>

        {/* Progress Overview */}
        <Card className="mb-8 bg-gray-800/50 backdrop-blur-sm border-gray-700 shadow-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <TrendingUp className="h-5 w-5 text-blue-400" />
              Bootcamp Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">{completionPercentage}%</div>
                <div className="text-sm text-gray-400">Complete</div>
                <Progress value={completionPercentage} className="mt-2" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">{completedLessons.size}</div>
                <div className="text-sm text-gray-400">Lessons Done</div>
                <div className="text-xs text-gray-500 mt-1">of {totalLessons} total</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">{achievements.size}</div>
                <div className="text-sm text-gray-400">Achievements</div>
                <div className="text-xs text-gray-500 mt-1">unlocked</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400 mb-1">Day {currentDay}</div>
                <div className="text-sm text-gray-400">Current Day</div>
                <div className="text-xs text-gray-500 mt-1">of 14 days</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800/50 backdrop-blur-sm border-gray-700">
            <TabsTrigger value="projects" className="text-white">Daily Projects</TabsTrigger>
            <TabsTrigger value="schedule" className="text-white">Schedule</TabsTrigger>
            <TabsTrigger value="achievements" className="text-white">Achievements</TabsTrigger>
            <TabsTrigger value="analytics" className="text-white">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-6">
            {/* Part Headers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card className="bg-gradient-to-r from-blue-600/20 to-blue-800/20 border-blue-500/30">
                <CardContent className="p-4 text-center">
                  <Zap className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                  <h3 className="font-semibold text-blue-300">Part A: Closed-Source LLMs</h3>
                  <p className="text-sm text-blue-200">Days 1-4: API Integration & Gradio</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-green-600/20 to-green-800/20 border-green-500/30">
                <CardContent className="p-4 text-center">
                  <Brain className="h-8 w-8 text-green-400 mx-auto mb-2" />
                  <h3 className="font-semibold text-green-300">Part B: Open-Source & RAG</h3>
                  <p className="text-sm text-green-200">Days 5-9: Hugging Face & Fine-tuning</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-purple-600/20 to-purple-800/20 border-purple-500/30">
                <CardContent className="p-4 text-center">
                  <Network className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                  <h3 className="font-semibold text-purple-300">Part C: Multi-Agent Systems</h3>
                  <p className="text-sm text-purple-200">Days 10-14: AutoGen, LangGraph, CrewAI</p>
                </CardContent>
              </Card>
            </div>

            {/* Daily Projects */}
            {getDayProjects().map((section, sectionIndex) => {
              const dayNumber = parseInt(section.day.split(' ')[1])
              const sectionLessons = section.lectures.map(l => `${section.section}-${l.number}`)
              const sectionCompleted = sectionLessons.filter(id => completedLessons.has(id)).length
              const sectionProgress = Math.round((sectionCompleted / section.totalLectures) * 100)
              const isCurrentDay = dayNumber === currentDay

              return (
                <Card 
                  key={sectionIndex} 
                  className={`bg-gray-800/50 backdrop-blur-sm border-gray-700 shadow-xl transition-all duration-300 hover:shadow-2xl ${
                    isCurrentDay ? 'ring-2 ring-blue-500 bg-blue-900/20' : ''
                  }`}
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-full ${getPartColor(section.day)} bg-opacity-20 border border-current`}>
                          {getPartIcon(section.day)}
                        </div>
                        <div>
                          <CardTitle className="text-xl text-white flex items-center gap-2">
                            {section.day}: {section.project}
                            {isCurrentDay && <Badge className="bg-blue-500 text-white">Current</Badge>}
                          </CardTitle>
                          <CardDescription className="text-gray-300 mt-1 max-w-2xl">
                            {section.description}
                          </CardDescription>
                          <div className="flex items-center gap-4 mt-3">
                            <Badge variant="outline" className="text-gray-300 border-gray-600">
                              {section.totalLectures} lessons
                            </Badge>
                            <Badge variant="outline" className="text-gray-300 border-gray-600">
                              ~{Math.round(section.totalLectures * 4.8)} minutes
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-400">{sectionProgress}%</div>
                        <div className="text-sm text-gray-400">{sectionCompleted}/{section.totalLectures}</div>
                        <Progress value={sectionProgress} className="w-24 mt-2" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-2 max-h-96 overflow-y-auto">
                      {section.lectures.map((lesson, lessonIndex) => {
                        const lessonId = `${section.section}-${lesson.number}`
                        const isCompleted = completedLessons.has(lessonId)
                        
                        return (
                          <div
                            key={lessonIndex}
                            className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer hover:shadow-md ${
                              isCompleted 
                                ? 'bg-green-900/20 border-green-500/30 hover:bg-green-900/30' 
                                : 'bg-gray-700/30 border-gray-600/50 hover:bg-gray-700/50'
                            }`}
                            onClick={() => toggleLessonCompletion(lessonId)}
                          >
                            <Button
                              variant="ghost"
                              size="sm"
                              className="p-0 h-auto hover:bg-transparent"
                            >
                              {isCompleted ? (
                                <CheckCircle className="h-5 w-5 text-green-400" />
                              ) : (
                                <Circle className="h-5 w-5 text-gray-500" />
                              )}
                            </Button>
                            <div className="flex-1">
                              <div className={`font-medium text-sm ${
                                isCompleted ? 'text-green-300 line-through' : 'text-gray-200'
                              }`}>
                                {lesson.title}
                              </div>
                              <div className="flex items-center gap-4 mt-1">
                                <div className="flex items-center gap-1 text-xs text-gray-400">
                                  <Timer className="h-3 w-3" />
                                  {lesson.duration || '~5min'}
                                </div>
                                {lesson.title.includes('Practice Opportunity') && (
                                  <Badge variant="outline" size="sm" className="text-xs text-orange-300 border-orange-500/30">
                                    Practice
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </TabsContent>

          <TabsContent value="schedule" className="space-y-6">
            <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Calendar className="h-5 w-5 text-blue-400" />
                  Bootcamp Schedule
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Choose your learning intensity and set your start date
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.entries(scheduleOptions).map(([key, option]) => (
                    <Card
                      key={key}
                      className={`cursor-pointer transition-all ${
                        selectedSchedule === key
                          ? 'ring-2 ring-blue-500 bg-blue-900/20 border-blue-500/50'
                          : 'bg-gray-700/30 border-gray-600/50 hover:bg-gray-700/50'
                      }`}
                      onClick={() => setSelectedSchedule(key)}
                    >
                      <CardContent className="p-4 text-center">
                        <div className="font-semibold text-lg text-white">{option.name}</div>
                        <div className="text-sm text-gray-300 mt-1">
                          {option.hoursPerDay} hours/day
                        </div>
                        <div className="text-xs text-gray-400 mt-2">
                          {option.description}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white">Start Date</label>
                    <input
                      type="date"
                      value={startDate.toISOString().split('T')[0]}
                      onChange={(e) => setStartDate(new Date(e.target.value))}
                      className="w-full p-2 border border-gray-600 rounded-lg bg-gray-700 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white">Estimated Completion</label>
                    <div className="p-2 bg-gray-700 rounded-lg font-medium text-white">
                      {getScheduleEndDate()}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white">Current Day</label>
                    <select
                      value={currentDay}
                      onChange={(e) => setCurrentDay(parseInt(e.target.value))}
                      className="w-full p-2 border border-gray-600 rounded-lg bg-gray-700 text-white"
                    >
                      {Array.from({length: 14}, (_, i) => i + 1).map(day => (
                        <option key={day} value={day}>Day {day}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievementsList.map((achievement) => {
                const isUnlocked = achievements.has(achievement.id)
                const IconComponent = achievement.icon
                
                return (
                  <Card
                    key={achievement.id}
                    className={`transition-all ${
                      isUnlocked
                        ? 'bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-yellow-500/50 shadow-lg'
                        : 'bg-gray-800/30 border-gray-600/50 opacity-60'
                    }`}
                  >
                    <CardContent className="p-4 text-center">
                      <div className={`inline-flex p-3 rounded-full mb-3 ${
                        isUnlocked ? 'bg-yellow-500/20 text-yellow-400' : 'bg-gray-700/50 text-gray-500'
                      }`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div className="font-semibold text-lg text-white">{achievement.name}</div>
                      <div className="text-sm text-gray-300 mt-1">{achievement.description}</div>
                      {isUnlocked && (
                        <Badge className="mt-2 bg-yellow-500 hover:bg-yellow-600 text-black">
                          Unlocked!
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-white">Part Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: 'Part A: Closed-Source', days: ['Day 1', 'Day 2', 'Day 3', 'Day 4'], color: 'text-blue-400' },
                      { name: 'Part B: Open-Source', days: ['Day 5', 'Day 6', 'Day 7', 'Day 8', 'Day 9'], color: 'text-green-400' },
                      { name: 'Part C: Multi-Agent', days: ['Day 10', 'Day 11', 'Day 12', 'Day 13', 'Day 14'], color: 'text-purple-400' }
                    ].map((part, index) => {
                      const partSections = bootcampData.filter(s => part.days.includes(s.day))
                      const partLessons = partSections.flatMap(s => s.lectures.map(l => `${s.section}-${l.number}`))
                      const partCompleted = partLessons.filter(id => completedLessons.has(id)).length
                      const partProgress = partLessons.length > 0 ? Math.round((partCompleted / partLessons.length) * 100) : 0
                      
                      return (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className={part.color}>{part.name}</span>
                            <span className="text-gray-300">{partCompleted}/{partLessons.length} ({partProgress}%)</span>
                          </div>
                          <Progress value={partProgress} />
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-white">Bootcamp Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Completion Rate</span>
                      <span className="font-semibold text-white">{completionPercentage}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Lessons Completed</span>
                      <span className="font-semibold text-white">{completedLessons.size}/{totalLessons}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Achievements Earned</span>
                      <span className="font-semibold text-white">{achievements.size}/{achievementsList.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Current Schedule</span>
                      <span className="font-semibold text-white capitalize">{selectedSchedule}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Current Day</span>
                      <span className="font-semibold text-white">Day {currentDay}/14</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default BootcampCoursePlanner
