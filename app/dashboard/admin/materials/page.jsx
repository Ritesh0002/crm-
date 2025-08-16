"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { Search, Upload, Download, Eye, Trash2, FileText, Video, ImageIcon, File } from "lucide-react"

export default function MaterialsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const materials = [
    {
      id: 1,
      title: "Quadratic Equations - Chapter 4",
      type: "PDF",
      subject: "Mathematics",
      batch: "Class 10 - Science A",
      uploadedBy: "Mr. Rajesh Sharma",
      uploadDate: "2024-02-10",
      size: "2.5 MB",
      downloads: 45,
    },
    {
      id: 2,
      title: "Motion and Force - Video Lecture",
      type: "Video",
      subject: "Physics",
      batch: "Class 11 - Science B",
      uploadedBy: "Dr. Priya Patel",
      uploadDate: "2024-02-08",
      size: "125 MB",
      downloads: 32,
    },
    {
      id: 3,
      title: "Organic Chemistry Notes",
      type: "PDF",
      subject: "Chemistry",
      batch: "Class 12 - Science",
      uploadedBy: "Ms. Sarah Wilson",
      uploadDate: "2024-02-05",
      size: "4.2 MB",
      downloads: 28,
    },
    {
      id: 4,
      title: "Cell Structure Diagrams",
      type: "Image",
      subject: "Biology",
      batch: "Class 11 - Science A",
      uploadedBy: "Dr. Priya Patel",
      uploadDate: "2024-02-03",
      size: "1.8 MB",
      downloads: 38,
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

  const stats = [
    { title: "Total Materials", value: "156", change: "+12 this week" },
    { title: "Total Downloads", value: "2,340", change: "+145 this week" },
    { title: "Storage Used", value: "2.8 GB", change: "of 10 GB" },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="admin" />

      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Study Materials</h1>
                <p className="text-gray-600">Upload and manage study materials for different batches</p>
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

            <Tabs defaultValue="all" className="space-y-6">
              <TabsList>
                <TabsTrigger value="all">All Materials</TabsTrigger>
                <TabsTrigger value="upload">Upload New</TabsTrigger>
                <TabsTrigger value="categories">Categories</TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                      <div>
                        <CardTitle>All Study Materials</CardTitle>
                        <CardDescription>Manage all uploaded study materials</CardDescription>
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
                        <select className="p-2 border border-gray-300 rounded-md">
                          <option>All Subjects</option>
                          <option>Mathematics</option>
                          <option>Physics</option>
                          <option>Chemistry</option>
                          <option>Biology</option>
                        </select>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Material</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Subject & Batch</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Uploaded By</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Date & Size</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Downloads</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {materials.map((material) => (
                            <tr key={material.id} className="border-b hover:bg-gray-50">
                              <td className="py-4 px-4">
                                <div className="flex items-center space-x-3">
                                  {getFileIcon(material.type)}
                                  <div>
                                    <div className="font-medium text-gray-900">{material.title}</div>
                                    <Badge variant="outline" className="mt-1">
                                      {material.type}
                                    </Badge>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div>
                                  <Badge variant="secondary" className="mb-1">
                                    {material.subject}
                                  </Badge>
                                  <div className="text-sm text-gray-600">{material.batch}</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="text-sm text-gray-900">{material.uploadedBy}</div>
                              </td>
                              <td className="py-4 px-4">
                                <div>
                                  <div className="text-sm text-gray-900">{material.uploadDate}</div>
                                  <div className="text-sm text-gray-500">{material.size}</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="font-medium text-gray-900">{material.downloads}</div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex space-x-2">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Download className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="upload">
                <Card>
                  <CardHeader>
                    <CardTitle>Upload New Material</CardTitle>
                    <CardDescription>Add new study materials for students</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Material Title</label>
                          <Input placeholder="Enter material title" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Select Subject</option>
                            <option>Mathematics</option>
                            <option>Physics</option>
                            <option>Chemistry</option>
                            <option>Biology</option>
                            <option>English</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Batch</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Select Batch</option>
                            <option>Class 10 - Science A</option>
                            <option>Class 11 - Science B</option>
                            <option>Class 12 - Science</option>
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
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="notify" className="rounded" />
                          <label htmlFor="notify" className="text-sm text-gray-700">
                            Notify students about this new material
                          </label>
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

              <TabsContent value="categories">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <FileText className="h-5 w-5 text-red-600 mr-2" />
                        PDF Documents
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900">89</div>
                      <p className="text-sm text-gray-600">Notes, worksheets, guides</p>
                      <Button variant="outline" className="w-full mt-4 bg-transparent">
                        View All PDFs
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Video className="h-5 w-5 text-blue-600 mr-2" />
                        Video Lectures
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900">34</div>
                      <p className="text-sm text-gray-600">Recorded lectures, tutorials</p>
                      <Button variant="outline" className="w-full mt-4 bg-transparent">
                        View All Videos
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <ImageIcon className="h-5 w-5 text-green-600 mr-2" />
                        Images & Diagrams
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900">33</div>
                      <p className="text-sm text-gray-600">Charts, diagrams, illustrations</p>
                      <Button variant="outline" className="w-full mt-4 bg-transparent">
                        View All Images
                      </Button>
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
