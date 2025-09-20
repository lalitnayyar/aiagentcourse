import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Calendar, Clock, Trophy, Target, BookOpen, CheckCircle, Circle, Play, Award, TrendingUp } from 'lucide-react'
import courseData from './assets/course_content.json'
import './App.css'

function App() {
  const [completedLessons, setCompletedLessons] = useState(new Set())
  const [selectedSchedule, setSelectedSchedule] = useState('balanced')
  const [startDate, setStartDate] = useState(new Date())
  const [achievements, setAchievements] = useState(new Set())

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('courseProgress')
    if (savedProgress) {
      setCompletedLessons(new Set(JSON.parse(savedProgress)))
    }
    
    const savedAchievements = localStorage.getItem('achievements')
    if (savedAchievements) {
      setAchievements(new Set(JSON.parse(savedAchievements)))
    }
  }, [])

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('courseProgress', JSON.stringify([...completedLessons]))
  }, [completedLessons])

  useEffect(() => {
    localStorage.setItem('achievements', JSON.stringify([...achievements]))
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
    
    // First lesson achievement
    if (completed.size === 1 && !achievements.has('first-lesson')) {
      newAchievements.add('first-lesson')
    }
    
    // Week completion achievements
    courseData.forEach((week, index) => {
      const weekLessons = week.lectures.map(l => `${week.section}-${l.number}`)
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

  const totalLessons = courseData.reduce((sum, week) => sum + week.totalLectures, 0)
  const completionPercentage = Math.round((completedLessons.size / totalLessons) * 100)

  const scheduleOptions = {
    intensive: { name: 'Intensive (4 weeks)', duration: 4, hoursPerDay: 4.5 },
    balanced: { name: 'Balanced (8 weeks)', duration: 8, hoursPerDay: 2.3 },
    extended: { name: 'Extended (12 weeks)', duration: 12, hoursPerDay: 1.5 }
  }

  const getScheduleEndDate = () => {
    const endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + (scheduleOptions[selectedSchedule].duration * 7))
    return endDate.toLocaleDateString()
  }

  const achievementsList = [
    { id: 'first-lesson', name: 'Getting Started', description: 'Complete your first lesson', icon: Play },
    { id: 'week-1-complete', name: 'Foundation Master', description: 'Complete Week 1', icon: Trophy },
    { id: 'week-2-complete', name: 'Platform Engineer', description: 'Complete Week 2', icon: Trophy },
    { id: 'week-3-complete', name: 'Multi-Cloud Expert', description: 'Complete Week 3', icon: Trophy },
    { id: 'week-4-complete', name: 'AI Production Master', description: 'Complete Week 4', icon: Trophy },
    { id: 'milestone-10', name: 'Momentum Builder', description: 'Complete 10 lessons', icon: Target },
    { id: 'milestone-25', name: 'Quarter Master', description: 'Complete 25 lessons', icon: Award },
    { id: 'milestone-50', name: 'Halfway Hero', description: 'Complete 50 lessons', icon: TrendingUp },
    { id: 'milestone-75', name: 'Almost There', description: 'Complete 75 lessons', icon: Target },
    { id: 'milestone-100', name: 'Century Club', description: 'Complete 100 lessons', icon: Trophy }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            AI Production Course Planner
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Track your journey through "AI in Production: Gen AI and Agentic AI at scale"
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="mb-8 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              Overall Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">{completionPercentage}%</div>
                <div className="text-sm text-gray-600">Complete</div>
                <Progress value={completionPercentage} className="mt-2" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">{completedLessons.size}</div>
                <div className="text-sm text-gray-600">Lessons Done</div>
                <div className="text-xs text-gray-500 mt-1">of {totalLessons} total</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">{achievements.size}</div>
                <div className="text-sm text-gray-600">Achievements</div>
                <div className="text-xs text-gray-500 mt-1">unlocked</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-1">18.5h</div>
                <div className="text-sm text-gray-600">Total Content</div>
                <div className="text-xs text-gray-500 mt-1">video duration</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {courseData.map((week, weekIndex) => {
              const weekLessons = week.lectures.map(l => `${week.section}-${l.number}`)
              const weekCompleted = weekLessons.filter(id => completedLessons.has(id)).length
              const weekProgress = Math.round((weekCompleted / week.totalLectures) * 100)

              return (
                <Card key={weekIndex} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl text-gray-900">{week.section}</CardTitle>
                        <CardDescription className="text-base mt-1">{week.description}</CardDescription>
                        <Badge variant="secondary" className="mt-2">
                          Project: {week.project}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">{weekProgress}%</div>
                        <div className="text-sm text-gray-600">{weekCompleted}/{week.totalLectures} lessons</div>
                        <Progress value={weekProgress} className="w-24 mt-2" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3">
                      {week.lectures.map((lesson, lessonIndex) => {
                        const lessonId = `${week.section}-${lesson.number}`
                        const isCompleted = completedLessons.has(lessonId)
                        
                        return (
                          <div
                            key={lessonIndex}
                            className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer hover:shadow-md ${
                              isCompleted 
                                ? 'bg-green-50 border-green-200 dark:bg-green-900/20' 
                                : 'bg-gray-50 border-gray-200 hover:bg-gray-100 dark:bg-gray-800/50'
                            }`}
                            onClick={() => toggleLessonCompletion(lessonId)}
                          >
                            <Button
                              variant="ghost"
                              size="sm"
                              className="p-0 h-auto"
                            >
                              {isCompleted ? (
                                <CheckCircle className="h-5 w-5 text-green-600" />
                              ) : (
                                <Circle className="h-5 w-5 text-gray-400" />
                              )}
                            </Button>
                            <div className="flex-1">
                              <div className={`font-medium ${isCompleted ? 'text-green-800 line-through' : 'text-gray-900'}`}>
                                {lesson.title}
                              </div>
                              <div className="flex items-center gap-4 mt-1">
                                <div className="flex items-center gap-1 text-sm text-gray-600">
                                  <Clock className="h-3 w-3" />
                                  {lesson.duration}
                                </div>
                                <Badge variant="outline" size="sm">
                                  Day {lesson.day}
                                </Badge>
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
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  Study Schedule
                </CardTitle>
                <CardDescription>
                  Choose your preferred learning pace and set your start date
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.entries(scheduleOptions).map(([key, option]) => (
                    <Card
                      key={key}
                      className={`cursor-pointer transition-all ${
                        selectedSchedule === key
                          ? 'ring-2 ring-blue-500 bg-blue-50'
                          : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedSchedule(key)}
                    >
                      <CardContent className="p-4 text-center">
                        <div className="font-semibold text-lg">{option.name}</div>
                        <div className="text-sm text-gray-600 mt-1">
                          {option.hoursPerDay} hours/day
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                          {option.duration} weeks total
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Start Date</label>
                    <input
                      type="date"
                      value={startDate.toISOString().split('T')[0]}
                      onChange={(e) => setStartDate(new Date(e.target.value))}
                      className="w-full p-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Estimated Completion</label>
                    <div className="p-2 bg-gray-100 rounded-lg font-medium">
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
                        ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200 shadow-lg'
                        : 'bg-gray-50 border-gray-200 opacity-60'
                    }`}
                  >
                    <CardContent className="p-4 text-center">
                      <div className={`inline-flex p-3 rounded-full mb-3 ${
                        isUnlocked ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-200 text-gray-400'
                      }`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div className="font-semibold text-lg">{achievement.name}</div>
                      <div className="text-sm text-gray-600 mt-1">{achievement.description}</div>
                      {isUnlocked && (
                        <Badge className="mt-2 bg-yellow-500 hover:bg-yellow-600">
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
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Weekly Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courseData.map((week, index) => {
                      const weekLessons = week.lectures.map(l => `${week.section}-${l.number}`)
                      const weekCompleted = weekLessons.filter(id => completedLessons.has(id)).length
                      const weekProgress = Math.round((weekCompleted / week.totalLectures) * 100)
                      
                      return (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Week {index + 1}</span>
                            <span>{weekCompleted}/{week.totalLectures} ({weekProgress}%)</span>
                          </div>
                          <Progress value={weekProgress} />
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Learning Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Completion Rate</span>
                      <span className="font-semibold">{completionPercentage}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Lessons Completed</span>
                      <span className="font-semibold">{completedLessons.size}/{totalLessons}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Achievements Earned</span>
                      <span className="font-semibold">{achievements.size}/{achievementsList.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Current Schedule</span>
                      <span className="font-semibold capitalize">{selectedSchedule}</span>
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

export default App
