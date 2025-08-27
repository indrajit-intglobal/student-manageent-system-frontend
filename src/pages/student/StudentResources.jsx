import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Eye, Search, Filter, BookOpen, File, Video, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const courses = [
  { id: 1, name: 'Advanced Mathematics', code: 'MATH301' },
  { id: 2, name: 'Physics I', code: 'PHYS101' },
  { id: 3, name: 'Chemistry', code: 'CHEM201' },
  { id: 4, name: 'Biology', code: 'BIOL101' }
]

const resourceTypes = [
  { type: 'lecture', label: 'Lecture Notes', icon: '📝', color: 'bg-blue-100 text-blue-800' },
  { type: 'assignment', label: 'Assignments', icon: '📋', color: 'bg-green-100 text-green-800' },
  { type: 'video', label: 'Videos', icon: '🎥', color: 'bg-purple-100 text-purple-800' },
  { type: 'document', label: 'Documents', icon: '📄', color: 'bg-orange-100 text-orange-800' },
  { type: 'presentation', label: 'Presentations', icon: '📊', color: 'bg-red-100 text-red-800' },
  { type: 'other', label: 'Other', icon: '📁', color: 'bg-gray-100 text-gray-800' }
]

const mockResources = [
  {
    id: 1,
    name: 'Calculus Fundamentals - Chapter 1',
    type: 'lecture',
    course: 'MATH301',
    courseName: 'Advanced Mathematics',
    size: '2.4 MB',
    uploadDate: '2024-11-20',
    downloads: 45,
    format: 'PDF',
    description: 'Introduction to calculus concepts and basic derivatives',
    instructor: 'Dr. Sarah Smith'
  },
  {
    id: 2,
    name: 'Assignment 3 - Integration Problems',
    type: 'assignment',
    course: 'MATH301',
    courseName: 'Advanced Mathematics',
    size: '1.2 MB',
    uploadDate: '2024-11-18',
    downloads: 38,
    format: 'PDF',
    description: 'Practice problems for integration techniques',
    instructor: 'Dr. Sarah Smith'
  },
  {
    id: 3,
    name: 'Physics Lab Manual - Mechanics',
    type: 'document',
    course: 'PHYS101',
    courseName: 'Physics I',
    size: '5.8 MB',
    uploadDate: '2024-11-15',
    downloads: 32,
    format: 'PDF',
    description: 'Complete lab manual for mechanics experiments',
    instructor: 'Prof. Michael Johnson'
  },
  {
    id: 4,
    name: 'Linear Algebra Video Tutorial',
    type: 'video',
    course: 'MATH301',
    courseName: 'Advanced Mathematics',
    size: '125 MB',
    uploadDate: '2024-11-12',
    downloads: 67,
    format: 'MP4',
    description: 'Step-by-step guide to matrix operations',
    instructor: 'Dr. Sarah Smith'
  },
  {
    id: 5,
    name: 'Chemistry Formula Reference Sheet',
    type: 'document',
    course: 'CHEM201',
    courseName: 'Chemistry',
    size: '0.8 MB',
    uploadDate: '2024-11-10',
    downloads: 89,
    format: 'PDF',
    description: 'Quick reference for important chemical formulas',
    instructor: 'Dr. Emily Davis'
  },
  {
    id: 6,
    name: 'Organic Chemistry Reactions Presentation',
    type: 'presentation',
    course: 'CHEM201',
    courseName: 'Chemistry',
    size: '15.2 MB',
    uploadDate: '2024-11-08',
    downloads: 54,
    format: 'PPTX',
    description: 'Comprehensive overview of organic reaction mechanisms',
    instructor: 'Dr. Emily Davis'
  },
  {
    id: 7,
    name: 'Biology Cell Structure Diagrams',
    type: 'document',
    course: 'BIOL101',
    courseName: 'Biology',
    size: '3.1 MB',
    uploadDate: '2024-11-05',
    downloads: 42,
    format: 'PDF',
    description: 'Detailed diagrams of cellular components and organelles',
    instructor: 'Dr. Robert Wilson'
  },
  {
    id: 8,
    name: 'Physics Problem Set Solutions',
    type: 'assignment',
    course: 'PHYS101',
    courseName: 'Physics I',
    size: '2.7 MB',
    uploadDate: '2024-11-03',
    downloads: 73,
    format: 'PDF',
    description: 'Detailed solutions to homework problems 1-20',
    instructor: 'Prof. Michael Johnson'
  }
]

export default function StudentResources() {
  const [selectedCourse, setSelectedCourse] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [resources] = useState(mockResources)

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCourse = selectedCourse === 'all' || resource.course === selectedCourse
    const matchesType = selectedType === 'all' || resource.type === selectedType
    return matchesSearch && matchesCourse && matchesType
  })

  const getTypeInfo = (type) => {
    return resourceTypes.find(t => t.type === type) || resourceTypes[resourceTypes.length - 1]
  }

  const getFileIcon = (format) => {
    switch (format.toLowerCase()) {
      case 'pdf': return <FileText className="w-5 h-5" />
      case 'pptx': case 'ppt': return <File className="w-5 h-5" />
      case 'docx': case 'doc': return <FileText className="w-5 h-5" />
      case 'mp4': case 'avi': case 'mov': return <Video className="w-5 h-5" />
      case 'jpg': case 'png': case 'gif': return <File className="w-5 h-5" />
      default: return <File className="w-5 h-5" />
    }
  }

  const getResourceStats = () => {
    const totalResources = resources.length
    const totalDownloads = resources.reduce((sum, r) => sum + r.downloads, 0)
    const recentResources = resources.filter(r => {
      const uploadDate = new Date(r.uploadDate)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return uploadDate >= weekAgo
    }).length

    return { totalResources, totalDownloads, recentResources }
  }

  const stats = getResourceStats()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Course Resources</h1>
          <p className="text-muted-foreground">Access learning materials and course content</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center space-x-1">
            <BookOpen className="w-4 h-4" />
            <span>{filteredResources.length} Resources</span>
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
                  <p className="text-sm text-muted-foreground">Total Resources</p>
                  <p className="text-2xl font-bold">{stats.totalResources}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <File className="w-5 h-5 text-blue-600 dark:text-blue-400" />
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
                  <p className="text-sm text-muted-foreground">Total Downloads</p>
                  <p className="text-2xl font-bold">{stats.totalDownloads}</p>
                </div>
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <Download className="w-5 h-5 text-green-600 dark:text-green-400" />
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
                  <p className="text-sm text-muted-foreground">New This Week</p>
                  <p className="text-2xl font-bold">{stats.recentResources}</p>
                </div>
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600 dark:text-purple-400 text-lg">🆕</span>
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
                  <p className="text-sm text-muted-foreground">Most Popular</p>
                  <p className="text-lg font-bold">Formula Sheet</p>
                </div>
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                  <span className="text-orange-600 dark:text-orange-400 text-lg">⭐</span>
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
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="p-2 border border-input rounded-md bg-background text-sm"
              >
                <option value="all">All Courses</option>
                {courses.map(course => (
                  <option key={course.code} value={course.code}>
                    {course.name}
                  </option>
                ))}
              </select>

              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="p-2 border border-input rounded-md bg-background text-sm"
              >
                <option value="all">All Types</option>
                {resourceTypes.map(type => (
                  <option key={type.type} value={type.type}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Resource Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Browse by Category</CardTitle>
            <CardDescription>Quick access to different types of resources</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedType === 'all' ? 'bg-primary/10 border-primary' : 'hover:bg-muted/50'
                }`}
                onClick={() => setSelectedType('all')}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">📚</div>
                  <div className="font-medium">All Resources</div>
                  <div className="text-sm text-muted-foreground">{resources.length}</div>
                </div>
              </div>
              {resourceTypes.map((type) => {
                const count = resources.filter(r => r.type === type.type).length
                return (
                  <div
                    key={type.type}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedType === type.type ? 'bg-primary/10 border-primary' : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setSelectedType(type.type)}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">{type.icon}</div>
                      <div className="font-medium">{type.label}</div>
                      <div className="text-sm text-muted-foreground">{count}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Resources List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>
              {selectedCourse === 'all' ? 'All Resources' : 
               courses.find(c => c.code === selectedCourse)?.name + ' Resources'}
            </CardTitle>
            <CardDescription>
              {filteredResources.length} resources found
              {selectedType !== 'all' && ` • ${getTypeInfo(selectedType).label}`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="grid" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="grid">Grid View</TabsTrigger>
                <TabsTrigger value="list">List View</TabsTrigger>
              </TabsList>

              <TabsContent value="grid" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredResources.map((resource, index) => {
                    const typeInfo = getTypeInfo(resource.type)
                    return (
                      <motion.div
                        key={resource.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <Card className="hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex items-start space-x-3 mb-3">
                              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                                {getFileIcon(resource.format)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-sm mb-1 line-clamp-2">
                                  {resource.name}
                                </h4>
                                <div className="flex items-center space-x-2 mb-2">
                                  <Badge className={`${typeInfo.color} text-xs`}>
                                    {typeInfo.label}
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    {resource.format}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            
                            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                              {resource.description}
                            </p>
                            
                            <div className="space-y-2 text-xs text-muted-foreground mb-3">
                              <div className="flex justify-between">
                                <span>Course:</span>
                                <span className="font-medium">{resource.course}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Size:</span>
                                <span className="font-medium">{resource.size}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Downloads:</span>
                                <span className="font-medium">{resource.downloads}</span>
                              </div>
                            </div>
                            
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm" className="flex-1">
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </Button>
                              <Button size="sm" className="flex-1">
                                <Download className="w-4 h-4 mr-1" />
                                Download
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )
                  })}
                </div>
              </TabsContent>

              <TabsContent value="list" className="space-y-4">
                <div className="space-y-2">
                  {filteredResources.map((resource, index) => {
                    const typeInfo = getTypeInfo(resource.type)
                    return (
                      <motion.div
                        key={resource.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center space-x-4 flex-1">
                          <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                            {getFileIcon(resource.format)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className="font-medium">{resource.name}</h4>
                              <Badge className={`${typeInfo.color} text-xs`}>
                                {typeInfo.label}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {resource.format}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">
                              {resource.description}
                            </p>
                            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                              <span>{resource.courseName}</span>
                              <span>•</span>
                              <span>Size: {resource.size}</span>
                              <span>•</span>
                              <span>Downloads: {resource.downloads}</span>
                              <span>•</span>
                              <span>Uploaded: {resource.uploadDate}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Downloads */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recent Downloads</CardTitle>
            <CardDescription>Your recently accessed resources</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {resources.slice(0, 5).map((resource, index) => (
                <div key={resource.id} className="flex items-center space-x-3 p-2 hover:bg-muted/50 rounded-lg transition-colors">
                  <div className="w-8 h-8 bg-muted rounded flex items-center justify-center">
                    {getFileIcon(resource.format)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-medium text-sm truncate">{resource.name}</h5>
                    <p className="text-xs text-muted-foreground">{resource.courseName}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {resource.uploadDate}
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

