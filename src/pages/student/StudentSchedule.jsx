import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, User, ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'

const timeSlots = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
]

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

const courses = [
  {
    id: 1,
    name: 'Advanced Mathematics',
    code: 'MATH301',
    instructor: 'Dr. Sarah Smith',
    room: 'Room 101',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    schedule: [
      { day: 'Monday', startTime: '9:00 AM', endTime: '10:30 AM' },
      { day: 'Wednesday', startTime: '9:00 AM', endTime: '10:30 AM' },
      { day: 'Friday', startTime: '9:00 AM', endTime: '10:30 AM' }
    ]
  },
  {
    id: 2,
    name: 'Physics I',
    code: 'PHYS101',
    instructor: 'Prof. Michael Johnson',
    room: 'Lab 201',
    color: 'bg-green-100 text-green-800 border-green-200',
    schedule: [
      { day: 'Tuesday', startTime: '10:00 AM', endTime: '11:30 AM' },
      { day: 'Thursday', startTime: '10:00 AM', endTime: '11:30 AM' }
    ]
  },
  {
    id: 3,
    name: 'Chemistry',
    code: 'CHEM201',
    instructor: 'Dr. Emily Davis',
    room: 'Lab 301',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    schedule: [
      { day: 'Monday', startTime: '2:00 PM', endTime: '3:30 PM' },
      { day: 'Wednesday', startTime: '2:00 PM', endTime: '3:30 PM' }
    ]
  },
  {
    id: 4,
    name: 'Biology',
    code: 'BIOL101',
    instructor: 'Dr. Robert Wilson',
    room: 'Room 205',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    schedule: [
      { day: 'Wednesday', startTime: '11:00 AM', endTime: '12:30 PM' },
      { day: 'Friday', startTime: '11:00 AM', endTime: '12:30 PM' }
    ]
  }
]

const upcomingEvents = [
  {
    id: 1,
    title: 'Math Midterm Exam',
    course: 'MATH301',
    date: '2024-12-05',
    time: '9:00 AM - 11:00 AM',
    location: 'Room 101',
    type: 'exam'
  },
  {
    id: 2,
    title: 'Physics Lab Session',
    course: 'PHYS101',
    date: '2024-11-28',
    time: '10:00 AM - 1:00 PM',
    location: 'Lab 201',
    type: 'lab'
  },
  {
    id: 3,
    title: 'Chemistry Quiz',
    course: 'CHEM201',
    date: '2024-11-30',
    time: '2:00 PM - 3:00 PM',
    location: 'Lab 301',
    type: 'quiz'
  },
  {
    id: 4,
    title: 'Biology Field Trip',
    course: 'BIOL101',
    date: '2024-12-08',
    time: '9:00 AM - 5:00 PM',
    location: 'Natural History Museum',
    type: 'field-trip'
  }
]

const personalEvents = [
  {
    id: 1,
    title: 'Study Group - Math',
    date: '2024-11-27',
    time: '3:00 PM - 5:00 PM',
    location: 'Library Room 204',
    type: 'study'
  },
  {
    id: 2,
    title: 'Office Hours - Physics',
    date: '2024-11-29',
    time: '1:00 PM - 2:00 PM',
    location: 'Prof. Johnson\'s Office',
    type: 'office-hours'
  }
]

export default function StudentSchedule() {
  const [currentWeek, setCurrentWeek] = useState(new Date())
  const [selectedView, setSelectedView] = useState('week')

  const getWeekDates = (date) => {
    const week = []
    const startOfWeek = new Date(date)
    const day = startOfWeek.getDay()
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1) // Adjust when day is Sunday
    startOfWeek.setDate(diff)

    for (let i = 0; i < 5; i++) {
      const day = new Date(startOfWeek)
      day.setDate(startOfWeek.getDate() + i)
      week.push(day)
    }
    return week
  }

  const weekDates = getWeekDates(currentWeek)

  const navigateWeek = (direction) => {
    const newDate = new Date(currentWeek)
    newDate.setDate(currentWeek.getDate() + (direction * 7))
    setCurrentWeek(newDate)
  }

  const getTimeSlotIndex = (time) => {
    return timeSlots.findIndex(slot => slot === time)
  }

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'exam': return 'bg-red-100 text-red-800 border-red-200'
      case 'quiz': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'lab': return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'field-trip': return 'bg-green-100 text-green-800 border-green-200'
      case 'study': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'office-hours': return 'bg-orange-100 text-orange-800 border-orange-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getTodaysClasses = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
    const todaysClasses = []
    
    courses.forEach(course => {
      course.schedule.forEach(schedule => {
        if (schedule.day === today) {
          todaysClasses.push({
            ...course,
            startTime: schedule.startTime,
            endTime: schedule.endTime
          })
        }
      })
    })
    
    return todaysClasses.sort((a, b) => {
      const timeA = new Date(`1970/01/01 ${a.startTime}`)
      const timeB = new Date(`1970/01/01 ${b.startTime}`)
      return timeA - timeB
    })
  }

  const todaysClasses = getTodaysClasses()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Schedule</h1>
          <p className="text-muted-foreground">View your classes, exams, and important events</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={selectedView === 'week' ? 'default' : 'outline'}
            onClick={() => setSelectedView('week')}
          >
            Week View
          </Button>
          <Button
            variant={selectedView === 'agenda' ? 'default' : 'outline'}
            onClick={() => setSelectedView('agenda')}
          >
            Agenda
          </Button>
        </div>
      </div>

      {/* Today's Classes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Today's Classes</span>
              <Badge variant="secondary">{todaysClasses.length} classes</Badge>
            </CardTitle>
            <CardDescription>
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {todaysClasses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {todaysClasses.map((classItem, index) => (
                  <motion.div
                    key={`${classItem.id}-${index}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`p-4 border rounded-lg ${classItem.color}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold">{classItem.name}</h4>
                      <Badge variant="outline" className="text-xs">
                        {classItem.code}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{classItem.startTime} - {classItem.endTime}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{classItem.room}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>{classItem.instructor}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <Calendar className="w-12 h-12 mx-auto mb-4" />
                <p>No classes scheduled for today</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {selectedView === 'week' ? (
        /* Weekly Schedule Grid */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Weekly Schedule</CardTitle>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => navigateWeek(-1)}>
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <span className="text-sm font-medium">
                    {weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {' '}
                    {weekDates[4].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                  <Button variant="outline" size="sm" onClick={() => navigateWeek(1)}>
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="grid grid-cols-6 gap-1 min-w-[800px]">
                  {/* Header Row */}
                  <div className="p-2 font-medium text-center">Time</div>
                  {daysOfWeek.map((day, index) => (
                    <div key={day} className="p-2 font-medium text-center">
                      <div>{day}</div>
                      <div className="text-sm text-muted-foreground">
                        {weekDates[index].getDate()}
                      </div>
                    </div>
                  ))}

                  {/* Time Slots */}
                  {timeSlots.map((time, timeIndex) => (
                    <React.Fragment key={time}>
                      <div className="p-2 text-sm text-muted-foreground text-center border-t">
                        {time}
                      </div>
                      {daysOfWeek.map((day) => {
                        const dayClasses = courses.filter(course =>
                          course.schedule.some(schedule => 
                            schedule.day === day && 
                            getTimeSlotIndex(schedule.startTime) === timeIndex
                          )
                        )

                        return (
                          <div key={`${day}-${time}`} className="p-1 border-t min-h-[60px]">
                            {dayClasses.map(course => {
                              const schedule = course.schedule.find(s => s.day === day)
                              return (
                                <div
                                  key={course.id}
                                  className={`p-2 rounded text-xs ${course.color} mb-1`}
                                >
                                  <div className="font-medium">{course.code}</div>
                                  <div className="truncate">{course.name}</div>
                                  <div className="flex items-center space-x-1 mt-1">
                                    <MapPin className="w-3 h-3" />
                                    <span>{course.room}</span>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        )
                      })}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        /* Agenda View */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Important dates and deadlines</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`p-4 border rounded-lg ${getEventTypeColor(event.type)}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold">{event.title}</h4>
                    <Badge variant="outline" className="text-xs">
                      {event.type.replace('-', ' ')}
                    </Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          {/* Personal Events */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Events</CardTitle>
              <CardDescription>Your personal schedule and appointments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {personalEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`p-4 border rounded-lg ${getEventTypeColor(event.type)}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold">{event.title}</h4>
                    <Badge variant="outline" className="text-xs">
                      {event.type.replace('-', ' ')}
                    </Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              <Button variant="outline" className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Personal Event
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Course Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Course Legend</CardTitle>
            <CardDescription>Color coding for your courses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`p-3 border rounded-lg ${course.color}`}
                >
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="text-xs">
                        {getInitials(course.instructor)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-medium text-sm">{course.name}</h4>
                      <p className="text-xs opacity-75">{course.code} • {course.instructor}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

