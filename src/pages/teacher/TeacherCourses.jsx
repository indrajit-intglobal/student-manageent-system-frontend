import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Users, Calendar, BookOpen, TrendingUp, Edit, Eye, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const teacherCourses = [
  {
    id: 1,
    name: 'Advanced Mathematics',
    code: 'MATH301',
    students: 45,
    schedule: 'Mon, Wed, Fri 9:00 AM',
    room: 'Room 101',
    progress: 78,
    assignments: 12,
    avgGrade: 85,
    attendance: 92
  },
  {
    id: 2,
    name: 'Calculus I',
    code: 'MATH201',
    students: 38,
    schedule: 'Tue, Thu 10:30 AM',
    room: 'Room 102',
    progress: 85,
    assignments: 10,
    avgGrade: 88,
    attendance: 89
  },
  {
    id: 3,
    name: 'Statistics',
    code: 'MATH250',
    students: 32,
    schedule: 'Mon, Wed 2:00 PM',
    room: 'Room 103',
    progress: 92,
    assignments: 8,
    avgGrade: 91,
    attendance: 95
  }
]

const performanceData = [
  { week: 'Week 1', math301: 85, math201: 88, math250: 91 },
  { week: 'Week 2', math301: 87, math201: 85, math250: 89 },
  { week: 'Week 3', math301: 83, math201: 90, math250: 93 },
  { week: 'Week 4', math301: 89, math201: 87, math250: 88 },
  { week: 'Week 5', math301: 91, math201: 92, math250: 95 },
  { week: 'Week 6', math301: 88, math201: 89, math250: 92 }
]

const attendanceData = [
  { week: 'Week 1', math301: 95, math201: 92, math250: 98 },
  { week: 'Week 2', math301: 92, math201: 89, math250: 95 },
  { week: 'Week 3', math301: 88, math201: 91, math250: 93 },
  { week: 'Week 4', math301: 94, math201: 87, math250: 97 },
  { week: 'Week 5', math301: 91, math201: 90, math250: 96 },
  { week: 'Week 6', math301: 96, math201: 88, math250: 94 }
]

const assignments = [
  { id: 1, title: 'Calculus Problem Set 1', course: 'MATH301', dueDate: '2024-12-01', submitted: 42, total: 45, status: 'active' },
  { id: 2, title: 'Statistics Quiz 3', course: 'MATH250', dueDate: '2024-11-28', submitted: 30, total: 32, status: 'active' },
  { id: 3, title: 'Linear Algebra Homework', course: 'MATH201', dueDate: '2024-11-25', submitted: 38, total: 38, status: 'completed' }
]

export default function TeacherCourses() {
  const [selectedCourse, setSelectedCourse] = useState(teacherCourses[0])
  const [isAddAssignmentOpen, setIsAddAssignmentOpen] = useState(false)
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    description: '',
    dueDate: '',
    points: ''
  })

  const handleAddAssignment = () => {
    // Handle assignment creation
    console.log('Adding assignment:', newAssignment)
    setNewAssignment({ title: '', description: '', dueDate: '', points: '' })
    setIsAddAssignmentOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Courses</h1>
          <p className="text-muted-foreground">Manage your teaching assignments and track student progress</p>
        </div>
        <Dialog open={isAddAssignmentOpen} onOpenChange={setIsAddAssignmentOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Assignment
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Assignment</DialogTitle>
              <DialogDescription>
                Add a new assignment for your students.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Assignment Title</Label>
                <Input
                  id="title"
                  value={newAssignment.title}
                  onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                  placeholder="Enter assignment title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <textarea
                  id="description"
                  rows={3}
                  value={newAssignment.description}
                  onChange={(e) => setNewAssignment({ ...newAssignment, description: e.target.value })}
                  placeholder="Enter assignment description"
                  className="w-full p-2 border border-input rounded-md bg-background resize-none focus:outline-none focus:ring-1 focus:ring-ring"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={newAssignment.dueDate}
                    onChange={(e) => setNewAssignment({ ...newAssignment, dueDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="points">Points</Label>
                  <Input
                    id="points"
                    type="number"
                    value={newAssignment.points}
                    onChange={(e) => setNewAssignment({ ...newAssignment, points: e.target.value })}
                    placeholder="100"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsAddAssignmentOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAssignment}>
                  Create Assignment
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Course Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teacherCourses.map((course, index) => (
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
                  <Badge variant="outline">{course.code}</Badge>
                </div>
                <CardDescription>{course.schedule}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span>{course.students} students</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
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

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 bg-muted/50 rounded">
                    <div className="font-medium">{course.assignments}</div>
                    <div className="text-muted-foreground">Assignments</div>
                  </div>
                  <div className="p-2 bg-muted/50 rounded">
                    <div className="font-medium">{course.avgGrade}%</div>
                    <div className="text-muted-foreground">Avg Grade</div>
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
                <CardDescription>Detailed course information and analytics</CardDescription>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Course
                </Button>
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  View as Student
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="assignments">Assignments</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
                <TabsTrigger value="attendance">Attendance</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2">
                        <Users className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-sm text-muted-foreground">Students</p>
                          <p className="text-xl font-bold">{selectedCourse.students}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2">
                        <BookOpen className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="text-sm text-muted-foreground">Assignments</p>
                          <p className="text-xl font-bold">{selectedCourse.assignments}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-5 h-5 text-purple-600" />
                        <div>
                          <p className="text-sm text-muted-foreground">Avg Grade</p>
                          <p className="text-xl font-bold">{selectedCourse.avgGrade}%</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-5 h-5 text-orange-600" />
                        <div>
                          <p className="text-sm text-muted-foreground">Attendance</p>
                          <p className="text-xl font-bold">{selectedCourse.attendance}%</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Course Schedule</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Schedule:</span>
                          <span className="font-medium">{selectedCourse.schedule}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Room:</span>
                          <span className="font-medium">{selectedCourse.room}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Duration:</span>
                          <span className="font-medium">90 minutes</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Semester:</span>
                          <span className="font-medium">Fall 2024</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm" className="justify-start">
                          <Plus className="w-4 h-4 mr-2" />
                          Add Assignment
                        </Button>
                        <Button variant="outline" size="sm" className="justify-start">
                          <Users className="w-4 h-4 mr-2" />
                          View Students
                        </Button>
                        <Button variant="outline" size="sm" className="justify-start">
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Grade Book
                        </Button>
                        <Button variant="outline" size="sm" className="justify-start">
                          <Calendar className="w-4 h-4 mr-2" />
                          Attendance
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="assignments" className="space-y-4">
                <div className="space-y-4">
                  {assignments.map((assignment, index) => (
                    <Card key={assignment.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h4 className="font-medium">{assignment.title}</h4>
                              <Badge variant={assignment.status === 'active' ? 'default' : 'secondary'}>
                                {assignment.status}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span>Due: {assignment.dueDate}</span>
                              <span>Submitted: {assignment.submitted}/{assignment.total}</span>
                              <span>Course: {assignment.course}</span>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Eye className="w-4 h-4 mr-2" />
                                View Submissions
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <TrendingUp className="w-4 h-4 mr-2" />
                                Grade
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="performance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Trends</CardTitle>
                    <CardDescription>Average grades across all courses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <LineChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="math301" stroke="#8884d8" name="MATH301" />
                        <Line type="monotone" dataKey="math201" stroke="#82ca9d" name="MATH201" />
                        <Line type="monotone" dataKey="math250" stroke="#ffc658" name="MATH250" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="attendance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Attendance Trends</CardTitle>
                    <CardDescription>Weekly attendance rates by course</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <BarChart data={attendanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="math301" fill="#8884d8" name="MATH301" />
                        <Bar dataKey="math201" fill="#82ca9d" name="MATH201" />
                        <Bar dataKey="math250" fill="#ffc658" name="MATH250" />
                      </BarChart>
                    </ResponsiveContainer>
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

