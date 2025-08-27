import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, MessageSquare, TrendingUp, TrendingDown, Eye, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DataTable } from '@/components/DataTable'
import { mockStudents, getInitials } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

const courses = [
  { id: 1, name: 'Advanced Mathematics', code: 'MATH301' },
  { id: 2, name: 'Calculus I', code: 'MATH201' },
  { id: 3, name: 'Statistics', code: 'MATH250' }
]

// Generate enhanced student data with performance metrics
const generateStudentData = () => {
  return mockStudents.slice(0, 30).map(student => {
    const assignments = Array.from({ length: 6 }, (_, i) => ({
      name: `Assignment ${i + 1}`,
      score: Math.floor(Math.random() * 40) + 60, // 60-100
      maxScore: 100
    }))
    
    const avgScore = Math.round(assignments.reduce((sum, a) => sum + a.score, 0) / assignments.length)
    const trend = Math.random() > 0.5 ? 'up' : 'down'
    const trendValue = Math.floor(Math.random() * 10) + 1
    
    return {
      ...student,
      assignments,
      avgScore,
      trend,
      trendValue,
      lastActivity: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      participationScore: Math.floor(Math.random() * 30) + 70,
      homeworkCompletion: Math.floor(Math.random() * 20) + 80,
      status: avgScore >= 90 ? 'excellent' : avgScore >= 80 ? 'good' : avgScore >= 70 ? 'average' : 'needs-attention'
    }
  })
}

const performanceData = [
  { week: 'Week 1', average: 85, participation: 88, homework: 92 },
  { week: 'Week 2', average: 87, participation: 85, homework: 89 },
  { week: 'Week 3', average: 83, participation: 90, homework: 94 },
  { week: 'Week 4', average: 89, participation: 87, homework: 88 },
  { week: 'Week 5', average: 91, participation: 92, homework: 95 },
  { week: 'Week 6', average: 88, participation: 89, homework: 91 }
]

export default function TeacherStudents() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0])
  const [students, setStudents] = useState(generateStudentData())
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || student.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const columns = [
    {
      key: 'name',
      title: 'Student Name',
      type: 'avatar'
    },
    {
      key: 'avgScore',
      title: 'Average Score',
      render: (value) => `${value}%`
    },
    {
      key: 'attendance',
      title: 'Attendance',
      render: (value) => `${value}%`
    },
    {
      key: 'participationScore',
      title: 'Participation',
      render: (value) => `${value}%`
    },
    {
      key: 'homeworkCompletion',
      title: 'Homework',
      render: (value) => `${value}%`
    },
    {
      key: 'status',
      title: 'Status',
      type: 'badge',
      badgeVariant: (value) => {
        switch (value) {
          case 'excellent': return 'success'
          case 'good': return 'default'
          case 'average': return 'warning'
          case 'needs-attention': return 'destructive'
          default: return 'secondary'
        }
      }
    },
    {
      key: 'trend',
      title: 'Trend',
      render: (value, row) => (
        <div className={`flex items-center space-x-1 ${
          value === 'up' ? 'text-green-600' : 'text-red-600'
        }`}>
          {value === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span className="text-sm">{row.trendValue}%</span>
        </div>
      )
    }
  ]

  const handleView = (student) => {
    setSelectedStudent(student)
  }

  const handleMessage = (student) => {
    console.log('Message student:', student)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'text-green-600'
      case 'good': return 'text-blue-600'
      case 'average': return 'text-yellow-600'
      case 'needs-attention': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getRadarData = (student) => [
    { subject: 'Assignments', score: student.avgScore, fullMark: 100 },
    { subject: 'Attendance', score: student.attendance, fullMark: 100 },
    { subject: 'Participation', score: student.participationScore, fullMark: 100 },
    { subject: 'Homework', score: student.homeworkCompletion, fullMark: 100 },
    { subject: 'Engagement', score: Math.floor(Math.random() * 30) + 70, fullMark: 100 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Student Performance</h1>
          <p className="text-muted-foreground">Monitor and analyze individual student progress</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <MessageSquare className="w-4 h-4 mr-2" />
            Message All
          </Button>
          <Button variant="outline">
            <TrendingUp className="w-4 h-4 mr-2" />
            Performance Report
          </Button>
        </div>
      </div>

      {/* Course Selection */}
      <div className="flex space-x-4">
        {courses.map((course) => (
          <Button
            key={course.id}
            variant={selectedCourse.id === course.id ? 'default' : 'outline'}
            onClick={() => setSelectedCourse(course)}
          >
            {course.name}
          </Button>
        ))}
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
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Class Average</p>
                <p className="text-2xl font-bold">
                  {Math.round(students.reduce((sum, s) => sum + s.avgScore, 0) / students.length)}%
                </p>
                <div className="flex items-center justify-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+3.2%</span>
                </div>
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
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Top Performers</p>
                <p className="text-2xl font-bold">
                  {students.filter(s => s.status === 'excellent').length}
                </p>
                <p className="text-xs text-muted-foreground">≥90% average</p>
              </div>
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
              <div className="text-center">
                <p className="text-sm text-muted-foreground">At Risk</p>
                <p className="text-2xl font-bold">
                  {students.filter(s => s.status === 'needs-attention').length}
                </p>
                <p className="text-xs text-muted-foreground">&lt;70% average</p>
              </div>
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
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Avg Participation</p>
                <p className="text-2xl font-bold">
                  {Math.round(students.reduce((sum, s) => sum + s.participationScore, 0) / students.length)}%
                </p>
                <div className="flex items-center justify-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+1.8%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{selectedCourse.name} Students</CardTitle>
                  <CardDescription>Performance overview for all students</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search students..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-48"
                    />
                  </div>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="p-2 border border-input rounded-md bg-background text-sm"
                  >
                    <option value="all">All Students</option>
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="average">Average</option>
                    <option value="needs-attention">Needs Attention</option>
                  </select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <DataTable
                data={filteredStudents}
                columns={columns}
                onView={handleView}
                actions={true}
                customActions={(student) => (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleMessage(student)}
                  >
                    <MessageSquare className="w-4 h-4" />
                  </Button>
                )}
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Student Detail */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="h-full">
            {selectedStudent ? (
              <>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback>
                        {getInitials(selectedStudent.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{selectedStudent.name}</CardTitle>
                      <CardDescription>ID: {selectedStudent.id}</CardDescription>
                    </div>
                  </div>
                  <Badge className={`w-fit ${getStatusColor(selectedStudent.status)}`}>
                    {selectedStudent.status.replace('-', ' ')}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Performance Metrics */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Average Score:</span>
                        <span className="font-medium">{selectedStudent.avgScore}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Attendance:</span>
                        <span className="font-medium">{selectedStudent.attendance}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Participation:</span>
                        <span className="font-medium">{selectedStudent.participationScore}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Homework:</span>
                        <span className="font-medium">{selectedStudent.homeworkCompletion}%</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Trend:</span>
                        <div className={`flex items-center space-x-1 ${
                          selectedStudent.trend === 'up' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {selectedStudent.trend === 'up' ? 
                            <TrendingUp className="w-4 h-4" /> : 
                            <TrendingDown className="w-4 h-4" />
                          }
                          <span>{selectedStudent.trendValue}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Last Activity:</span>
                        <span className="font-medium">{selectedStudent.lastActivity}</span>
                      </div>
                    </div>
                  </div>

                  {/* Performance Radar */}
                  <div className="mt-6">
                    <h4 className="font-medium mb-2">Performance Overview</h4>
                    <ResponsiveContainer width="100%" height={200}>
                      <RadarChart data={getRadarData(selectedStudent)}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                        <Radar
                          name="Score"
                          dataKey="score"
                          stroke="#8884d8"
                          fill="#8884d8"
                          fillOpacity={0.3}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Recent Assignments */}
                  <div>
                    <h4 className="font-medium mb-2">Recent Assignments</h4>
                    <div className="space-y-2">
                      {selectedStudent.assignments.slice(0, 4).map((assignment, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-muted/50 rounded">
                          <span className="text-sm">{assignment.name}</span>
                          <Badge variant="outline">
                            {assignment.score}/{assignment.maxScore}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2 pt-4">
                    <Button size="sm" className="flex-1">
                      <MessageSquare className="w-4 h-4 mr-1" />
                      Message
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Mail className="w-4 h-4 mr-1" />
                      Email
                    </Button>
                  </div>
                </CardContent>
              </>
            ) : (
              <CardContent className="flex items-center justify-center h-full">
                <div className="text-center text-muted-foreground">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Eye className="w-8 h-8" />
                  </div>
                  <p>Select a student to view details</p>
                </div>
              </CardContent>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Performance Trends */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Class Performance Trends</CardTitle>
            <CardDescription>Weekly performance metrics across different areas</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="average" stroke="#8884d8" name="Average Score" />
                <Line type="monotone" dataKey="participation" stroke="#82ca9d" name="Participation" />
                <Line type="monotone" dataKey="homework" stroke="#ffc658" name="Homework" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

