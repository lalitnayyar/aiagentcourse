import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Calendar, Clock, Trophy, Target, BookOpen, CheckCircle, Circle, Play, Award, 
  TrendingUp, Zap, Brain, Code, Users, Workflow, Rocket, Star, GitBranch,
  Database, Bot, Network, Settings, ChevronRight, ArrowLeft
} from 'lucide-react'
import courseData from '../assets/course_content.json'

function ProductionCoursePlanner({ onBack }) {
  const [completedLessons, setCompletedLessons] = useState(new Set())
  const [selectedSchedule, setSelectedSchedule] = useState('balanced')
  const [startDate, setStartDate] = useState(new Date())
  const [achievements, setAchievements] = useState(new Set())

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('productionProgress')
    if (savedProgress) {
      setCompletedLessons(new Set(JSON.parse(savedProgress)))
    }
    
    const savedAchievements = localStorage.getItem('productionAchievements')
    if (savedAchievements) {
      setAchievements(new Set(JSON.parse(savedAchievements)))
    }
  }, [])

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('productionProgress', JSON.stringify([...completedLessons]))
  }, [completedLessons])

  useEffect(() => {
    localStorage.setItem('productionAchievements', JSON.stringify([...achievements]))
  }, [achievements])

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
    
    if (completed.size === 1 && !achievements.has('first-lesson')) {
      newAchievements.add('first-lesson')
    }
    
    // Week completion achievements
    courseData.forEach((week, index) => {
      const weekLessons = week.lessons.map(l => `week-${index + 1}-lesson-${l.number}`)
      const weekCompleted = weekLessons.every(id => completed.has(id))
      const achievementId = `week-${index + 1}-complete`
      
      if (weekCompleted && !achievements.has(achievementId)) {
        newAchievements.add(achievementId)
      }
    })
    
    // Milestone achievements
    const milestones = [10, 25, 50, 75, 100]
    milestones.forEach(milestone => {
      const achievementId = `milestone-${milestone}`
      if (completed.size >= milestone && !achievements.has(achievementId)) {
        newAchievements.add(achievementId)
      }
    })
    
    setAchievements(newAchievements)
  }

  const totalLessons = courseData.reduce((sum, week) => sum + week.lessons.length, 0)
  const completionPercentage = Math.round((completedLessons.size / totalLessons) * 100)

  const scheduleOptions = {
    intensive: { name: 'Intensive (4 weeks)', duration: 28, hoursPerDay: 4.5, description: 'Full-time commitment' },
    balanced: { name: 'Balanced (8 weeks)', duration: 56, hoursPerDay: 2.3, description: 'Work-life balance' },
    extended: { name: 'Extended (12 weeks)', duration: 84, hoursPerDay: 1.5, description: 'Part-time learning' }
  }

  const getScheduleEndDate = () => {
    const endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + scheduleOptions[selectedSchedule].duration)
    return endDate.toLocaleDateString()
  }

  const achievementsList = [
    { id: 'first-lesson', name: 'Getting Started', description: 'Complete your first lesson', icon: Play, color: 'text-blue-600' },
    { id: 'week-1-complete', name: 'SaaS Developer', description: 'Complete Week 1', icon: Rocket, color: 'text-green-600' },
    { id: 'week-2-complete', name: 'Platform Engineer', description: 'Complete Week 2', icon: Settings, color: 'text-orange-600' },
    { id: 'week-3-complete', name: 'Cloud Architect', description: 'Complete Week 3', icon: Network, color: 'text-purple-600' },
    { id: 'week-4-complete', name: 'Enterprise AI Master', description: 'Complete Week 4', icon: Award, color: 'text-red-600' },
    { id: 'milestone-25', name: 'Quarter Century', description: 'Complete 25 lessons', icon: Target, color: 'text-yellow-600' },
    { id: 'milestone-50', name: 'Half Century', description: 'Complete 50 lessons', icon: Trophy, color: 'text-gold-600' },
    { id: 'milestone-100', name: 'AI Production Master', description: 'Complete 100 lessons', icon: Award, color: 'text-rainbow' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900">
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
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full">
                <Rocket className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                AI Production Course Planner
              </h1>
            </div>
            <p className="text-lg text-gray-300">
              Master Generative and Agentic AI in Production
            </p>
          </div>
        </div>

        {/* Progress Overview */}
        <Card className="mb-8 bg-gray-800/50 backdrop-blur-sm border-gray-700 shadow-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <TrendingUp className="h-5 w-5 text-green-400" />
              Course Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">{completionPercentage}%</div>
                <div className="text-sm text-gray-400">Complete</div>
                <Progress value={completionPercentage} className="mt-2" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">{completedLessons.size}</div>
                <div className="text-sm text-gray-400">Lessons Done</div>
                <div className="text-xs text-gray-500 mt-1">of {totalLessons} total</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">{achievements.size}</div>
                <div className="text-sm text-gray-400">Achievements</div>
                <div className="text-xs text-gray-500 mt-1">unlocked</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400 mb-1">4</div>
                <div className="text-sm text-gray-400">Weeks</div>
                <div className="text-xs text-gray-500 mt-1">total duration</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="weeks" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800/50 backdrop-blur-sm border-gray-700">
            <TabsTrigger value="weeks" className="text-white">Weekly Progress</TabsTrigger>
            <TabsTrigger value="schedule" className="text-white">Schedule</TabsTrigger>
            <TabsTrigger value="achievements" className="text-white">Achievements</TabsTrigger>
            <TabsTrigger value="analytics" className="text-white">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="weeks" className="space-y-6">
            {courseData.map((week, weekIndex) => {
              const weekLessons = week.lessons.map(l => `week-${weekIndex + 1}-lesson-${l.number}`)
              const weekCompleted = weekLessons.filter(id => completedLessons.has(id)).length
              const weekProgress = Math.round((weekCompleted / week.lessons.length) * 100)

              return (
                <Card 
                  key={weekIndex} 
                  className="bg-gray-800/50 backdrop-blur-sm border-gray-700 shadow-xl transition-all duration-300 hover:shadow-2xl"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-green-500/20 rounded-full border border-green-500/30">
                          <Rocket className="h-6 w-6 text-green-400" />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-white">
                            Week {weekIndex + 1}: {week.project}
                          </CardTitle>
                          <CardDescription className="text-gray-300 mt-1 max-w-2xl">
                            {week.description}
                          </CardDescription>
                          <div className="flex items-center gap-4 mt-3">
                            <Badge variant="outline" className="text-gray-300 border-gray-600">
                              {week.lessons.length} lessons
                            </Badge>
                            <Badge variant="outline" className="text-gray-300 border-gray-600">
                              {week.totalHours} hours
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-400">{weekProgress}%</div>
                        <div className="text-sm text-gray-400">{weekCompleted}/{week.lessons.length}</div>
                        <Progress value={weekProgress} className="w-24 mt-2" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-2 max-h-96 overflow-y-auto">
                      {week.lessons.map((lesson, lessonIndex) => {
                        const lessonId = `week-${weekIndex + 1}-lesson-${lesson.number}`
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
                                  <Clock className="h-3 w-3" />
                                  {lesson.duration}
                                </div>
                                <div className="text-xs text-gray-500">
                                  Lesson {lesson.number}
                                </div>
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
                  <Calendar className="h-5 w-5 text-green-400" />
                  Learning Schedule
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Choose your learning pace and set your start date
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.entries(scheduleOptions).map(([key, option]) => (
                    <Card
                      key={key}
                      className={`cursor-pointer transition-all ${
                        selectedSchedule === key
                          ? 'ring-2 ring-green-500 bg-green-900/20 border-green-500/50'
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
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <CardTitle className="text-white">Weekly Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courseData.map((week, index) => {
                      const weekLessons = week.lessons.map(l => `week-${index + 1}-lesson-${l.number}`)
                      const weekCompleted = weekLessons.filter(id => completedLessons.has(id)).length
                      const weekProgress = Math.round((weekCompleted / week.lessons.length) * 100)
                      
                      return (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-green-400">Week {index + 1}</span>
                            <span className="text-gray-300">{weekCompleted}/{week.lessons.length} ({weekProgress}%)</span>
                          </div>
                          <Progress value={weekProgress} />
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-white">Course Statistics</CardTitle>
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

export default ProductionCoursePlanner
