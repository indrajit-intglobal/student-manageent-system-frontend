import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Award, BookOpen, Target, Download, Eye } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

const courses = [
  {
    id: 1,
    name: 'Advanced Mathematics',
    code: 'MATH301',
    instructor: 'Dr. Sarah Smith',
    credits: 4,
    currentGrade: 'A-',
    percentage: 87.5,
    gpa: 3.7,
    assignments: [
      { name: 'Homework 1', type: 'homework', points: 50, earned: 47, weight: 10 },
      { name: 'Homework 2', type: 'homework', points: 50, earned: 45, weight: 10 },
      { name: 'Quiz 1', type: 'quiz', points: 25, earned: 23, weight: 5 },
      { name: 'Quiz 2', type: 'quiz', points: 25, earned: 22, weight: 5 },
      { name: 'Midterm Exam', type: 'exam', points: 200, earned: 175, weight: 30 },
      { name: 'Project', type: 'project', points: 100, earned: 88, weight: 20 },
      { name: 'Final Exam', type: 'exam', points: 200, earned: null, weight: 20 }
    ]
  },
  {
    id: 2,
    name: 'Physics I',
    code: 'PHYS101',
    instructor: 'Prof. Michael Johnson',
    credits: 4,
    currentGrade: 'B+',
    percentage: 83.2,
    gpa: 3.3,
    assignments: [
      { name: 'Lab Report 1', type: 'lab', points: 75, earned: 68, weight: 15 },
      { name: 'Lab Report 2', type: 'lab', points: 75, earned: 70, weight: 15 },
      { name: 'Homework 1', type: 'homework', points: 50, earned: 42, weight: 10 },
      { name: 'Homework 2', type: 'homework', points: 50, earned: 45, weight: 10 },
      { name: 'Midterm Exam', type: 'exam', points: 150, earned: 125, weight: 25 },
      { name: 'Final Exam', type: 'exam', points: 150, earned: null, weight: 25 }
    ]
  },
  {
    id: 3,
    name: 'Chemistry',
    code: 'CHEM201',
    instructor: 'Dr. Emily Davis',
    credits: 3,
    currentGrade: 'A',
    percentage: 92.1,
    gpa: 4.0,
    assignments: [
      { name: 'Quiz 1', type: 'quiz', points: 30, earned: 28, weight: 10 },
      { name: 'Quiz 2', type: 'quiz', points: 30, earned: 29, weight: 10 },
      { name: 'Lab Practical', type: 'lab', points: 100, earned: 95, weight: 20 },
      { name: 'Midterm Exam', type: 'exam', points: 150, earned: 140, weight: 30 },
      { name: 'Research Paper', type: 'project', points: 100, earned: 90, weight: 15 },
      { name: 'Final Exam', type: 'exam', points: 150, earned: null, weight: 15 }
    ]
  },
  {
    id: 4,
    name: 'Biology',
    code: 'BIOL101',
    instructor: 'Dr. Robert Wilson',
    credits: 3,
    currentGrade: 'B',
    percentage: 79.8,
    gpa: 3.0,
    assignments: [
      { name: 'Lab Report 1', type: 'lab', points: 60, earned: 52, weight: 15 },
      { name: 'Lab Report 2', type: 'lab', points: 60, earned: 48, weight: 15 },
      { name: 'Quiz 1', type: 'quiz', points: 40, earned: 32, weight: 10 },
      { name: 'Quiz 2', type: 'quiz', points: 40, earned: 35, weight: 10 },
      { name: 'Midterm Exam', type: 'exam', points: 120, earned: 95, weight: 25 },
      { name: 'Final Project', type: 'project', points: 80, earned: null, weight: 25 }
    ]
  }
]

const gradeHistory = [
  { month: 'Sep', math: 85, physics: 78, chemistry: 88, biology: 75, gpa: 3.2 },
  { month: 'Oct', math: 87, physics: 82, chemistry: 90, biology: 78, gpa: 3.4 },
  { month: 'Nov', math: 89, physics: 85, chemistry: 92, biology: 80, gpa: 3.6 },
  { month: 'Dec', math: 87.5, physics: 83.2, chemistry: 92.1, biology: 79.8, gpa: 3.5 }
]

const gradeDistribution = [
  { grade: 'A', count: 1, color: '#22c55e' },
  { grade: 'A-', count: 1, color: '#16a34a' },
  { grade: 'B+', count: 1, color: '#eab308' },
  { grade: 'B', count: 1, color: '#f59e0b' }
]

export default function StudentGrades() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0])

  const overallGPA = courses.reduce((sum, course) => sum + course.gpa * course.credits, 0) / 
                    courses.reduce((sum, course) => sum + course.credits, 0)
  
  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0)
  const completedAssignments = courses.reduce((sum, course) => 
    sum + course.assignments.filter(a => a.earned !== null).length, 0)
  const totalAssignments = courses.reduce((sum, course) => sum + course.assignments.length, 0)

  const getGradeColor = (grade) => {
    if (grade.startsWith('A')) return 'text-green-600'
    if (grade.startsWith('B')) return 'text-blue-600'
    if (grade.startsWith('C')) return 'text-yellow-600'
    if (grade.startsWith('D')) return 'text-orange-600'
    return 'text-red-600'
  }

  const getAssignmentTypeColor = (type) => {
    switch (type) {
      case 'homework': return 'bg-blue-100 text-blue-800'
      case 'quiz': return 'bg-yellow-100 text-yellow-800'
      case 'exam': return 'bg-red-100 text-red-800'
      case 'lab': return 'bg-purple-100 text-purple-800'
      case 'project': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const calculateProjectedGrade = (course) => {
    const completedWeight = course.assignments
      .filter(a => a.earned !== null)
      .reduce((sum, a) => sum + a.weight, 0)
    
    const earnedPoints = course.assignments
      .filter(a => a.earned !== null)
      .reduce((sum, a) => sum + (a.earned / a.points) * a.weight, 0)
    
    const remainingWeight = 100 - completedWeight
    
    // Assume average performance for remaining assignments
    const projectedPoints = earnedPoints + (remainingWeight * (earnedPoints / completedWeight))
    
    return Math.round(projectedPoints * 10) / 10
  }

  const getRadarData = () => [
    { subject: 'Mathematics', score: courses[0].percentage, fullMark: 100 },
    { subject: 'Physics', score: courses[1].percentage, fullMark: 100 },
    { subject: 'Chemistry', score: courses[2].percentage, fullMark: 100 },
    { subject: 'Biology', score: courses[3].percentage, fullMark: 100 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Grades</h1>
          <p className="text-muted-foreground">Track your academic performance and progress</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center space-x-1">
            <Award className="w-4 h-4" />
            <span>{overallGPA.toFixed(2)} GPA</span>
          </Badge>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Transcript
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Overall GPA</p>
                  <p className="text-2xl font-bold">{overallGPA.toFixed(2)}</p>
                </div>
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                <span className="text-sm text-green-600">+0.2 from last semester</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Credit Hours</p>
                  <p className="text-2xl font-bold">{totalCredits}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-2">This semester</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Assignments</p>
                  <p className="text-2xl font-bold">{completedAssignments}/{totalAssignments}</p>
                </div>
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {Math.round((completedAssignments / totalAssignments) * 100)}% completed
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Grade</p>
                  <p className="text-2xl font-bold">
                    {Math.round(courses.reduce((sum, c) => sum + c.percentage, 0) / courses.length)}%
                  </p>
                </div>
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                  <span className="text-orange-600 dark:text-orange-400 text-lg">📊</span>
                </div>
              </div>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                <span className="text-sm text-green-600">+3.2% this month</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grade Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Grade Trends</CardTitle>
              <CardDescription>Your performance over the semester</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={gradeHistory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="gpa" stroke="#8884d8" name="GPA" yAxisId="right" />
                  <Line type="monotone" dataKey="math" stroke="#82ca9d" name="Mathematics" />
                  <Line type="monotone" dataKey="physics" stroke="#ffc658" name="Physics" />
                  <Line type="monotone" dataKey="chemistry" stroke="#ff7300" name="Chemistry" />
                  <Line type="monotone" dataKey="biology" stroke="#8dd1e1" name="Biology" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Performance Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Performance Overview</CardTitle>
              <CardDescription>Current performance across all courses</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={getRadarData()}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                  <Radar
                    name="Performance"
                    dataKey="score"
                    stroke="#8884d8"
                    fill="#8884d8"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Course Grades */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Course Grades</CardTitle>
            <CardDescription>Detailed breakdown of your performance in each course</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                {courses.map(course => (
                  <TabsTrigger key={course.id} value={course.code}>
                    {course.code}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {courses.map((course, index) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h4 className="font-semibold">{course.name}</h4>
                              <p className="text-sm text-muted-foreground">{course.code} • {course.credits} credits</p>
                            </div>
                            <Badge className={`${getGradeColor(course.currentGrade)} bg-transparent border`}>
                              {course.currentGrade}
                            </Badge>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Current Grade</span>
                              <span className="font-medium">{course.percentage}%</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full transition-all duration-300" 
                                style={{ width: `${course.percentage}%` }}
                              />
                            </div>
                            <div className="flex justify-between text-xs text-muted-foreground">
                              <span>GPA: {course.gpa}</span>
                              <span>Projected: {calculateProjectedGrade(course)}%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              {courses.map(course => (
                <TabsContent key={course.id} value={course.code} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <Card>
                        <CardHeader>
                          <CardTitle>{course.name} - Assignment Breakdown</CardTitle>
                          <CardDescription>Detailed view of all assignments and grades</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {course.assignments.map((assignment, index) => (
                              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <Badge className={getAssignmentTypeColor(assignment.type)}>
                                    {assignment.type}
                                  </Badge>
                                  <div>
                                    <h5 className="font-medium">{assignment.name}</h5>
                                    <p className="text-sm text-muted-foreground">
                                      Weight: {assignment.weight}%
                                    </p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  {assignment.earned !== null ? (
                                    <>
                                      <p className="font-medium">
                                        {assignment.earned}/{assignment.points}
                                      </p>
                                      <p className="text-sm text-muted-foreground">
                                        {Math.round((assignment.earned / assignment.points) * 100)}%
                                      </p>
                                    </>
                                  ) : (
                                    <p className="text-sm text-muted-foreground">Pending</p>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Course Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="text-center">
                            <div className={`text-3xl font-bold ${getGradeColor(course.currentGrade)}`}>
                              {course.currentGrade}
                            </div>
                            <div className="text-lg text-muted-foreground">
                              {course.percentage}%
                            </div>
                          </div>
                          
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Instructor:</span>
                              <span className="font-medium">{course.instructor}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Credits:</span>
                              <span className="font-medium">{course.credits}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">GPA Points:</span>
                              <span className="font-medium">{course.gpa}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Completed:</span>
                              <span className="font-medium">
                                {course.assignments.filter(a => a.earned !== null).length}/
                                {course.assignments.length}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Grade Distribution</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ResponsiveContainer width="100%" height={200}>
                            <BarChart data={course.assignments.filter(a => a.earned !== null).map(a => ({
                              name: a.name.split(' ').slice(-1)[0],
                              percentage: Math.round((a.earned / a.points) * 100)
                            }))}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="name" />
                              <YAxis />
                              <Tooltip />
                              <Bar dataKey="percentage" fill="#8884d8" />
                            </BarChart>
                          </ResponsiveContainer>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

