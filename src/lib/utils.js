import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Mock data for the application
export const mockUsers = {
  admin: {
    id: 1,
    name: "John Admin",
    email: "admin@school.edu",
    role: "admin",
    avatar: "/api/placeholder/40/40"
  },
  teacher: {
    id: 2,
    name: "Sarah Teacher",
    email: "teacher@school.edu",
    role: "teacher",
    avatar: "/api/placeholder/40/40"
  },
  student: {
    id: 3,
    name: "Mike Student",
    email: "student@school.edu",
    role: "student",
    avatar: "/api/placeholder/40/40"
  }
}

export const mockStudents = [
  { id: 1, name: "Alice Johnson", email: "alice@school.edu", grade: "A", attendance: 95, course: "Mathematics" },
  { id: 2, name: "Bob Smith", email: "bob@school.edu", grade: "B+", attendance: 88, course: "Physics" },
  { id: 3, name: "Carol Davis", email: "carol@school.edu", grade: "A-", attendance: 92, course: "Chemistry" },
  { id: 4, name: "David Wilson", email: "david@school.edu", grade: "B", attendance: 85, course: "Biology" },
  { id: 5, name: "Emma Brown", email: "emma@school.edu", grade: "A+", attendance: 98, course: "Mathematics" }
]

export const mockTeachers = [
  { id: 1, name: "Dr. Smith", email: "smith@school.edu", subject: "Mathematics", students: 45 },
  { id: 2, name: "Prof. Johnson", email: "johnson@school.edu", subject: "Physics", students: 38 },
  { id: 3, name: "Ms. Davis", email: "davis@school.edu", subject: "Chemistry", students: 42 },
  { id: 4, name: "Mr. Wilson", email: "wilson@school.edu", subject: "Biology", students: 40 }
]

export const mockCourses = [
  { id: 1, name: "Advanced Mathematics", teacher: "Dr. Smith", students: 45, schedule: "Mon, Wed, Fri 9:00 AM" },
  { id: 2, name: "Physics 101", teacher: "Prof. Johnson", students: 38, schedule: "Tue, Thu 10:30 AM" },
  { id: 3, name: "Organic Chemistry", teacher: "Ms. Davis", students: 42, schedule: "Mon, Wed 2:00 PM" },
  { id: 4, name: "Biology Fundamentals", teacher: "Mr. Wilson", students: 40, schedule: "Tue, Thu, Fri 11:00 AM" }
]

export const mockAnnouncements = [
  { id: 1, title: "Semester Exam Schedule", content: "Final exams will begin on December 15th", date: "2024-11-20", priority: "high" },
  { id: 2, title: "Holiday Break", content: "Winter break starts December 22nd", date: "2024-11-18", priority: "medium" },
  { id: 3, title: "New Library Hours", content: "Library will be open until 10 PM starting next week", date: "2024-11-15", priority: "low" }
]

export const mockMessages = [
  { id: 1, from: "Dr. Smith", content: "Please review the assignment guidelines", timestamp: "2024-11-20 10:30 AM", unread: true },
  { id: 2, from: "Admin Office", content: "Your grade report is ready", timestamp: "2024-11-19 2:15 PM", unread: false },
  { id: 3, from: "Prof. Johnson", content: "Lab session moved to Thursday", timestamp: "2024-11-18 4:45 PM", unread: true }
]

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export const getInitials = (name) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase()
}

