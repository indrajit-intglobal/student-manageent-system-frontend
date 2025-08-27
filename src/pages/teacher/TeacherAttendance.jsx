import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, X, Clock, Users, Calendar, Save, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { mockStudents, getInitials } from '@/lib/utils'

const courses = [
  { id: 1, name: 'Advanced Mathematics', code: 'MATH301', students: 45, time: '9:00 AM', room: 'Room 101' },
  { id: 2, name: 'Calculus I', code: 'MATH201', students: 38, time: '10:30 AM', room: 'Room 102' },
  { id: 3, name: 'Statistics', code: 'MATH250', students: 32, time: '2:00 PM', room: 'Room 103' }
]

const attendanceHistory = [
  { date: '2024-11-25', course: 'MATH301', present: 42, absent: 3, late: 0 },
  { date: '2024-11-24', course: 'MATH201', present: 35, absent: 2, late: 1 },
  { date: '2024-11-23', course: 'MATH250', present: 30, absent: 1, late: 1 },
  { date: '2024-11-22', course: 'MATH301', present: 44, absent: 1, late: 0 },
  { date: '2024-11-21', course: 'MATH201', present: 37, absent: 1, late: 0 }
]

export default function TeacherAttendance() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0])
  const [attendanceData, setAttendanceData] = useState(
    mockStudents.slice(0, selectedCourse.students).map(student => ({
      ...student,
      status: 'unmarked' // unmarked, present, absent, late
    }))
  )
  const [currentDate] = useState(new Date().toISOString().split('T')[0])

  const handleAttendanceChange = (studentId, status) => {
    setAttendanceData(prev => 
      prev.map(student => 
        student.id === studentId ? { ...student, status } : student
      )
    )
  }

  const handleSaveAttendance = () => {
    console.log('Saving attendance for', selectedCourse.name, attendanceData)
    // Here you would typically save to backend
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'present': return 'bg-green-100 text-green-800 border-green-200'
      case 'absent': return 'bg-red-100 text-red-800 border-red-200'
      case 'late': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getAttendanceStats = () => {
    const present = attendanceData.filter(s => s.status === 'present').length
    const absent = attendanceData.filter(s => s.status === 'absent').length
    const late = attendanceData.filter(s => s.status === 'late').length
    const unmarked = attendanceData.filter(s => s.status === 'unmarked').length
    
    return { present, absent, late, unmarked }
  }

  const stats = getAttendanceStats()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Take Attendance</h1>
          <p className="text-muted-foreground">Mark student attendance for today's classes</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{new Date().toLocaleDateString()}</span>
          </Badge>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Course Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card 
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedCourse.id === course.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => {
                setSelectedCourse(course)
                setAttendanceData(
                  mockStudents.slice(0, course.students).map(student => ({
                    ...student,
                    status: 'unmarked'
                  }))
                )
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">{course.name}</h3>
                  <Badge variant="outline">{course.code}</Badge>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{course.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>{course.students} students</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{course.room}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Attendance Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <div>
                  <p className="text-sm text-muted-foreground">Present</p>
                  <p className="text-xl font-bold">{stats.present}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <div>
                  <p className="text-sm text-muted-foreground">Absent</p>
                  <p className="text-xl font-bold">{stats.absent}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div>
                  <p className="text-sm text-muted-foreground">Late</p>
                  <p className="text-xl font-bold">{stats.late}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-500 rounded-full" />
                <div>
                  <p className="text-sm text-muted-foreground">Unmarked</p>
                  <p className="text-xl font-bold">{stats.unmarked}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Tabs defaultValue="take-attendance" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="take-attendance">Take Attendance</TabsTrigger>
            <TabsTrigger value="history">Attendance History</TabsTrigger>
          </TabsList>

          <TabsContent value="take-attendance" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{selectedCourse.name} ({selectedCourse.code})</CardTitle>
                    <CardDescription>
                      Mark attendance for {currentDate} - {selectedCourse.time}
                    </CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setAttendanceData(prev => 
                          prev.map(student => ({ ...student, status: 'present' }))
                        )
                      }}
                    >
                      Mark All Present
                    </Button>
                    <Button onClick={handleSaveAttendance}>
                      <Save className="w-4 h-4 mr-2" />
                      Save Attendance
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {attendanceData.map((student, index) => (
                    <motion.div
                      key={student.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback>
                            {getInitials(student.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">ID: {student.id}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant="outline" 
                          className={`${getStatusColor(student.status)} capitalize`}
                        >
                          {student.status}
                        </Badge>
                        
                        <div className="flex space-x-1">
                          <Button
                            size="sm"
                            variant={student.status === 'present' ? 'default' : 'outline'}
                            onClick={() => handleAttendanceChange(student.id, 'present')}
                            className="w-8 h-8 p-0"
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant={student.status === 'late' ? 'default' : 'outline'}
                            onClick={() => handleAttendanceChange(student.id, 'late')}
                            className="w-8 h-8 p-0"
                          >
                            <Clock className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant={student.status === 'absent' ? 'destructive' : 'outline'}
                            onClick={() => handleAttendanceChange(student.id, 'absent')}
                            className="w-8 h-8 p-0"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Attendance History</CardTitle>
                <CardDescription>Recent attendance records across all courses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {attendanceHistory.map((record, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="font-medium">{new Date(record.date).getDate()}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(record.date).toLocaleDateString('en-US', { month: 'short' })}
                          </p>
                        </div>
                        <div>
                          <p className="font-medium">{record.course}</p>
                          <p className="text-sm text-muted-foreground">{record.date}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>{record.present} Present</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-red-500 rounded-full" />
                          <span>{record.absent} Absent</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                          <span>{record.late} Late</span>
                        </div>
                        <Badge variant="outline">
                          {Math.round((record.present / (record.present + record.absent + record.late)) * 100)}%
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common attendance management tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <Users className="w-6 h-6" />
                <span className="text-sm">View All Students</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <Download className="w-6 h-6" />
                <span className="text-sm">Export Report</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <Calendar className="w-6 h-6" />
                <span className="text-sm">View Calendar</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <Clock className="w-6 h-6" />
                <span className="text-sm">Late Arrivals</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

