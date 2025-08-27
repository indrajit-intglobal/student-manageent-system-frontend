import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Users, Calendar, Clock, MapPin, Star, Download, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

const studentCourses = [
  {
    id: 1,
    name: 'Advanced Mathematics',
    code: 'MATH301',
    instructor: 'Dr. Sarah Smith',
    schedule: 'Mon, Wed, Fri 9:00 AM',
    room: 'Room 101',
    credits: 4,
    grade: 'A-',
    progress: 85,
    attendance: 92,
    assignments: 12,
    completedAssignments: 10,
    description: 'Advanced topics in calculus, linear algebra, and differential equations.',
    syllabus: 'math301_syllabus.pdf',
    nextClass: 'Today 9:00 AM',
    color: 'bg-blue-100 text-blue-800'
  },
  {
    id: 2,
    name: 'Physics I',
    code: 'PHYS101',
    instructor: 'Prof. Michael Johnson',
    schedule: 'Tue, Thu 10:30 AM',
    room: 'Lab 201',
    credits: 4,
    grade: 'B+',
    progress: 78,
    attendance: 88,
    assignments: 10,
    completedAssignments: 8,
    description: 'Introduction to mechanics, thermodynamics, and wave physics.',
    syllabus: 'phys101_syllabus.pdf',
    nextClass: 'Tomorrow 10:30 AM',
    color: 'bg-green-100 text-green-800'
  },
  {
    id: 3,
    name: 'Chemistry',
    code: 'CHEM201',
    instructor: 'Dr. Emily Davis',
    schedule: 'Mon, Wed 2:00 PM',
    room: 'Lab 301',
    credits: 3,
    grade: 'A',
    progress: 92,
    attendance: 95,
    assignments: 8,
    completedAssignments: 8,
    description: 'Organic chemistry principles and laboratory techniques.',
    syllabus: 'chem201_syllabus.pdf',
    nextClass: 'Today 2:00 PM',
    color: 'bg-purple-100 text-purple-800'
  },
  {
    id: 4,
    name: 'Biology',
    code: 'BIOL101',
    instructor: 'Dr. Robert Wilson',
    schedule: 'Wed, Fri 11:00 AM',
    room: 'Room 205',
    credits: 3,
    grade: 'B',
    progress: 73,
    attendance: 85,
    assignments: 9,
    completedAssignments: 7,
    description: 'Fundamentals of cell biology, genetics, and evolution.',
    syllabus: 'biol101_syllabus.pdf',
    nextClass: 'Wednesday 11:00 AM',
    color: 'bg-orange-100 text-orange-800'
  }
]

const performanceData = [
  { week: 'Week 1', math: 85, physics: 78, chemistry: 92, biology: 73 },
  { week: 'Week 2', math: 87, physics: 82, chemistry: 89, biology: 75 },
  { week: 'Week 3', math: 83, physics: 85, chemistry: 94, biology: 78 },
  { week: 'Week 4', math: 89, physics: 88, chemistry: 91, biology: 80 },
  { week: 'Week 5', math: 91, physics: 85, chemistry: 95, biology: 82 },
  { week: 'Week 6', math: 88, physics: 90, chemistry: 93, biology: 85 }
]

const upcomingEvents = [
  { id: 1, title: 'Midterm Exam', course: 'MATH301', date: '2024-12-05', type: 'exam' },
  { id: 2, title: 'Lab Report Due', course: 'PHYS101', date: '2024-11-28', type: 'assignment' },
  { id: 3, title: 'Quiz 4', course: 'CHEM201', date: '2024-11-30', type: 'quiz' },
  { id: 4, title: 'Research Presentation', course: 'BIOL101', date: '2024-12-08', type: 'presentation' }
]

const resources = [
  { id: 1, name: 'Lecture Notes - Chapter 5', course: 'MATH301', type: 'pdf', size: '2.4 MB' },
  { id: 2, name: 'Lab Manual', course: 'PHYS101', type: 'pdf', size: '5.2 MB' },
  { id: 3, name: 'Organic Reactions Guide', course: 'CHEM201', type: 'pdf', size: '1.8 MB' },
  { id: 4, name: 'Cell Biology Video', course: 'BIOL101', type: 'video', size: '45 MB' }
]

export default function StudentCourses() {
  const [selectedCourse, setSelectedCourse] = useState(studentCourses[0])

  const totalCredits = studentCourses.reduce((sum, course) => sum + course.credits, 0)
  const avgGrade = studentCourses.reduce((sum, course) => {
    const gradePoints = { 'A+': 4.0, 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0 }
    return sum + (gradePoints[course.grade] || 0)
  }, 0) / studentCourses.length

  const getRadarData = (course) => [
    { subject: 'Assignments', score: (course.completedAssignments / course.assignments) * 100, fullMark: 100 },
    { subject: 'Attendance', score: course.attendance, fullMark: 100 },
    { subject: 'Progress', score: course.progress, fullMark: 100 },
    { subject: 'Participation', score: Math.floor(Math.random() * 20) + 80, fullMark: 100 },
    { subject: 'Engagement', score: Math.floor(Math.random() * 25) + 75, fullMark: 100 }
  ]

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'exam': return 'bg-red-100 text-red-800'
      case 'assignment': return 'bg-blue-100 text-blue-800'
      case 'quiz': return 'bg-yellow-100 text-yellow-800'
      case 'presentation': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf': return '📄'
      case 'video': return '🎥'
      case 'document': return '📝'
      default: return '📁'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Courses</h1>
          <p className="text-muted-foreground">Track your academic progress and course materials</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center space-x-1">
            <BookOpen className="w-4 h-4" />
            <span>{totalCredits} Credits</span>
          </Badge>
          <Badge variant="outline" className="flex items-center space-x-1">
            <Star className="w-4 h-4" />
            <span>{avgGrade.toFixed(1)} GPA</span>
          </Badge>
        </div>
      </div>

      {/* Course Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {studentCourses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedCourse.id === course.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedCourse(course)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{course.name}</CardTitle>
                  <Badge className={course.color}>{course.grade}</Badge>
                </div>
                <CardDescription>{course.code} • {course.credits} credits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span>{course.instructor}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{course.schedule}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{course.room}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="p-2 bg-muted/50 rounded">
                    <div className="font-medium">{course.completedAssignments}/{course.assignments}</div>
                    <div className="text-muted-foreground">Assignments</div>
                  </div>
                  <div className="p-2 bg-muted/50 rounded">
                    <div className="font-medium">{course.attendance}%</div>
                    <div className="text-muted-foreground">Attendance</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Course Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{selectedCourse.name} ({selectedCourse.code})</CardTitle>
                <CardDescription>Detailed course information and progress</CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <Avatar className="w-10 h-10">
                  <AvatarFallback>
                    {getInitials(selectedCourse.instructor)}
                  </AvatarFallback>
                </Avatar>
                <div className="text-right">
                  <p className="font-medium text-sm">{selectedCourse.instructor}</p>
                  <p className="text-xs text-muted-foreground">Instructor</p>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
                <TabsTrigger value="schedule">Schedule</TabsTrigger>
                <TabsTrigger value="resources">Resources</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Course Description</h4>
                      <p className="text-muted-foreground">{selectedCourse.description}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <BookOpen className="w-5 h-5 text-blue-600" />
                            <div>
                              <p className="text-sm text-muted-foreground">Current Grade</p>
                              <p className="text-xl font-bold">{selectedCourse.grade}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-5 h-5 text-green-600" />
                            <div>
                              <p className="text-sm text-muted-foreground">Next Class</p>
                              <p className="text-sm font-medium">{selectedCourse.nextClass}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3">Course Details</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Schedule:</span>
                            <span className="font-medium">{selectedCourse.schedule}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Room:</span>
                            <span className="font-medium">{selectedCourse.room}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Credits:</span>
                            <span className="font-medium">{selectedCourse.credits}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Progress:</span>
                            <span className="font-medium">{selectedCourse.progress}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Attendance:</span>
                            <span className="font-medium">{selectedCourse.attendance}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Assignments:</span>
                            <span className="font-medium">{selectedCourse.completedAssignments}/{selectedCourse.assignments}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Performance Overview</h4>
                    <ResponsiveContainer width="100%" height={250}>
                      <RadarChart data={getRadarData(selectedCourse)}>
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
                </div>
              </TabsContent>

              <TabsContent value="performance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Trends</CardTitle>
                    <CardDescription>Your progress across all courses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <LineChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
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
              </TabsContent>

              <TabsContent value="schedule" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Upcoming Events</CardTitle>
                      <CardDescription>Important dates and deadlines</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {upcomingEvents.map((event, index) => (
                        <div key={event.id} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-medium">{event.title}</h4>
                              <Badge className={getEventTypeColor(event.type)}>
                                {event.type}
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                              <span>{event.course}</span>
                              <span>{event.date}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Weekly Schedule</CardTitle>
                      <CardDescription>Your class timetable</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {studentCourses.map((course, index) => (
                          <div key={course.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                            <div className={`w-3 h-3 rounded-full ${
                              course.id === 1 ? 'bg-blue-500' :
                              course.id === 2 ? 'bg-green-500' :
                              course.id === 3 ? 'bg-purple-500' : 'bg-orange-500'
                            }`} />
                            <div className="flex-1">
                              <h4 className="font-medium">{course.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                {course.schedule} • {course.room}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="resources" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Course Resources</CardTitle>
                    <CardDescription>Download materials and resources</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {resources.map((resource, index) => (
                        <div key={resource.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                              <span className="text-lg">{getFileIcon(resource.type)}</span>
                            </div>
                            <div>
                              <h4 className="font-medium">{resource.name}</h4>
                              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                <span>{resource.course}</span>
                                <span>•</span>
                                <span>{resource.size}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

