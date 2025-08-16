"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { Search, Plus, Edit, Trash2, Eye, Send, Bell, Users, Calendar } from "lucide-react"

export default function NoticesPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const notices = [
    {
      id: 1,
      title: "Mid-term Examination Schedule",
      content: "Mid-term examinations will be conducted from March 15-25, 2024. Please check the detailed timetable...",
      targetBatch: "All Batches",
      priority: "High",
      publishDate: "2024-02-10",
      status: "Published",
      views: 145,
      author: "Admin",
    },
    {
      id: 2,
      title: "Holiday Notice - Holi Festival",
      content:
        "Classes will remain closed on March 8-9, 2024 for Holi festival. Regular classes will resume from March 10...",
      targetBatch: "All Batches",
      priority: "Medium",
      publishDate: "2024-02-08",
      status: "Published",
      views: 98,
      author: "Admin",
    },
    {
      id: 3,
      title: "New Physics Lab Equipment",
      content:
        "We have installed new physics lab equipment. Students of Class 11 and 12 can now perform advanced experiments...",
      targetBatch: "Class 11, Class 12",
      priority: "Low",
      publishDate: "2024-02-05",
      status: "Draft",
      views: 0,
      author: "Dr. Priya Patel",
    },
    {
      id: 4,
      title: "Parent-Teacher Meeting",
      content:
        "Parent-teacher meeting is scheduled for February 20, 2024. Parents are requested to attend and discuss...",
      targetBatch: "Class 10 - Science A",
      priority: "High",
      publishDate: "2024-02-03",
      status: "Published",
      views: 67,
      author: "Mr. Rajesh Sharma",
    },
  ]

  const stats = [
    {
      title: "Total Notices",
      value: "28",
      change: "+4 this week",
      icon: Bell,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Published",
      value: "22",
      change: "Active",
      icon: Send,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Total Views",
      value: "1,240",
      change: "+180 this week",
      icon: Eye,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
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

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="admin" />

      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Notice Board</h1>
                <p className="text-gray-600">Create and manage announcements for students and parents</p>
              </div>
              <Button className="mt-4 sm:mt-0">
                <Plus className="h-4 w-4 mr-2" />
                Create Notice
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                          <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                          <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
                        </div>
                        <div className={`p-3 rounded-full ${stat.bgColor}`}>
                          <Icon className={`h-6 w-6 ${stat.color}`} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <Tabs defaultValue="all" className="space-y-6">
              <TabsList>
                <TabsTrigger value="all">All Notices</TabsTrigger>
                <TabsTrigger value="create">Create Notice</TabsTrigger>
                <TabsTrigger value="templates">Templates</TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                      <div>
                        <CardTitle>All Notices</CardTitle>
                        <CardDescription>Manage all announcements and notices</CardDescription>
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
                          <option>Scheduled</option>
                        </select>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {notices.map((notice) => (
                        <div key={notice.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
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
                                <div>By {notice.author}</div>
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
                    <CardDescription>Create and publish announcements for students and parents</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Notice Title</label>
                          <Input placeholder="Enter notice title" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>All Batches</option>
                            <option>Class 10 - Science A</option>
                            <option>Class 11 - Science B</option>
                            <option>Class 12 - Science</option>
                            <option>Teachers Only</option>
                            <option>Parents Only</option>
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
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="notify" className="rounded" />
                          <label htmlFor="notify" className="text-sm text-gray-700">
                            Send push notification to mobile app
                          </label>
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
                      <CardTitle className="text-lg">Exam Schedule</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">
                        Template for announcing examination schedules and timetables
                      </p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Holiday Notice</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">
                        Template for announcing holidays and class cancellations
                      </p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Fee Reminder</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">Template for fee payment reminders and due dates</p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Parent Meeting</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">Template for parent-teacher meeting announcements</p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">New Course</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">Template for announcing new courses and admissions</p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Achievement</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">
                        Template for celebrating student achievements and results
                      </p>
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
