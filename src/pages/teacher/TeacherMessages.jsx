import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Search, Plus, Reply, Forward, Archive, Star, Paperclip } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { mockMessages, getInitials } from '@/lib/utils'

const teacherMessages = [
  {
    id: 1,
    from: 'Alice Johnson',
    subject: 'Question about Assignment 3',
    content: 'Hi Professor, I have a question about the third assignment. Could you please clarify the requirements for the calculus problem in section 2? I\'m having trouble understanding the approach needed.',
    timestamp: '2 hours ago',
    unread: true,
    starred: false,
    type: 'student',
    course: 'MATH301'
  },
  {
    id: 2,
    from: 'Bob Smith',
    subject: 'Request for Grade Review',
    content: 'Dear Professor, I would like to request a review of my midterm exam grade. I believe there might have been an error in the grading of question 4. Could we schedule a meeting to discuss this?',
    timestamp: '4 hours ago',
    unread: true,
    starred: true,
    type: 'student',
    course: 'MATH201'
  },
  {
    id: 3,
    from: 'Carol Davis',
    subject: 'Thank you for the help',
    content: 'Thank you so much for taking the time to explain the statistical concepts after class yesterday. Your explanation really helped me understand the material better.',
    timestamp: '1 day ago',
    unread: false,
    starred: false,
    type: 'student',
    course: 'MATH250'
  },
  {
    id: 4,
    from: 'Admin Office',
    subject: 'Faculty Meeting Reminder',
    content: 'This is a reminder about the faculty meeting scheduled for tomorrow at 3:00 PM in the conference room. Please review the attached agenda.',
    timestamp: '1 day ago',
    unread: false,
    starred: false,
    type: 'admin',
    course: null
  },
  {
    id: 5,
    from: 'David Wilson',
    subject: 'Absence Notification',
    content: 'Professor, I will be absent from tomorrow\'s class due to a medical appointment. Could you please let me know if there will be any important announcements or materials covered?',
    timestamp: '2 days ago',
    unread: false,
    starred: false,
    type: 'student',
    course: 'MATH301'
  }
]

export default function TeacherMessages() {
  const [messages, setMessages] = useState(teacherMessages)
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [isComposeOpen, setIsComposeOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [newMessage, setNewMessage] = useState({
    to: '',
    subject: '',
    content: ''
  })

  const handleSendMessage = () => {
    const message = {
      id: messages.length + 1,
      from: 'You',
      subject: newMessage.subject,
      content: newMessage.content,
      timestamp: 'Just now',
      unread: false,
      starred: false,
      type: 'sent'
    }
    setMessages([message, ...messages])
    setNewMessage({ to: '', subject: '', content: '' })
    setIsComposeOpen(false)
  }

  const handleMarkAsRead = (messageId) => {
    setMessages(messages.map(msg => 
      msg.id === messageId ? { ...msg, unread: false } : msg
    ))
  }

  const handleStarMessage = (messageId) => {
    setMessages(messages.map(msg => 
      msg.id === messageId ? { ...msg, starred: !msg.starred } : msg
    ))
  }

  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.subject.toLowerCase().includes(searchTerm.toLowerCase())
    
    switch (activeTab) {
      case 'unread':
        return matchesSearch && message.unread
      case 'starred':
        return matchesSearch && message.starred
      case 'students':
        return matchesSearch && message.type === 'student'
      case 'admin':
        return matchesSearch && message.type === 'admin'
      default:
        return matchesSearch
    }
  })

  const unreadCount = messages.filter(msg => msg.unread).length
  const starredCount = messages.filter(msg => msg.starred).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Messages</h1>
          <p className="text-muted-foreground">Communicate with students and colleagues</p>
        </div>
        <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Compose
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Compose Message</DialogTitle>
              <DialogDescription>
                Send a message to students or colleagues.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="to">To</Label>
                <Input
                  id="to"
                  value={newMessage.to}
                  onChange={(e) => setNewMessage({ ...newMessage, to: e.target.value })}
                  placeholder="Enter recipient email or select from contacts"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={newMessage.subject}
                  onChange={(e) => setNewMessage({ ...newMessage, subject: e.target.value })}
                  placeholder="Enter message subject"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="content">Message</Label>
                <textarea
                  id="content"
                  rows={8}
                  value={newMessage.content}
                  onChange={(e) => setNewMessage({ ...newMessage, content: e.target.value })}
                  placeholder="Type your message here..."
                  className="w-full p-3 border border-input rounded-md bg-background resize-none focus:outline-none focus:ring-1 focus:ring-ring"
                />
              </div>

              <div className="flex items-center justify-between">
                <Button variant="outline" size="sm">
                  <Paperclip className="w-4 h-4 mr-2" />
                  Attach File
                </Button>
                <div className="flex space-x-2">
                  <Button variant="outline" onClick={() => setIsComposeOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSendMessage}>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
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
                  <p className="text-sm text-muted-foreground">Total Messages</p>
                  <p className="text-2xl font-bold">{messages.length}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 text-lg">💬</span>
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
                  <p className="text-sm text-muted-foreground">Unread</p>
                  <p className="text-2xl font-bold">{unreadCount}</p>
                </div>
                <div className="w-10 h-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                  <span className="text-red-600 dark:text-red-400 text-lg">🔴</span>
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
                  <p className="text-sm text-muted-foreground">Starred</p>
                  <p className="text-2xl font-bold">{starredCount}</p>
                </div>
                <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                  <Star className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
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
                  <p className="text-sm text-muted-foreground">Student Messages</p>
                  <p className="text-2xl font-bold">{messages.filter(m => m.type === 'student').length}</p>
                </div>
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 dark:text-green-400 text-lg">🎓</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="lg:col-span-1"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Inbox</CardTitle>
                <Badge variant="secondary">{unreadCount} unread</Badge>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search messages..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-5 mb-4 mx-4">
                  <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
                  <TabsTrigger value="unread" className="text-xs">Unread</TabsTrigger>
                  <TabsTrigger value="starred" className="text-xs">Starred</TabsTrigger>
                  <TabsTrigger value="students" className="text-xs">Students</TabsTrigger>
                  <TabsTrigger value="admin" className="text-xs">Admin</TabsTrigger>
                </TabsList>
                
                <div className="space-y-1">
                  {filteredMessages.map((message, index) => (
                    <div
                      key={message.id}
                      className={`p-4 cursor-pointer hover:bg-muted/50 transition-colors border-b ${
                        selectedMessage?.id === message.id ? 'bg-muted' : ''
                      }`}
                      onClick={() => {
                        setSelectedMessage(message)
                        if (message.unread) {
                          handleMarkAsRead(message.id)
                        }
                      }}
                    >
                      <div className="flex items-start space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="text-xs">
                            {getInitials(message.from)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className={`text-sm font-medium truncate ${
                              message.unread ? 'text-foreground' : 'text-muted-foreground'
                            }`}>
                              {message.from}
                            </p>
                            <div className="flex items-center space-x-1">
                              {message.starred && (
                                <Star className="w-3 h-3 text-yellow-500 fill-current" />
                              )}
                              {message.unread && (
                                <div className="w-2 h-2 bg-primary rounded-full" />
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground truncate mb-1">
                            {message.subject}
                          </p>
                          <div className="flex items-center justify-between">
                            <p className="text-xs text-muted-foreground">
                              {message.timestamp}
                            </p>
                            {message.course && (
                              <Badge variant="outline" className="text-xs">
                                {message.course}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>

        {/* Message Detail */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="lg:col-span-2"
        >
          <Card className="h-full">
            {selectedMessage ? (
              <>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback>
                          {getInitials(selectedMessage.from)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{selectedMessage.from}</CardTitle>
                        <CardDescription>{selectedMessage.timestamp}</CardDescription>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleStarMessage(selectedMessage.id)}
                      >
                        <Star className={`w-4 h-4 ${
                          selectedMessage.starred ? 'text-yellow-500 fill-current' : ''
                        }`} />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Reply className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Forward className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Archive className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="pt-2">
                    <h3 className="font-semibold">{selectedMessage.subject}</h3>
                    {selectedMessage.course && (
                      <Badge variant="outline" className="mt-2">
                        {selectedMessage.course}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none mb-6">
                    <p className="whitespace-pre-wrap">{selectedMessage.content}</p>
                  </div>
                  
                  <div className="border-t pt-6">
                    <h4 className="font-medium mb-3">Reply</h4>
                    <div className="space-y-4">
                      <textarea
                        rows={6}
                        placeholder="Type your reply..."
                        className="w-full p-3 border border-input rounded-md bg-background resize-none focus:outline-none focus:ring-1 focus:ring-ring"
                      />
                      <div className="flex items-center justify-between">
                        <Button variant="outline" size="sm">
                          <Paperclip className="w-4 h-4 mr-2" />
                          Attach File
                        </Button>
                        <div className="flex space-x-2">
                          <Button variant="outline">
                            Save Draft
                          </Button>
                          <Button>
                            <Send className="w-4 h-4 mr-2" />
                            Send Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </>
            ) : (
              <CardContent className="flex items-center justify-center h-full">
                <div className="text-center text-muted-foreground">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">💬</span>
                  </div>
                  <p>Select a message to view its content</p>
                </div>
              </CardContent>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common messaging tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <span className="text-2xl">📢</span>
                <span className="text-sm">Announce to Class</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <span className="text-2xl">👥</span>
                <span className="text-sm">Message All Students</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <span className="text-2xl">📝</span>
                <span className="text-sm">Assignment Reminder</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <span className="text-2xl">📅</span>
                <span className="text-sm">Schedule Meeting</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

