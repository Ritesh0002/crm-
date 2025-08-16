"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { Search, Plus, Edit, Trash2, Eye, Send, Bell, Users, Calendar } from "lucide-react"

export default function TeacherNoticesPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const myNotices = [
    {
      id: 1,
      title: "Assignment Submission Reminder",
      content:
        "Dear students, this is a reminder that your mathematics assignment on quadratic equations is due on February 20, 2024. Please ensure you submit your work on time. Late submissions will result in grade deductions.",
      targetBatch: "Class 10 - Science A",
      priority: "Medium",
      publishDate: "2024-02-10",
      status: "Published",
      views: 23,
      category: "Assignment",
    },
    {
      id: 2,
      title: "Extra Class Schedule",
      content:
        "There will be an extra mathematics class on Saturday, February 17, 2024, from 10:00 AM to 12:00 PM to cover the remaining topics of trigonometry. Attendance is mandatory for all students.",
      targetBatch: "Class 11 - Science B",
      priority: "High",
      publishDate: "2024-02-08",
      status: "Published",
      views: 19,
      category: "Schedule",
    },
    {
      id: 3,
      title: "Test Postponement Notice",
      content:
        "The calculus test scheduled for February 15, 2024, has been postponed to February 22, 2024, due to unforeseen circumstances. Please prepare accordingly and use this extra time for better preparation.",
      targetBatch: "Class 12 - Science",
      priority: "High",
      publishDate: "2024-02-05",
      status: "Draft",
      views: 0,
      category: "Test",
    },
    {
      id: 4,
      title: "Study Material Available",
      content:
        "New study materials for geometry chapter have been uploaded to the portal. Please download and review them before our next class. The materials include solved examples and practice problems.",
      targetBatch: "Class 10 - Science A",
      priority: "Low",
      publishDate: "2024-02-03",
      status: "Published",
      views: 25,
      category: "Material",
    },
  ]

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Assignment":
        return <Bell className="h-4 w-4" />
      case "Schedule":
        return <Calendar className="h-4 w-4" />
      case "Test":
        return <Bell className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const filteredNotices = myNotices.filter(
    (notice) =>
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const stats = [
    { title: "Total Notices", value: "12", change: "+3 this week" },
    { title: "Published", value: "9", change: "Active" },
    { title: "Total Views", value: "340", change: "+45 this week" },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="teacher" />

      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Notice Board</h1>
                <p className="text-gray-600">Create and manage notices for your batches</p>
              </div>
              <Button className="mt-4 sm:mt-0">
                <Plus className="h-4 w-4 mr-2" />
                Create Notice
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

            <Tabs defaultValue="notices" className="space-y-6">
              <TabsList>
                <TabsTrigger value="notices">My Notices</TabsTrigger>
                <TabsTrigger value="create">Create Notice</TabsTrigger>
                <TabsTrigger value="templates">Quick Templates</TabsTrigger>
              </TabsList>

              <TabsContent value="notices">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                      <div>
                        <CardTitle>My Notices</CardTitle>
                        <CardDescription>Notices you've created for your batches</CardDescription>
                      </div>
                      <div className="flex space-x-2 w-full sm:w-auto">
                        <div className="relative flex-1 sm:flex-none">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            placeholder="Search notices..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 w-full sm:w-64"
                          />
                        </div>
                        <select className="p-2 border border-gray-300 rounded-md">
                          <option>All Status</option>
                          <option>Published</option>
                          <option>Draft</option>
                        </select>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {filteredNotices.map((notice) => (
                        <div key={notice.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                {getCategoryIcon(notice.category)}
                                <h3 className="text-lg font-semibold text-gray-900">{notice.title}</h3>
                                <Badge className={getPriorityColor(notice.priority)}>{notice.priority}</Badge>
                                <Badge variant={notice.status === "Published" ? "default" : "secondary"}>
                                  {notice.status}
                                </Badge>
                              </div>
                              <p className="text-gray-600 mb-3 line-clamp-2">{notice.content}</p>
                              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                                <div className="flex items-center">
                                  <Users className="h-4 w-4 mr-1" />
                                  {notice.targetBatch}
                                </div>
                                <div className="flex items-center">
                                  <Calendar className="h-4 w-4 mr-1" />
                                  {notice.publishDate}
                                </div>
                                <div className="flex items-center">
                                  <Eye className="h-4 w-4 mr-1" />
                                  {notice.views} views
                                </div>
                                <Badge variant="outline">{notice.category}</Badge>
                              </div>
                            </div>
                            <div className="flex space-x-2 mt-4 sm:mt-0">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              {notice.status === "Draft" && (
                                <Button variant="ghost" size="sm" className="text-green-600">
                                  <Send className="h-4 w-4" />
                                </Button>
                              )}
                              <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="create">
                <Card>
                  <CardHeader>
                    <CardTitle>Create New Notice</CardTitle>
                    <CardDescription>Send announcements to your students</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Notice Title</label>
                          <Input placeholder="Enter notice title" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Select Batch</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Class 10 - Science A</option>
                            <option>Class 11 - Science B</option>
                            <option>Class 12 - Science</option>
                            <option>All My Batches</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Assignment</option>
                            <option>Test</option>
                            <option>Schedule</option>
                            <option>Material</option>
                            <option>General</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Publish Date</label>
                          <Input type="date" />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Notice Content</label>
                          <textarea
                            className="w-full p-3 border border-gray-300 rounded-md"
                            rows="10"
                            placeholder="Write your notice content here..."
                          ></textarea>
                        </div>
                        <div className="flex space-x-3">
                          <Button variant="outline" className="flex-1 bg-transparent">
                            Save as Draft
                          </Button>
                          <Button className="flex-1">
                            <Send className="h-4 w-4 mr-2" />
                            Publish Notice
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="templates">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Assignment Reminder</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">
                        Template for reminding students about pending assignments
                      </p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Test Announcement</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">Template for announcing upcoming tests and exams</p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Class Schedule Change</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">
                        Template for notifying schedule changes or extra classes
                      </p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Study Material</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">Template for announcing new study materials</p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Performance Update</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">Template for sharing class performance updates</p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">General Announcement</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">Template for general announcements and updates</p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Use Template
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
