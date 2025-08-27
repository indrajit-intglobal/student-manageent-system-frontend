import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Filter, Calendar, TrendingUp, TrendingDown, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DataTable } from '@/components/DataTable'
import { mockStudents, mockCourses } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

const attendanceData = [
  { month: 'Jan', attendance: 92, target: 95 },
  { month: 'Feb', attendance: 89, target: 95 },
  { month: 'Mar', attendance: 94, target: 95 },
  { month: 'Apr', attendance: 91, target: 95 },
  { month: 'May', attendance: 96, target: 95 },
  { month: 'Jun', attendance: 93, target: 95 }
]

const courseAttendance = [
  { course: 'Mathematics', attendance: 95, color: '#8884d8' },
  { course: 'Physics', attendance: 88, color: '#82ca9d' },
  { course: 'Chemistry', attendance: 92, color: '#ffc658' },
  { course: 'Biology', attendance: 90, color: '#ff7300' }
]

const attendanceCategories = [
  { name: 'Excellent (95-100%)', value: 35, color: '#22c55e' },
  { name: 'Good (85-94%)', value: 40, color: '#3b82f6' },
  { name: 'Average (75-84%)', value: 20, color: '#f59e0b' },
  { name: 'Poor (<75%)', value: 5, color: '#ef4444' }
]

export default function AdminAttendance() {
  const [selectedPeriod, setSelectedPeriod] = useState('This Month')
  
  // Generate attendance data for students
  const studentsWithAttendance = mockStudents.map(student => ({
    ...student,
    status: student.attendance >= 95 ? 'Excellent' : 
            student.attendance >= 85 ? 'Good' : 
            student.attendance >= 75 ? 'Average' : 'Poor',
    trend: Math.random() > 0.5 ? 'up' : 'down',
    trendValue: Math.floor(Math.random() * 10) + 1
  }))

  const columns = [
    {
      key: 'name',
      title: 'Student Name',
      type: 'avatar'
    },
    {
      key: 'course',
      title: 'Course'
    },
    {
      key: 'attendance',
      title: 'Attendance',
      render: (value) => `${value}%`
    },
    {
      key: 'status',
      title: 'Status',
      type: 'badge',
      badgeVariant: (value) => {
        switch (value) {
          case 'Excellent': return 'success'
          case 'Good': return 'default'
          case 'Average': return 'warning'
          case 'Poor': return 'destructive'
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
    console.log('View student attendance:', student)
  }

  const avgAttendance = Math.round(studentsWithAttendance.reduce((acc, s) => acc + s.attendance, 0) / studentsWithAttendance.length)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Attendance Reports</h1>
          <p className="text-muted-foreground">Monitor and analyze student attendance patterns</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Date Range
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Export Report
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
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Overall Attendance</p>
                  <p className="text-2xl font-bold">{avgAttendance}%</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <div className="mt-2 flex items-center text-sm">
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                <span className="text-green-600">+2.5% from last month</span>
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
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Present Today</p>
                  <p className="text-2xl font-bold">{studentsWithAttendance.filter(s => s.attendance > 90).length}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 dark:text-green-400 text-xl">✅</span>
                </div>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                Out of {studentsWithAttendance.length} students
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
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Absent Today</p>
                  <p className="text-2xl font-bold">{studentsWithAttendance.filter(s => s.attendance < 90).length}</p>
                </div>
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                  <span className="text-red-600 dark:text-red-400 text-xl">❌</span>
                </div>
              </div>
              <div className="mt-2 flex items-center text-sm">
                <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                <span className="text-red-600">-1.2% from last month</span>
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
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">At Risk Students</p>
                  <p className="text-2xl font-bold">{studentsWithAttendance.filter(s => s.attendance < 75).length}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                  <span className="text-yellow-600 dark:text-yellow-400 text-xl">⚠️</span>
                </div>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                Below 75% attendance
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Attendance Trends</CardTitle>
              <CardDescription>Monthly attendance vs target</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="attendance" 
                    stroke="#8884d8" 
                    strokeWidth={2}
                    name="Actual"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="target" 
                    stroke="#82ca9d" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Target"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Course-wise Attendance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Course-wise Attendance</CardTitle>
              <CardDescription>Attendance rates by course</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={courseAttendance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="course" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="attendance" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Attendance Distribution</CardTitle>
              <CardDescription>Student distribution by attendance range</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={attendanceCategories}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {attendanceCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {attendanceCategories.map((category, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: category.color }}
                    />
                    <span>{category.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle>Attendance Alerts</CardTitle>
              <CardDescription>Students requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {studentsWithAttendance
                  .filter(s => s.attendance < 80)
                  .slice(0, 5)
                  .map((student, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.course}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="destructive">{student.attendance}%</Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {student.trend === 'down' ? 'Declining' : 'Improving'}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Detailed Attendance Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Student Attendance Details</CardTitle>
            <CardDescription>
              Comprehensive attendance records for all students
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              data={studentsWithAttendance}
              columns={columns}
              onView={handleView}
              actions={false}
            />
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

