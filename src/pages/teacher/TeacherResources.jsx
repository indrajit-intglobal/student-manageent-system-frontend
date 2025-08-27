import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, File, Folder, Download, Eye, Edit, Trash2, Plus, Search, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

const courses = [
  { id: 1, name: 'Advanced Mathematics', code: 'MATH301' },
  { id: 2, name: 'Calculus I', code: 'MATH201' },
  { id: 3, name: 'Statistics', code: 'MATH250' }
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
    size: '2.4 MB',
    uploadDate: '2024-11-20',
    downloads: 45,
    format: 'PDF',
    description: 'Introduction to calculus concepts and basic derivatives'
  },
  {
    id: 2,
    name: 'Assignment 3 - Integration Problems',
    type: 'assignment',
    course: 'MATH301',
    size: '1.2 MB',
    uploadDate: '2024-11-18',
    downloads: 38,
    format: 'PDF',
    description: 'Practice problems for integration techniques'
  },
  {
    id: 3,
    name: 'Statistics Overview Presentation',
    type: 'presentation',
    course: 'MATH250',
    size: '5.8 MB',
    uploadDate: '2024-11-15',
    downloads: 32,
    format: 'PPTX',
    description: 'Comprehensive overview of statistical methods'
  },
  {
    id: 4,
    name: 'Linear Algebra Video Tutorial',
    type: 'video',
    course: 'MATH201',
    size: '125 MB',
    uploadDate: '2024-11-12',
    downloads: 67,
    format: 'MP4',
    description: 'Step-by-step guide to matrix operations'
  },
  {
    id: 5,
    name: 'Formula Reference Sheet',
    type: 'document',
    course: 'MATH301',
    size: '0.8 MB',
    uploadDate: '2024-11-10',
    downloads: 89,
    format: 'PDF',
    description: 'Quick reference for important mathematical formulas'
  }
]

export default function TeacherResources() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0])
  const [resources, setResources] = useState(mockResources)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [newResource, setNewResource] = useState({
    name: '',
    type: 'lecture',
    description: '',
    course: selectedCourse.code
  })

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === 'all' || resource.type === selectedType
    const matchesCourse = resource.course === selectedCourse.code
    return matchesSearch && matchesType && matchesCourse
  })

  const handleUpload = () => {
    const resource = {
      id: resources.length + 1,
      ...newResource,
      size: '1.5 MB', // Mock size
      uploadDate: new Date().toISOString().split('T')[0],
      downloads: 0,
      format: 'PDF' // Mock format
    }
    setResources([resource, ...resources])
    setNewResource({ name: '', type: 'lecture', description: '', course: selectedCourse.code })
    setIsUploadOpen(false)
  }

  const handleDelete = (resourceId) => {
    setResources(resources.filter(r => r.id !== resourceId))
  }

  const getTypeInfo = (type) => {
    return resourceTypes.find(t => t.type === type) || resourceTypes[resourceTypes.length - 1]
  }

  const getFileIcon = (format) => {
    switch (format.toLowerCase()) {
      case 'pdf': return '📄'
      case 'pptx': case 'ppt': return '📊'
      case 'docx': case 'doc': return '📝'
      case 'mp4': case 'avi': case 'mov': return '🎥'
      case 'jpg': case 'png': case 'gif': return '🖼️'
      default: return '📁'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Course Resources</h1>
          <p className="text-muted-foreground">Upload and manage learning materials for your students</p>
        </div>
        <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="w-4 h-4 mr-2" />
              Upload Resource
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload New Resource</DialogTitle>
              <DialogDescription>
                Add a new learning resource for your students.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Resource Name</Label>
                <Input
                  id="name"
                  value={newResource.name}
                  onChange={(e) => setNewResource({ ...newResource, name: e.target.value })}
                  placeholder="Enter resource name"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Resource Type</Label>
                  <select
                    id="type"
                    value={newResource.type}
                    onChange={(e) => setNewResource({ ...newResource, type: e.target.value })}
                    className="w-full p-2 border border-input rounded-md bg-background"
                  >
                    {resourceTypes.map(type => (
                      <option key={type.type} value={type.type}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="course">Course</Label>
                  <select
                    id="course"
                    value={newResource.course}
                    onChange={(e) => setNewResource({ ...newResource, course: e.target.value })}
                    className="w-full p-2 border border-input rounded-md bg-background"
                  >
                    {courses.map(course => (
                      <option key={course.code} value={course.code}>
                        {course.name} ({course.code})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <textarea
                  id="description"
                  rows={3}
                  value={newResource.description}
                  onChange={(e) => setNewResource({ ...newResource, description: e.target.value })}
                  placeholder="Enter resource description"
                  className="w-full p-2 border border-input rounded-md bg-background resize-none focus:outline-none focus:ring-1 focus:ring-ring"
                />
              </div>

              <div className="space-y-2">
                <Label>File Upload</Label>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-2">Drag and drop your file here, or click to browse</p>
                  <Button variant="outline" size="sm">
                    Choose File
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    Supported formats: PDF, DOCX, PPTX, MP4, JPG, PNG (Max 100MB)
                  </p>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleUpload}>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Resource
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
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
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Resources</p>
                  <p className="text-2xl font-bold">
                    {resources.filter(r => r.course === selectedCourse.code).length}
                  </p>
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
                  <p className="text-2xl font-bold">
                    {resources
                      .filter(r => r.course === selectedCourse.code)
                      .reduce((sum, r) => sum + r.downloads, 0)
                    }
                  </p>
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
                  <p className="text-sm text-muted-foreground">Most Popular</p>
                  <p className="text-lg font-bold">Formula Sheet</p>
                </div>
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600 dark:text-purple-400 text-lg">⭐</span>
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
                  <p className="text-sm text-muted-foreground">Storage Used</p>
                  <p className="text-2xl font-bold">135 MB</p>
                </div>
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                  <Folder className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Resource Type Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Resource Categories</CardTitle>
            <CardDescription>Browse resources by type</CardDescription>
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
                  <div className="text-sm text-muted-foreground">
                    {resources.filter(r => r.course === selectedCourse.code).length}
                  </div>
                </div>
              </div>
              {resourceTypes.map((type) => {
                const count = resources.filter(r => r.type === type.type && r.course === selectedCourse.code).length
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
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{selectedCourse.name} Resources</CardTitle>
                <CardDescription>
                  {selectedType === 'all' ? 'All resources' : getTypeInfo(selectedType).label} for this course
                </CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search resources..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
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
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                        <span className="text-xl">{getFileIcon(resource.format)}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium">{resource.name}</h4>
                          <Badge className={typeInfo.color}>
                            {typeInfo.label}
                          </Badge>
                          <Badge variant="outline">{resource.format}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{resource.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span>Size: {resource.size}</span>
                          <span>Uploaded: {resource.uploadDate}</span>
                          <span>Downloads: {resource.downloads}</span>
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
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-destructive"
                            onClick={() => handleDelete(resource.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Upload */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Upload</CardTitle>
            <CardDescription>Drag and drop files here for quick upload</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center">
              <Upload className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">Drop files here to upload</h3>
              <p className="text-muted-foreground mb-4">
                Or click the button below to select files from your computer
              </p>
              <Button onClick={() => setIsUploadOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Select Files
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

