"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { Search, Download, Eye, FileText, Video, ImageIcon, File, Play } from "lucide-react"

export default function StudentMaterialsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const materials = [
    {
      id: 1,
      title: "Quadratic Equations - Chapter 4",
      type: "PDF",
      subject: "Mathematics",
      uploadedBy: "Mr. Rajesh Sharma",
      uploadDate: "2024-02-10",
      size: "2.5 MB",
      description: "Complete notes on quadratic equations with solved examples",
      downloaded: false,
    },
    {
      id: 2,
      title: "Motion and Force - Video Lecture",
      type: "Video",
      subject: "Physics",
      uploadedBy: "Dr. Priya Patel",
      uploadDate: "2024-02-08",
      size: "125 MB",
      description: "Detailed video explanation of motion in straight line and Newton's laws",
      downloaded: true,
    },
    {
      id: 3,
      title: "Organic Chemistry Notes",
      type: "PDF",
      subject: "Chemistry",
      uploadedBy: "Ms. Sarah Wilson",
      uploadDate: "2024-02-05",
      size: "4.2 MB",
      description: "Comprehensive notes on organic chemistry reactions and mechanisms",
      downloaded: true,
    },
    {
      id: 4,
      title: "Cell Structure Diagrams",
      type: "Image",
      subject: "Biology",
      uploadedBy: "Dr. Priya Patel",
      uploadDate: "2024-02-03",
      size: "1.8 MB",
      description: "Labeled diagrams of plant and animal cell structures",
      downloaded: false,
    },
    {
      id: 5,
      title: "English Grammar Worksheets",
      type: "PDF",
      subject: "English",
      uploadedBy: "Ms. Jennifer Brown",
      uploadDate: "2024-02-01",
      size: "3.1 MB",
      description: "Practice worksheets for grammar and sentence formation",
      downloaded: false,
    },
  ]

  const recentlyAdded = materials.slice(0, 3)

  const getFileIcon = (type) => {
    switch (type) {
      case "PDF":
        return <FileText className="h-5 w-5 text-red-600" />
      case "Video":
        return <Video className="h-5 w-5 text-blue-600" />
      case "Image":
        return <ImageIcon className="h-5 w-5 text-green-600" />
      default:
        return <File className="h-5 w-5 text-gray-600" />
    }
  }

  const subjects = ["All Subjects", "Mathematics", "Physics", "Chemistry", "Biology", "English"]
  const [selectedSubject, setSelectedSubject] = useState("All Subjects")

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch =
      material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.subject.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSubject = selectedSubject === "All Subjects" || material.subject === selectedSubject
    return matchesSearch && matchesSubject
  })

  const stats = [
    { title: "Available Materials", value: "156", change: "+12 this week" },
    { title: "Downloaded", value: "45", change: "By you" },
    { title: "Subjects Covered", value: "5", change: "All subjects" },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="student" />

      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Study Materials</h1>
              <p className="text-gray-600">Access notes, videos, and other study materials uploaded by your teachers</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Tabs defaultValue="all" className="space-y-6">
              <TabsList>
                <TabsTrigger value="all">All Materials</TabsTrigger>
                <TabsTrigger value="recent">Recently Added</TabsTrigger>
                <TabsTrigger value="downloaded">My Downloads</TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                      <div>
                        <CardTitle>All Study Materials</CardTitle>
                        <CardDescription>Browse and download study materials for your subjects</CardDescription>
                      </div>
                      <div className="flex space-x-2 w-full sm:w-auto">
                        <div className="relative flex-1 sm:flex-none">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            placeholder="Search materials..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 w-full sm:w-64"
                          />
                        </div>
                        <select
                          className="p-2 border border-gray-300 rounded-md"
                          value={selectedSubject}
                          onChange={(e) => setSelectedSubject(e.target.value)}
                        >
                          {subjects.map((subject) => (
                            <option key={subject} value={subject}>
                              {subject}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredMaterials.map((material) => (
                        <Card key={material.id} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-start space-x-3 mb-4">
                              {getFileIcon(material.type)}
                              <div className="flex-1 min-w-0">
                                <h3 className="font-medium text-gray-900 truncate">{material.title}</h3>
                                <div className="flex items-center space-x-2 mt-1">
                                  <Badge variant="secondary" className="text-xs">
                                    {material.subject}
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    {material.type}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{material.description}</p>
                            <div className="text-xs text-gray-500 mb-4">
                              <div>By {material.uploadedBy}</div>
                              <div>
                                {material.uploadDate} • {material.size}
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                <Eye className="h-4 w-4 mr-1" />
                                Preview
                              </Button>
                              <Button size="sm" className="flex-1">
                                <Download className="h-4 w-4 mr-1" />
                                {material.downloaded ? "Downloaded" : "Download"}
                              </Button>
                            </div>
                            {material.type === "Video" && (
                              <Button variant="ghost" size="sm" className="w-full mt-2">
                                <Play className="h-4 w-4 mr-1" />
                                Watch Online
                              </Button>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="recent">
                <Card>
                  <CardHeader>
                    <CardTitle>Recently Added Materials</CardTitle>
                    <CardDescription>Latest study materials uploaded by your teachers</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentlyAdded.map((material) => (
                        <div key={material.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                          {getFileIcon(material.type)}
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-gray-900">{material.title}</h3>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="secondary" className="text-xs">
                                {material.subject}
                              </Badge>
                              <span className="text-xs text-gray-500">• {material.uploadDate}</span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{material.description}</p>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="downloaded">
                <Card>
                  <CardHeader>
                    <CardTitle>My Downloads</CardTitle>
                    <CardDescription>Materials you have downloaded</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {materials
                        .filter((m) => m.downloaded)
                        .map((material) => (
                          <div key={material.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                            {getFileIcon(material.type)}
                            <div className="flex-1 min-w-0">
                              <h3 className="font-medium text-gray-900">{material.title}</h3>
                              <div className="flex items-center space-x-2 mt-1">
                                <Badge variant="secondary" className="text-xs">
                                  {material.subject}
                                </Badge>
                                <span className="text-xs text-gray-500">• Downloaded on {material.uploadDate}</span>
                              </div>
                              <p className="text-sm text-gray-600 mt-1">{material.description}</p>
                            </div>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
