import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Save, Download, Filter, Search, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { mockStudents } from '@/lib/utils'

const courses = [
  { id: 1, name: 'Advanced Mathematics', code: 'MATH301' },
  { id: 2, name: 'Calculus I', code: 'MATH201' },
  { id: 3, name: 'Statistics', code: 'MATH250' }
]

const assignments = [
  { id: 1, name: 'Quiz 1', type: 'quiz', points: 50, weight: 10 },
  { id: 2, name: 'Homework 1', type: 'homework', points: 100, weight: 15 },
  { id: 3, name: 'Midterm Exam', type: 'exam', points: 200, weight: 25 },
  { id: 4, name: 'Project 1', type: 'project', points: 150, weight: 20 },
  { id: 5, name: 'Quiz 2', type: 'quiz', points: 50, weight: 10 },
  { id: 6, name: 'Final Exam', type: 'exam', points: 250, weight: 20 }
]

const generateGrades = () => {
  return mockStudents.slice(0, 25).map(student => {
    const grades = {}
    assignments.forEach(assignment => {
      // Generate random grades with some variation
      const percentage = Math.random() * 0.4 + 0.6 // 60-100%
      grades[assignment.id] = Math.round(assignment.points * percentage)
    })
    
    // Calculate total grade
    let totalPoints = 0
    let earnedPoints = 0
    assignments.forEach(assignment => {
      totalPoints += assignment.points
      earnedPoints += grades[assignment.id]
    })
    
    const finalGrade = Math.round((earnedPoints / totalPoints) * 100)
    const letterGrade = getLetterGrade(finalGrade)
    
    return {
      ...student,
      grades,
      finalGrade,
      letterGrade
    }
  })
}

const getLetterGrade = (percentage) => {
  if (percentage >= 97) return 'A+'
  if (percentage >= 93) return 'A'
  if (percentage >= 90) return 'A-'
  if (percentage >= 87) return 'B+'
  if (percentage >= 83) return 'B'
  if (percentage >= 80) return 'B-'
  if (percentage >= 77) return 'C+'
  if (percentage >= 73) return 'C'
  if (percentage >= 70) return 'C-'
  if (percentage >= 67) return 'D+'
  if (percentage >= 63) return 'D'
  if (percentage >= 60) return 'D-'
  return 'F'
}

const getGradeColor = (letterGrade) => {
  if (letterGrade.startsWith('A')) return 'bg-green-100 text-green-800'
  if (letterGrade.startsWith('B')) return 'bg-blue-100 text-blue-800'
  if (letterGrade.startsWith('C')) return 'bg-yellow-100 text-yellow-800'
  if (letterGrade.startsWith('D')) return 'bg-orange-100 text-orange-800'
  return 'bg-red-100 text-red-800'
}

export default function TeacherGradebook() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0])
  const [students, setStudents] = useState(generateGrades())
  const [searchTerm, setSearchTerm] = useState('')
  const [isAddAssignmentOpen, setIsAddAssignmentOpen] = useState(false)
  const [editingGrade, setEditingGrade] = useState(null)
  const [newAssignment, setNewAssignment] = useState({
    name: '',
    type: 'homework',
    points: '',
    weight: ''
  })

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleGradeEdit = (studentId, assignmentId, newGrade) => {
    setStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        const updatedGrades = { ...student.grades, [assignmentId]: parseInt(newGrade) || 0 }
        
        // Recalculate final grade
        let totalPoints = 0
        let earnedPoints = 0
        assignments.forEach(assignment => {
          totalPoints += assignment.points
          earnedPoints += updatedGrades[assignment.id] || 0
        })
        
        const finalGrade = Math.round((earnedPoints / totalPoints) * 100)
        const letterGrade = getLetterGrade(finalGrade)
        
        return {
          ...student,
          grades: updatedGrades,
          finalGrade,
          letterGrade
        }
      }
      return student
    }))
    setEditingGrade(null)
  }

  const handleAddAssignment = () => {
    // Add new assignment logic
    console.log('Adding assignment:', newAssignment)
    setNewAssignment({ name: '', type: 'homework', points: '', weight: '' })
    setIsAddAssignmentOpen(false)
  }

  const calculateClassAverage = () => {
    const total = students.reduce((sum, student) => sum + student.finalGrade, 0)
    return Math.round(total / students.length)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gradebook</h1>
          <p className="text-muted-foreground">Manage grades and track student performance</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Grades
          </Button>
          <Dialog open={isAddAssignmentOpen} onOpenChange={setIsAddAssignmentOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Assignment
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Assignment</DialogTitle>
                <DialogDescription>
                  Create a new assignment for grading.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Assignment Name</Label>
                  <Input
                    id="name"
                    value={newAssignment.name}
                    onChange={(e) => setNewAssignment({ ...newAssignment, name: e.target.value })}
                    placeholder="Enter assignment name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Type</Label>
                    <select
                      id="type"
                      value={newAssignment.type}
                      onChange={(e) => setNewAssignment({ ...newAssignment, type: e.target.value })}
                      className="w-full p-2 border border-input rounded-md bg-background"
                    >
                      <option value="homework">Homework</option>
                      <option value="quiz">Quiz</option>
                      <option value="exam">Exam</option>
                      <option value="project">Project</option>
                    </select>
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
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (%)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={newAssignment.weight}
                    onChange={(e) => setNewAssignment({ ...newAssignment, weight: e.target.value })}
                    placeholder="15"
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsAddAssignmentOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddAssignment}>
                    Add Assignment
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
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
                <p className="text-2xl font-bold">{calculateClassAverage()}%</p>
                <Badge className={getGradeColor(getLetterGrade(calculateClassAverage()))}>
                  {getLetterGrade(calculateClassAverage())}
                </Badge>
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
                <p className="text-sm text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{students.length}</p>
                <p className="text-xs text-muted-foreground">Enrolled</p>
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
                <p className="text-sm text-muted-foreground">Assignments</p>
                <p className="text-2xl font-bold">{assignments.length}</p>
                <p className="text-xs text-muted-foreground">Total</p>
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
                <p className="text-sm text-muted-foreground">Passing Rate</p>
                <p className="text-2xl font-bold">
                  {Math.round((students.filter(s => s.finalGrade >= 60).length / students.length) * 100)}%
                </p>
                <p className="text-xs text-muted-foreground">≥60%</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Main Gradebook */}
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
                <CardDescription>Grade management for all students</CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2 font-medium sticky left-0 bg-background min-w-[200px]">
                      Student Name
                    </th>
                    {assignments.map((assignment) => (
                      <th key={assignment.id} className="text-center p-2 font-medium min-w-[100px]">
                        <div>
                          <div className="font-medium">{assignment.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {assignment.points}pts ({assignment.weight}%)
                          </div>
                        </div>
                      </th>
                    ))}
                    <th className="text-center p-2 font-medium min-w-[100px]">
                      Final Grade
                    </th>
                    <th className="text-center p-2 font-medium min-w-[80px]">
                      Letter
                    </th>
                    <th className="text-center p-2 font-medium min-w-[60px]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student, index) => (
                    <motion.tr
                      key={student.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="border-b hover:bg-muted/50"
                    >
                      <td className="p-2 sticky left-0 bg-background">
                        <div>
                          <div className="font-medium">{student.name}</div>
                          <div className="text-sm text-muted-foreground">ID: {student.id}</div>
                        </div>
                      </td>
                      {assignments.map((assignment) => (
                        <td key={assignment.id} className="p-2 text-center">
                          {editingGrade === `${student.id}-${assignment.id}` ? (
                            <Input
                              type="number"
                              defaultValue={student.grades[assignment.id]}
                              className="w-16 text-center"
                              onBlur={(e) => handleGradeEdit(student.id, assignment.id, e.target.value)}
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') {
                                  handleGradeEdit(student.id, assignment.id, e.target.value)
                                }
                              }}
                              autoFocus
                            />
                          ) : (
                            <div
                              className="cursor-pointer hover:bg-muted rounded p-1"
                              onClick={() => setEditingGrade(`${student.id}-${assignment.id}`)}
                            >
                              <div className="font-medium">{student.grades[assignment.id]}</div>
                              <div className="text-xs text-muted-foreground">
                                {Math.round((student.grades[assignment.id] / assignment.points) * 100)}%
                              </div>
                            </div>
                          )}
                        </td>
                      ))}
                      <td className="p-2 text-center">
                        <div className="font-bold">{student.finalGrade}%</div>
                      </td>
                      <td className="p-2 text-center">
                        <Badge className={getGradeColor(student.letterGrade)}>
                          {student.letterGrade}
                        </Badge>
                      </td>
                      <td className="p-2 text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit Grades
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              Send Message
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Grade Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Grade Distribution</CardTitle>
            <CardDescription>Overview of class performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              {['A', 'B', 'C', 'D', 'F'].map((grade) => {
                const count = students.filter(s => s.letterGrade.startsWith(grade)).length
                const percentage = Math.round((count / students.length) * 100)
                return (
                  <div key={grade} className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold">{count}</div>
                    <div className="text-sm text-muted-foreground">{grade} Grade</div>
                    <div className="text-xs text-muted-foreground">{percentage}%</div>
                  </div>
                )
              })}
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold">{calculateClassAverage()}%</div>
                <div className="text-sm text-muted-foreground">Class Avg</div>
                <Badge className={getGradeColor(getLetterGrade(calculateClassAverage()))}>
                  {getLetterGrade(calculateClassAverage())}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

