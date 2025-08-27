import React from 'react'
import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Calendar, 
  CheckCircle, 
  Clock,
  TrendingUp,
  MessageSquare,
  Award,
  AlertCircle
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StatCard } from '@/components/StatCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const studentCourses = [
  { id: 1, name: 'Advanced Mathematics', code: 'MATH301', grade: 'A-', progress: 85, nextClass: 'Today 9:00 AM' },
  { id: 2, name: 'Physics I', code: 'PHYS101', grade: 'B+', progress: 78, nextClass: 'Tomorrow 10:30 AM' },
  { id: 3, name: 'Chemistry', code: 'CHEM201', grade: 'A', progress: 92, nextClass: 'Today 2:00 PM' },
  { id: 4, name: 'Biology', code: 'BIOL101', grade: 'B', progress: 73, nextClass: 'Wednesday 11:00 AM' }
]

const gradeHistory = [
  { month: 'Sep', math: 85, physics: 78, chemistry: 88, biology: 75 },
  { month: 'Oct', math: 87, physics: 82, chemistry: 90, biology: 78 },
  { month: 'Nov', math: 89, physics: 85, chemistry: 92, biology: 80 },
  { month: 'Dec', math: 91, physics: 88, chemistry: 94, biology: 82 }
]

const upcomingAssignments = [
  { id: 1, title: 'Calculus Problem Set 5', course: 'MATH301', dueDate: '2024-12-01', status: 'pending' },
  { id: 2, title: 'Physics Lab Report', course: 'PHYS101', dueDate: '2024-11-28', status: 'in-progress' },
  { id: 3, title: 'Chemistry Quiz 4', course: 'CHEM201', dueDate: '2024-11-30', status: 'pending' },
  { id: 4, title: 'Biology Research Paper', course: 'BIOL101', dueDate: '2024-12-05', status: 'not-started' }
]

const recentAnnouncements = [
  { id: 1, title: 'Midterm Exam Schedule Released', course: 'MATH301', time: '2 hours ago' },
  { id: 2, title: 'Lab Session Moved to Room 205', course: 'PHYS101', time: '4 hours ago' },
  { id: 3, title: 'Guest Lecture on Organic Chemistry', course: 'CHEM201', time: '1 day ago' }
]

const attendanceData = [
  { name: 'Present', value: 92, color: '#22c55e' },
  { name: 'Absent', value: 5, color: '#ef4444' },
  { name: 'Late', value: 3, color: '#f59e0b' }
]

export default function StudentDashboard() {
  const overallGPA = 3.7
  const totalCredits = 16
  const completedAssignments = 28
  const pendingAssignments = upcomingAssignments.filter(a => a.status === 'pending').length

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'in-progress': return 'bg-blue-100 text-blue-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'not-started': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDaysUntilDue = (dueDate) => {
    const today = new Date()
    const due = new Date(dueDate)
    const diffTime = due - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Student Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your academic overview.</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            View Schedule
          </Button>
          <Button>
            <BookOpen className="w-4 h-4 mr-2" />
            My Courses
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <StatCard
            title="Overall GPA"
            value={overallGPA.toFixed(1)}
            description="Current semester"
            icon={Award}
            trend="up"
            trendValue={0.2}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <StatCard
            title="Enrolled Courses"
            value={studentCourses.length}
            description={`${totalCredits} credit hours`}
            icon={BookOpen}
            trend="stable"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <StatCard
            title="Assignments"
            value={completedAssignments}
            description={`${pendingAssignments} pending`}
            icon={CheckCircle}
            trend="up"
            trendValue={3}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <StatCard
            title="Attendance"
            value="92%"
            description="This semester"
            icon={TrendingUp}
            trend="up"
            trendValue={2}
          />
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
                  <Line type="monotone" dataKey="math" stroke="#8884d8" name="Mathematics" />
                  <Line type="monotone" dataKey="physics" stroke="#82ca9d" name="Physics" />
                  <Line type="monotone" dataKey="chemistry" stroke="#ffc658" name="Chemistry" />
                  <Line type="monotone" dataKey="biology" stroke="#ff7300" name="Biology" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Attendance Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Attendance Overview</CardTitle>
              <CardDescription>Your attendance record this semester</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={attendanceData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {attendanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                My Courses
                <Badge variant="secondary">{studentCourses.length} courses</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {studentCourses.map((course, index) => (
                <div key={course.id} className="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium">{course.name}</h4>
                      <Badge variant="outline">{course.grade}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                      <span>{course.code}</span>
                      <span>Next: {course.nextClass}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Progress: {course.progress}%
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Assignments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Upcoming Assignments
                <Button variant="ghost" size="sm">View All</Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingAssignments.map((assignment, index) => {
                const daysUntil = getDaysUntilDue(assignment.dueDate)
                return (
                  <div key={assignment.id} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg mt-1">
                      {daysUntil <= 1 ? (
                        <AlertCircle className="w-4 h-4 text-red-600" />
                      ) : (
                        <Clock className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium truncate">{assignment.title}</h4>
                        <Badge className={getStatusColor(assignment.status)}>
                          {assignment.status.replace('-', ' ')}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{assignment.course}</span>
                        <span className={daysUntil <= 1 ? 'text-red-600 font-medium' : ''}>
                          {daysUntil === 0 ? 'Due today' : 
                           daysUntil === 1 ? 'Due tomorrow' : 
                           `Due in ${daysUntil} days`}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Announcements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recent Announcements</CardTitle>
            <CardDescription>Latest updates from your courses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAnnouncements.map((announcement, index) => (
                <div key={announcement.id} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg mt-1">
                    <MessageSquare className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium">{announcement.title}</h4>
                      <Badge variant="outline">{announcement.course}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{announcement.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used student tools</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <BookOpen className="w-6 h-6" />
                <span className="text-sm">View Courses</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <CheckCircle className="w-6 h-6" />
                <span className="text-sm">Assignments</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <Award className="w-6 h-6" />
                <span className="text-sm">View Grades</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <Calendar className="w-6 h-6" />
                <span className="text-sm">Schedule</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

