import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Search, Plus, Reply, Star, Paperclip, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getInitials } from '@/lib/utils'

const studentMessages = [
  {
    id: 1,
    from: 'Dr. Sarah Smith',
    fromType: 'instructor',
    subject: 'Assignment 5 Feedback',
    content: 'Great work on your calculus assignment! Your approach to the integration problems was excellent. I particularly liked your step-by-step explanations. Keep up the good work!',
    timestamp: '2 hours ago',
    unread: true,
    starred: false,
    course: 'MATH301'
  },
  {
    id: 2,
    from: 'Prof. Michael Johnson',
    fromType: 'instructor',
    subject: 'Lab Report Submission Reminder',
    content: 'This is a friendly reminder that your physics lab report is due tomorrow at 11:59 PM. Please make sure to include all required sections and data analysis.',
    timestamp: '4 hours ago',
    unread: true,
    starred: true,
    course: 'PHYS101'
  },
  {
    id: 3,
    from: 'Academic Advisor',
    fromType: 'admin',
    subject: 'Course Registration for Spring Semester',
    content: 'Course registration for the spring semester opens next week. Please schedule an appointment to discuss your course selection and academic progress.',
    timestamp: '1 day ago',
    unread: false,
    starred: false,
    course: null
  },
  {
    id: 4,
    from: 'Dr. Emily Davis',
    fromType: 'instructor',
    subject: 'Chemistry Quiz Results',
    content: 'Your quiz results are now available. You scored 28/30 on the organic chemistry quiz. Excellent work! The areas for improvement are noted in the detailed feedback.',
    timestamp: '2 days ago',
    unread: false,
    starred: false,
    course: 'CHEM201'
  },
  {
    id: 5,
    from: 'Study Group - Math',
    fromType: 'peer',
    subject: 'Study Session Tomorrow',
    content: 'Hey everyone! Don\'t forget about our study session tomorrow at 3 PM in the library. We\'ll be reviewing Chapter 8 and working on practice problems together.',
    timestamp: '3 days ago',
    unread: false,
    starred: true,
    course: 'MATH301'
  }
]

const quickReplies = [
  'Thank you for the feedback!',
  'I have a question about this.',
  'Could we schedule a meeting?',
  'I understand, thank you.',
  'I will submit it by the deadline.'
]

export default function StudentMessages() {
  const [messages, setMessages] = useState(studentMessages)
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [isComposeOpen, setIsComposeOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [newMessage, setNewMessage] = useState({
    to: '',
    subject: '',
    content: ''
  })
  const [replyContent, setReplyContent] = useState('')

  const handleSendMessage = () => {
    const message = {
      id: messages.length + 1,
      from: 'You',
      fromType: 'student',
      subject: newMessage.subject,
      content: newMessage.content,
      timestamp: 'Just now',
      unread: false,
      starred: false,
      course: null
    }
    setMessages([message, ...messages])
    setNewMessage({ to: '', subject: '', content: '' })
    setIsComposeOpen(false)
  }

  const handleSendReply = () => {
    if (replyContent.trim() && selectedMessage) {
      // In a real app, this would send the reply
      console.log('Sending reply:', replyContent)
      setReplyContent('')
    }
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
      case 'instructors':
        return matchesSearch && message.fromType === 'instructor'
      case 'admin':
        return matchesSearch && message.fromType === 'admin'
      default:
        return matchesSearch
    }
  })

  const unreadCount = messages.filter(msg => msg.unread).length
  const starredCount = messages.filter(msg => msg.starred).length

  const getFromTypeIcon = (type) => {
    switch (type) {
      case 'instructor': return '👨‍🏫'
      case 'admin': return '🏛️'
      case 'peer': return '👥'
      case 'student': return '🎓'
      default: return '💬'
    }
  }

  const getFromTypeColor = (type) => {
    switch (type) {
      case 'instructor': return 'bg-blue-100 text-blue-800'
      case 'admin': return 'bg-purple-100 text-purple-800'
      case 'peer': return 'bg-green-100 text-green-800'
      case 'student': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Messages</h1>
          <p className="text-muted-foreground">Communicate with instructors and classmates</p>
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
                Send a message to your instructors or classmates.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="to">To</Label>
                <select
                  id="to"
                  value={newMessage.to}
                  onChange={(e) => setNewMessage({ ...newMessage, to: e.target.value })}
                  className="w-full p-2 border border-input rounded-md bg-background"
                >
                  <option value="">Select recipient...</option>
                  <option value="dr-sarah-smith">Dr. Sarah Smith (MATH301)</option>
                  <option value="prof-michael-johnson">Prof. Michael Johnson (PHYS101)</option>
                  <option value="dr-emily-davis">Dr. Emily Davis (CHEM201)</option>
                  <option value="dr-robert-wilson">Dr. Robert Wilson (BIOL101)</option>
                  <option value="academic-advisor">Academic Advisor</option>
                </select>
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
                  <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400" />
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
                  <p className="text-sm text-muted-foreground">From Instructors</p>
                  <p className="text-2xl font-bold">{messages.filter(m => m.fromType === 'instructor').length}</p>
                </div>
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 dark:text-green-400 text-lg">👨‍🏫</span>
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
                  <TabsTrigger value="instructors" className="text-xs">Teachers</TabsTrigger>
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
                              <Badge className={`${getFromTypeColor(message.fromType)} text-xs`}>
                                {getFromTypeIcon(message.fromType)}
                              </Badge>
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
                      <Badge className={getFromTypeColor(selectedMessage.fromType)}>
                        {selectedMessage.fromType}
                      </Badge>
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
                      {/* Quick Replies */}
                      <div className="flex flex-wrap gap-2">
                        {quickReplies.map((reply, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => setReplyContent(reply)}
                          >
                            {reply}
                          </Button>
                        ))}
                      </div>
                      
                      <textarea
                        rows={6}
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        placeholder="Type your reply..."
                        className="w-full p-3 border border-input rounded-md bg-background resize-none focus:outline-none focus:ring-1 focus:ring-ring"
                      />
                      <div className="flex items-center justify-between">
                        <Button variant="outline" size="sm">
                          <Paperclip className="w-4 h-4 mr-2" />
                          Attach File
                        </Button>
                        <div className="flex space-x-2">
                          <Button variant="outline" onClick={() => setReplyContent('')}>
                            Clear
                          </Button>
                          <Button onClick={handleSendReply}>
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
                    <MessageSquare className="w-8 h-8" />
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
                <span className="text-2xl">👨‍🏫</span>
                <span className="text-sm">Message Instructor</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <span className="text-2xl">❓</span>
                <span className="text-sm">Ask Question</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <span className="text-2xl">📅</span>
                <span className="text-sm">Request Meeting</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <span className="text-2xl">📝</span>
                <span className="text-sm">Assignment Help</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

