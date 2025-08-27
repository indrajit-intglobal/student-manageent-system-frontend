import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, CheckCircle, AlertCircle, Upload, Download, Eye, Filter, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

const assignments = [
  {
    id: 1,
    title: 'Calculus Problem Set 5',
    course: 'MATH301',
    courseName: 'Advanced Mathematics',
    dueDate: '2024-12-01',
    submittedDate: null,
    status: 'pending',
    priority: 'high',
    points: 100,
    earnedPoints: null,
    description: 'Solve integration problems using various techniques including substitution and integration by parts.',
    instructions: 'Complete all problems in the attached PDF. Show all work and provide clear explanations.',
    attachments: ['problem_set_5.pdf'],
    type: 'homework'
  },
  {
    id: 2,
    title: 'Physics Lab Report - Pendulum Motion',
    course: 'PHYS101',
    courseName: 'Physics I',
    dueDate: '2024-11-28',
    submittedDate: '2024-11-27',
    status: 'submitted',
    priority: 'medium',
    points: 75,
    earnedPoints: null,
    description: 'Analyze pendulum motion data and write a comprehensive lab report.',
    instructions: 'Include data analysis, graphs, and conclusions. Follow the lab report template.',
    attachments: ['lab_template.docx', 'data_sheet.xlsx'],
    type: 'lab'
  },
  {
    id: 3,
    title: 'Chemistry Quiz 4 - Organic Reactions',
    course: 'CHEM201',
    courseName: 'Chemistry',
    dueDate: '2024-11-30',
    submittedDate: null,
    status: 'in-progress',
    priority: 'medium',
    points: 50,
    earnedPoints: null,
    description: 'Online quiz covering organic reaction mechanisms and synthesis.',
    instructions: 'You have 60 minutes to complete the quiz. One attempt only.',
    attachments: [],
    type: 'quiz'
  },
  {
    id: 4,
    title: 'Biology Research Paper',
    course: 'BIOL101',
    courseName: 'Biology',
    dueDate: '2024-12-05',
    submittedDate: null,
    status: 'not-started',
    priority: 'high',
    points: 150,
    earnedPoints: null,
    description: 'Research paper on cellular respiration and its applications in biotechnology.',
    instructions: 'Minimum 2000 words, APA format, at least 10 scholarly references.',
    attachments: ['research_guidelines.pdf'],
    type: 'paper'
  },
  {
    id: 5,
    title: 'Math Midterm Exam',
    course: 'MATH301',
    courseName: 'Advanced Mathematics',
    dueDate: '2024-11-20',
    submittedDate: '2024-11-20',
    status: 'graded',
    priority: 'high',
    points: 200,
    earnedPoints: 175,
    description: 'Comprehensive midterm covering calculus and linear algebra topics.',
    instructions: 'Closed book exam. Calculators allowed.',
    attachments: [],
    type: 'exam'
  },
  {
    id: 6,
    title: 'Physics Homework 8',
    course: 'PHYS101',
    courseName: 'Physics I',
    dueDate: '2024-11-15',
    submittedDate: '2024-11-14',
    status: 'graded',
    priority: 'low',
    points: 50,
    earnedPoints: 45,
    description: 'Problems on wave motion and sound.',
    instructions: 'Complete problems 1-15 from Chapter 8.',
    attachments: ['chapter8_problems.pdf'],
    type: 'homework'
  }
]

export default function StudentAssignments() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCourse, setFilterCourse] = useState('all')
  const [selectedAssignment, setSelectedAssignment] = useState(null)
  const [isSubmissionOpen, setIsSubmissionOpen] = useState(false)

  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.courseName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || assignment.status === filterStatus
    const matchesCourse = filterCourse === 'all' || assignment.course === filterCourse
    return matchesSearch && matchesStatus && matchesCourse
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
      case 'submitted':
      case 'graded': return 'bg-green-100 text-green-800'
      case 'in-progress': return 'bg-blue-100 text-blue-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'not-started': return 'bg-gray-100 text-gray-800'
      case 'overdue': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600'
      case 'medium': return 'text-yellow-600'
      case 'low': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'homework': return '📝'
      case 'quiz': return '❓'
      case 'exam': return '📋'
      case 'lab': return '🔬'
      case 'paper': return '📄'
      default: return '📁'
    }
  }

  const getDaysUntilDue = (dueDate) => {
    const today = new Date()
    const due = new Date(dueDate)
    const diffTime = due - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getAssignmentStats = () => {
    const total = assignments.length
    const completed = assignments.filter(a => a.status === 'graded' || a.status === 'submitted').length
    const pending = assignments.filter(a => a.status === 'pending' || a.status === 'in-progress' || a.status === 'not-started').length
    const overdue = assignments.filter(a => getDaysUntilDue(a.dueDate) < 0 && a.status !== 'graded' && a.status !== 'submitted').length
    
    return { total, completed, pending, overdue }
  }

  const stats = getAssignmentStats()
  const courses = [...new Set(assignments.map(a => ({ code: a.course, name: a.courseName })))]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Assignments</h1>
          <p className="text-muted-foreground">Track and manage your coursework and submissions</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center space-x-1">
            <CheckCircle className="w-4 h-4" />
            <span>{stats.completed} Completed</span>
          </Badge>
          <Badge variant="outline" className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{stats.pending} Pending</span>
          </Badge>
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
                  <p className="text-sm text-muted-foreground">Total Assignments</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 text-lg">📝</span>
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
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold">{stats.completed}</p>
                </div>
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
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
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold">{stats.pending}</p>
                </div>
                <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                </div>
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
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Overdue</p>
                  <p className="text-2xl font-bold">{stats.overdue}</p>
                </div>
                <div className="w-10 h-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search assignments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="p-2 border border-input rounded-md bg-background text-sm"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="submitted">Submitted</option>
                <option value="graded">Graded</option>
                <option value="not-started">Not Started</option>
              </select>

              <select
                value={filterCourse}
                onChange={(e) => setFilterCourse(e.target.value)}
                className="p-2 border border-input rounded-md bg-background text-sm"
              >
                <option value="all">All Courses</option>
                {courses.map(course => (
                  <option key={course.code} value={course.code}>
                    {course.name}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Assignments List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Tabs defaultValue="list" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-4">
            {filteredAssignments.map((assignment, index) => {
              const daysUntil = getDaysUntilDue(assignment.dueDate)
              const isOverdue = daysUntil < 0 && assignment.status !== 'graded' && assignment.status !== 'submitted'
              
              return (
                <motion.div
                  key={assignment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                            <span className="text-xl">{getTypeIcon(assignment.type)}</span>
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-2">
                              <h3 className="font-semibold text-lg">{assignment.title}</h3>
                              <Badge className={getStatusColor(assignment.status)}>
                                {assignment.status.replace('-', ' ')}
                              </Badge>
                              {assignment.priority === 'high' && (
                                <AlertCircle className="w-4 h-4 text-red-600" />
                              )}
                            </div>
                            
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                              <span className="font-medium">{assignment.courseName}</span>
                              <span>•</span>
                              <span>{assignment.points} points</span>
                              {assignment.earnedPoints !== null && (
                                <>
                                  <span>•</span>
                                  <span className="font-medium">
                                    Score: {assignment.earnedPoints}/{assignment.points} 
                                    ({Math.round((assignment.earnedPoints / assignment.points) * 100)}%)
                                  </span>
                                </>
                              )}
                            </div>
                            
                            <p className="text-muted-foreground mb-3">{assignment.description}</p>
                            
                            <div className="flex items-center space-x-4 text-sm">
                              <div className="flex items-center space-x-1">
                                <Calendar className="w-4 h-4" />
                                <span>Due: {assignment.dueDate}</span>
                              </div>
                              {assignment.submittedDate && (
                                <div className="flex items-center space-x-1">
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                  <span>Submitted: {assignment.submittedDate}</span>
                                </div>
                              )}
                              <div className={`flex items-center space-x-1 ${
                                isOverdue ? 'text-red-600 font-medium' : 
                                daysUntil <= 1 ? 'text-orange-600 font-medium' : ''
                              }`}>
                                <Clock className="w-4 h-4" />
                                <span>
                                  {isOverdue ? `${Math.abs(daysUntil)} days overdue` :
                                   daysUntil === 0 ? 'Due today' :
                                   daysUntil === 1 ? 'Due tomorrow' :
                                   `${daysUntil} days left`}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col space-y-2 ml-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedAssignment(assignment)}
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                          
                          {assignment.status !== 'graded' && assignment.status !== 'submitted' && (
                            <Dialog open={isSubmissionOpen} onOpenChange={setIsSubmissionOpen}>
                              <DialogTrigger asChild>
                                <Button size="sm">
                                  <Upload className="w-4 h-4 mr-2" />
                                  Submit
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Submit Assignment</DialogTitle>
                                  <DialogDescription>
                                    Upload your completed assignment for {assignment.title}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div className="space-y-2">
                                    <Label>Assignment File</Label>
                                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                                      <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                                      <p className="text-muted-foreground mb-2">Drag and drop your file here, or click to browse</p>
                                      <Button variant="outline" size="sm">
                                        Choose File
                                      </Button>
                                    </div>
                                  </div>
                                  
                                  <div className="space-y-2">
                                    <Label htmlFor="comments">Comments (Optional)</Label>
                                    <textarea
                                      id="comments"
                                      rows={3}
                                      placeholder="Add any comments about your submission..."
                                      className="w-full p-2 border border-input rounded-md bg-background resize-none focus:outline-none focus:ring-1 focus:ring-ring"
                                    />
                                  </div>

                                  <div className="flex justify-end space-x-2">
                                    <Button variant="outline" onClick={() => setIsSubmissionOpen(false)}>
                                      Cancel
                                    </Button>
                                    <Button>
                                      <Upload className="w-4 h-4 mr-2" />
                                      Submit Assignment
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </TabsContent>

          <TabsContent value="calendar" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Assignment Calendar</CardTitle>
                <CardDescription>View assignments by due date</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center text-muted-foreground py-12">
                  <Calendar className="w-16 h-16 mx-auto mb-4" />
                  <p>Calendar view coming soon</p>
                  <p className="text-sm">This feature will show assignments organized by due date</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Assignment Detail Modal */}
      {selectedAssignment && (
        <Dialog open={!!selectedAssignment} onOpenChange={() => setSelectedAssignment(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedAssignment.title}</DialogTitle>
              <DialogDescription>
                {selectedAssignment.courseName} • Due {selectedAssignment.dueDate}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Badge className={getStatusColor(selectedAssignment.status)}>
                  {selectedAssignment.status.replace('-', ' ')}
                </Badge>
                <Badge variant="outline">{selectedAssignment.type}</Badge>
                <Badge variant="outline">{selectedAssignment.points} points</Badge>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <p className="text-muted-foreground">{selectedAssignment.description}</p>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Instructions</h4>
                <p className="text-muted-foreground">{selectedAssignment.instructions}</p>
              </div>
              
              {selectedAssignment.attachments.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Attachments</h4>
                  <div className="space-y-2">
                    {selectedAssignment.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <span className="text-sm">{attachment}</span>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedAssignment.earnedPoints !== null && (
                <div>
                  <h4 className="font-medium mb-2">Grade</h4>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-lg font-semibold">
                      {selectedAssignment.earnedPoints}/{selectedAssignment.points} points
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {Math.round((selectedAssignment.earnedPoints / selectedAssignment.points) * 100)}%
                    </p>
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

