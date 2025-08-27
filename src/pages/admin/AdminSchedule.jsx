import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Calendar, Clock, MapPin, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const timeSlots = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
]

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

const initialSchedule = {
  'Monday': {
    '9:00 AM': { course: 'Advanced Mathematics', teacher: 'Dr. Smith', room: 'Room 101', students: 45 },
    '2:00 PM': { course: 'Organic Chemistry', teacher: 'Ms. Davis', room: 'Lab 201', students: 42 }
  },
  'Tuesday': {
    '10:30 AM': { course: 'Physics 101', teacher: 'Prof. Johnson', room: 'Room 102', students: 38 },
    '11:00 AM': { course: 'Biology Fundamentals', teacher: 'Mr. Wilson', room: 'Lab 301', students: 40 }
  },
  'Wednesday': {
    '9:00 AM': { course: 'Advanced Mathematics', teacher: 'Dr. Smith', room: 'Room 101', students: 45 },
    '2:00 PM': { course: 'Organic Chemistry', teacher: 'Ms. Davis', room: 'Lab 201', students: 42 }
  },
  'Thursday': {
    '10:30 AM': { course: 'Physics 101', teacher: 'Prof. Johnson', room: 'Room 102', students: 38 },
    '11:00 AM': { course: 'Biology Fundamentals', teacher: 'Mr. Wilson', room: 'Lab 301', students: 40 }
  },
  'Friday': {
    '9:00 AM': { course: 'Advanced Mathematics', teacher: 'Dr. Smith', room: 'Room 101', students: 45 },
    '11:00 AM': { course: 'Biology Fundamentals', teacher: 'Mr. Wilson', room: 'Lab 301', students: 40 }
  }
}

export default function AdminSchedule() {
  const [schedule, setSchedule] = useState(initialSchedule)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState({ day: '', time: '' })
  const [newClass, setNewClass] = useState({
    course: '',
    teacher: '',
    room: '',
    students: ''
  })

  const handleAddClass = () => {
    if (selectedSlot.day && selectedSlot.time) {
      const updatedSchedule = { ...schedule }
      if (!updatedSchedule[selectedSlot.day]) {
        updatedSchedule[selectedSlot.day] = {}
      }
      updatedSchedule[selectedSlot.day][selectedSlot.time] = {
        ...newClass,
        students: parseInt(newClass.students)
      }
      setSchedule(updatedSchedule)
      setNewClass({ course: '', teacher: '', room: '', students: '' })
      setSelectedSlot({ day: '', time: '' })
      setIsAddDialogOpen(false)
    }
  }

  const handleSlotClick = (day, time) => {
    setSelectedSlot({ day, time })
    setIsAddDialogOpen(true)
  }

  const getClassForSlot = (day, time) => {
    return schedule[day]?.[time]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Class Scheduling</h1>
          <p className="text-muted-foreground">Manage class schedules and timetables</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Export Schedule
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Class
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Schedule New Class</DialogTitle>
                <DialogDescription>
                  Add a new class to the schedule for {selectedSlot.day} at {selectedSlot.time}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="course">Course Name</Label>
                  <Input
                    id="course"
                    value={newClass.course}
                    onChange={(e) => setNewClass({ ...newClass, course: e.target.value })}
                    placeholder="Enter course name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teacher">Teacher</Label>
                  <Input
                    id="teacher"
                    value={newClass.teacher}
                    onChange={(e) => setNewClass({ ...newClass, teacher: e.target.value })}
                    placeholder="Assign teacher"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="room">Room</Label>
                  <Input
                    id="room"
                    value={newClass.room}
                    onChange={(e) => setNewClass({ ...newClass, room: e.target.value })}
                    placeholder="Room number or location"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="students">Expected Students</Label>
                  <Input
                    id="students"
                    type="number"
                    value={newClass.students}
                    onChange={(e) => setNewClass({ ...newClass, students: e.target.value })}
                    placeholder="Number of students"
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddClass}>
                    Schedule Class
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Schedule Overview Stats */}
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
                  <p className="text-sm font-medium text-muted-foreground">Total Classes</p>
                  <p className="text-2xl font-bold">
                    {Object.values(schedule).reduce((acc, day) => acc + Object.keys(day).length, 0)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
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
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Days</p>
                  <p className="text-2xl font-bold">5</p>
                </div>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 dark:text-green-400 text-xl">📅</span>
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
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Peak Hours</p>
                  <p className="text-2xl font-bold">9-11 AM</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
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
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Rooms Used</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Weekly Schedule Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Weekly Schedule</CardTitle>
            <CardDescription>
              Click on any empty slot to schedule a new class
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="min-w-[800px]">
                {/* Header */}
                <div className="grid grid-cols-6 gap-2 mb-4">
                  <div className="font-semibold text-center p-2">Time</div>
                  {days.map(day => (
                    <div key={day} className="font-semibold text-center p-2">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Schedule Grid */}
                {timeSlots.map(time => (
                  <div key={time} className="grid grid-cols-6 gap-2 mb-2">
                    <div className="text-sm text-muted-foreground text-center p-2 border rounded">
                      {time}
                    </div>
                    {days.map(day => {
                      const classInfo = getClassForSlot(day, time)
                      return (
                        <div
                          key={`${day}-${time}`}
                          className={`p-2 border rounded min-h-[80px] cursor-pointer transition-colors ${
                            classInfo 
                              ? 'bg-primary/10 border-primary/20 hover:bg-primary/20' 
                              : 'hover:bg-muted/50 border-dashed'
                          }`}
                          onClick={() => !classInfo && handleSlotClick(day, time)}
                        >
                          {classInfo ? (
                            <div className="space-y-1">
                              <div className="font-medium text-sm">{classInfo.course}</div>
                              <div className="text-xs text-muted-foreground">{classInfo.teacher}</div>
                              <div className="flex items-center justify-between">
                                <Badge variant="outline" className="text-xs">
                                  {classInfo.room}
                                </Badge>
                                <div className="flex items-center text-xs text-muted-foreground">
                                  <Users className="w-3 h-3 mr-1" />
                                  {classInfo.students}
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center h-full text-muted-foreground">
                              <Plus className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Room Utilization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Room Utilization</CardTitle>
            <CardDescription>Overview of room usage throughout the week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {['Room 101', 'Room 102', 'Lab 201', 'Lab 301'].map((room, index) => (
                <div key={room} className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{room}</h4>
                    <Badge variant="outline">
                      {Math.floor(Math.random() * 20) + 10} hrs/week
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Utilization: {Math.floor(Math.random() * 30) + 60}%
                  </div>
                  <div className="mt-2 w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${Math.floor(Math.random() * 30) + 60}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

