import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Users, 
  BookOpen, 
  Calendar, 
  MessageSquare, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  GraduationCap,
  UserCheck,
  BarChart3,
  Bell,
  FileText,
  Upload
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const menuItems = {
  admin: [
    { icon: Home, label: 'Dashboard', path: '/admin' },
    { icon: Users, label: 'Students', path: '/admin/students' },
    { icon: GraduationCap, label: 'Teachers', path: '/admin/teachers' },
    { icon: BookOpen, label: 'Courses', path: '/admin/courses' },
    { icon: Calendar, label: 'Schedule', path: '/admin/schedule' },
    { icon: UserCheck, label: 'Attendance', path: '/admin/attendance' },
    { icon: BarChart3, label: 'Reports', path: '/admin/reports' },
    { icon: Bell, label: 'Announcements', path: '/admin/announcements' },
    { icon: MessageSquare, label: 'Messages', path: '/admin/messages' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' }
  ],
  teacher: [
    { icon: Home, label: 'Dashboard', path: '/teacher' },
    { icon: BookOpen, label: 'My Courses', path: '/teacher/courses' },
    { icon: UserCheck, label: 'Attendance', path: '/teacher/attendance' },
    { icon: FileText, label: 'Gradebook', path: '/teacher/gradebook' },
    { icon: BarChart3, label: 'Performance', path: '/teacher/performance' },
    { icon: Upload, label: 'Resources', path: '/teacher/resources' },
    { icon: MessageSquare, label: 'Messages', path: '/teacher/messages' },
    { icon: Settings, label: 'Settings', path: '/teacher/settings' }
  ],
  student: [
    { icon: Home, label: 'Dashboard', path: '/student' },
    { icon: BookOpen, label: 'My Courses', path: '/student/courses' },
    { icon: FileText, label: 'Assignments', path: '/student/assignments' },
    { icon: UserCheck, label: 'Attendance', path: '/student/attendance' },
    { icon: BarChart3, label: 'Grades', path: '/student/grades' },
    { icon: Upload, label: 'Resources', path: '/student/resources' },
    { icon: MessageSquare, label: 'Messages', path: '/student/messages' },
    { icon: Settings, label: 'Settings', path: '/student/settings' }
  ]
}

export function Sidebar({ userRole = 'admin', className }) {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const items = menuItems[userRole] || menuItems.admin

  return (
    <div className={cn(
      "flex flex-col h-full bg-card border-r transition-all duration-300",
      collapsed ? "w-16" : "w-64",
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <img src="/logo.png" alt="" width={150}/>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                "hover:bg-accent hover:text-accent-foreground",
                isActive && "bg-primary text-primary-foreground hover:bg-primary/90",
                collapsed && "justify-center"
              )}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t">
          <div className="text-xs text-muted-foreground text-center">
            © 2024 EduManage
          </div>
        </div>
      )}
    </div>
  )
}

export default Sidebar

