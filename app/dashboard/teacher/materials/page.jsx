"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { Search, Upload, Download, Eye, Trash2, FileText, Video, ImageIcon, File } from "lucide-react"

export default function TeacherMaterialsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const myMaterials = [
    {
      id: 1,
      title: "Quadratic Equations - Chapter 4",
      type: "PDF",
      batch: "Class 10 - Science A",
      subject: "Mathematics",
      uploadDate: "2024-02-10",
      size: "2.5 MB",
      downloads: 45,
      description: "Complete notes on quadratic equations with solved examples and practice problems",
    },
    {
      id: 2,
      title: "Trigonometry Formulas Sheet",
      type: "PDF",
      batch: "Class 11 - Science B",
      subject: "Mathematics",
      uploadDate: "2024-02-08",
      size: "1.2 MB",
      downloads: 32,
      description: "Quick reference sheet for all trigonometric formulas and identities",
    },
    {
      id: 3,
      title: "Calculus Video Lecture - Derivatives",
      type: "Video",
      batch: "Class 12 - Science",
      subject: "Advanced Mathematics",
      uploadDate: "2024-02-05",
      size: "145 MB",
      downloads: 28,
      description: "Detailed explanation of derivatives with step-by-step problem solving",
    },
    {
      id: 4,
      title: "Geometry Practice Worksheets",
      type: "PDF",
      batch: "Class 10 - Science A",
      subject: "Mathematics",
      uploadDate: "2024-02-03",
      size: "3.8 MB",
      downloads: 38,
      description: "Practice problems for circles, triangles, and coordinate geometry",
    },
  ]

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

  const batches = ["All Batches", "Class 10 - Science A", "Class 11 - Science B", "Class 12 - Science"]
  const [selectedBatch, setSelectedBatch] = useState("All Batches")

  const filteredMaterials = myMaterials.filter((material) => {
    const matchesSearch =
      material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBatch = selectedBatch === "All Batches" || material.batch === selectedBatch
    return matchesSearch && matchesBatch
  })

  const stats = [
    { title: "Total Materials", value: "24", change: "+4 this week" },
    { title: "Total Downloads", value: "1,240", change: "+85 this week" },
    { title: "Storage Used", value: "1.2 GB", change: "of 5 GB" },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="teacher" />

      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Study Materials</h1>
                <p className="text-gray-600">Upload and manage study materials for your batches</p>
              </div>
              <Button className="mt-4 sm:mt-0">
                <Upload className="h-4 w-4 mr-2" />
                Upload Material
              </Button>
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

            <Tabs defaultValue="materials" className="space-y-6">
              <TabsList>
                <TabsTrigger value="materials">My Materials</TabsTrigger>
                <TabsTrigger value="upload">Upload New</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="materials">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                      <div>
                        <CardTitle>My Study Materials</CardTitle>
                        <CardDescription>Materials you've uploaded for your batches</CardDescription>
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
                          value={selectedBatch}
                          onChange={(e) => setSelectedBatch(e.target.value)}
                        >
                          {batches.map((batch) => (
                            <option key={batch} value={batch}>
                              {batch}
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
                              <div>Batch: {material.batch}</div>
                              <div>
                                {material.uploadDate} • {material.size}
                              </div>
                              <div>{material.downloads} downloads</div>
                            </div>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                <Download className="h-4 w-4 mr-1" />
                                Download
                              </Button>
                            </div>
                            <div className="flex space-x-2 mt-2">
                              <Button variant="ghost" size="sm" className="flex-1">
                                Edit
                              </Button>
                              <Button variant="ghost" size="sm" className="flex-1 text-red-600 hover:text-red-700">
                                <Trash2 className="h-4 w-4 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="upload">
                <Card>
                  <CardHeader>
                    <CardTitle>Upload New Material</CardTitle>
                    <CardDescription>Add new study materials for your students</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Material Title</label>
                          <Input placeholder="Enter material title" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Select Batch</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Choose a batch...</option>
                            <option>Class 10 - Science A</option>
                            <option>Class 11 - Science B</option>
                            <option>Class 12 - Science</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Mathematics</option>
                            <option>Advanced Mathematics</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                          <textarea
                            className="w-full p-2 border border-gray-300 rounded-md"
                            rows="3"
                            placeholder="Brief description of the material"
                          ></textarea>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="notify-students" className="rounded" />
                          <label htmlFor="notify-students" className="text-sm text-gray-700">
                            Notify students about this new material
                          </label>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Upload File</label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600 mb-2">Drag and drop your file here, or click to browse</p>
                            <p className="text-sm text-gray-500">Supports PDF, DOC, PPT, MP4, JPG, PNG (Max 100MB)</p>
                            <Button variant="outline" className="mt-4 bg-transparent">
                              Choose File
                            </Button>
                          </div>
                        </div>
                        <Button className="w-full">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Material
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Most Downloaded</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Quadratic Equations</span>
                          <span className="font-medium">45 downloads</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Geometry Worksheets</span>
                          <span className="font-medium">38 downloads</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Trigonometry Formulas</span>
                          <span className="font-medium">32 downloads</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Upload Statistics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">This Week</span>
                          <span className="font-medium">4 uploads</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">This Month</span>
                          <span className="font-medium">12 uploads</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Total</span>
                          <span className="font-medium">24 uploads</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>File Types</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">PDF Documents</span>
                          <span className="font-medium">18</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Video Lectures</span>
                          <span className="font-medium">4</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Images</span>
                          <span className="font-medium">2</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
