"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { Search, Plus, Edit, Eye, Download, FileText, Users, Clock, Trophy } from "lucide-react"

const performanceData = [
  { subject: "Math", avgMarks: 78 },
  { subject: "Physics", avgMarks: 72 },
  { subject: "Chemistry", avgMarks: 85 },
  { subject: "Biology", avgMarks: 80 },
  { subject: "English", avgMarks: 75 },
]

const trendData = [
  { month: "Jan", avgScore: 75 },
  { month: "Feb", avgScore: 78 },
  { month: "Mar", avgScore: 82 },
  { month: "Apr", avgScore: 79 },
  { month: "May", avgScore: 85 },
  { month: "Jun", avgScore: 88 },
]

export default function TestsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const tests = [
    {
      id: 1,
      title: "Unit Test - Quadratic Equations",
      subject: "Mathematics",
      batch: "Class 10 - Science A",
      type: "MCQ",
      totalMarks: 100,
      duration: 90,
      date: "2024-02-15",
      status: "Scheduled",
      participants: 25,
      avgScore: null,
    },
    {
      id: 2,
      title: "Weekly Test - Motion & Force",
      subject: "Physics",
      batch: "Class 11 - Science B",
      type: "Written",
      totalMarks: 50,
      duration: 60,
      date: "2024-02-10",
      status: "Completed",
      participants: 22,
      avgScore: 72,
    },
    {
      id: 3,
      title: "Monthly Test - Organic Chemistry",
      subject: "Chemistry",
      batch: "Class 12 - Science",
      type: "Mixed",
      totalMarks: 100,
      duration: 120,
      date: "2024-02-08",
      status: "Evaluated",
      participants: 18,
      avgScore: 85,
    },
  ]

  const results = [
    {
      id: 1,
      studentName: "Rahul Sharma",
      testTitle: "Weekly Test - Motion & Force",
      subject: "Physics",
      marksObtained: 42,
      totalMarks: 50,
      percentage: 84,
      grade: "A",
      rank: 3,
    },
    {
      id: 2,
      studentName: "Priya Patel",
      testTitle: "Monthly Test - Organic Chemistry",
      subject: "Chemistry",
      marksObtained: 92,
      totalMarks: 100,
      percentage: 92,
      grade: "A+",
      rank: 1,
    },
    {
      id: 3,
      studentName: "Amit Kumar",
      testTitle: "Weekly Test - Motion & Force",
      subject: "Physics",
      marksObtained: 38,
      totalMarks: 50,
      percentage: 76,
      grade: "B+",
      rank: 8,
    },
  ]

  const stats = [
    {
      title: "Total Tests",
      value: "45",
      change: "+8 this month",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Active Tests",
      value: "12",
      change: "Ongoing",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Total Participants",
      value: "1,250",
      change: "All tests",
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Average Score",
      value: "82%",
      change: "+5% improvement",
      icon: Trophy,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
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
                <h1 className="text-3xl font-bold text-gray-900">Tests & Results</h1>
                <p className="text-gray-600">Create tests, manage evaluations, and generate report cards</p>
              </div>
              <Button className="mt-4 sm:mt-0">
                <Plus className="h-4 w-4 mr-2" />
                Create Test
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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

            <Tabs defaultValue="tests" className="space-y-6">
              <TabsList>
                <TabsTrigger value="tests">All Tests</TabsTrigger>
                <TabsTrigger value="results">Results</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="reports">Report Cards</TabsTrigger>
              </TabsList>

              <TabsContent value="tests">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                      <div>
                        <CardTitle>All Tests</CardTitle>
                        <CardDescription>Manage all tests and examinations</CardDescription>
                      </div>
                      <div className="flex space-x-2 w-full sm:w-auto">
                        <div className="relative flex-1 sm:flex-none">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            placeholder="Search tests..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 w-full sm:w-64"
                          />
                        </div>
                        <Button variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Test Details</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Subject & Batch</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Type & Duration</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Date & Status</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Performance</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {tests.map((test) => (
                            <tr key={test.id} className="border-b hover:bg-gray-50">
                              <td className="py-4 px-4">
                                <div>
                                  <div className="font-medium text-gray-900">{test.title}</div>
                                  <div className="text-sm text-gray-500">Total Marks: {test.totalMarks}</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div>
                                  <Badge variant="secondary" className="mb-1">
                                    {test.subject}
                                  </Badge>
                                  <div className="text-sm text-gray-600">{test.batch}</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div>
                                  <Badge variant="outline">{test.type}</Badge>
                                  <div className="text-sm text-gray-600 mt-1">{test.duration} minutes</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div>
                                  <div className="text-sm text-gray-900">{test.date}</div>
                                  <Badge
                                    variant={
                                      test.status === "Completed"
                                        ? "default"
                                        : test.status === "Evaluated"
                                          ? "secondary"
                                          : "outline"
                                    }
                                    className="mt-1"
                                  >
                                    {test.status}
                                  </Badge>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div>
                                  <div className="text-sm text-gray-900">{test.participants} students</div>
                                  {test.avgScore && <div className="text-sm text-green-600">Avg: {test.avgScore}%</div>}
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex space-x-2">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                  {test.status === "Completed" && (
                                    <Button variant="ghost" size="sm" className="text-blue-600">
                                      Evaluate
                                    </Button>
                                  )}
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

              <TabsContent value="results">
                <Card>
                  <CardHeader>
                    <CardTitle>Test Results</CardTitle>
                    <CardDescription>View and manage individual test results</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Student</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Test</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Subject</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Marks</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Grade</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Rank</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {results.map((result) => (
                            <tr key={result.id} className="border-b hover:bg-gray-50">
                              <td className="py-4 px-4">
                                <div className="font-medium text-gray-900">{result.studentName}</div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="text-sm text-gray-900">{result.testTitle}</div>
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant="secondary">{result.subject}</Badge>
                              </td>
                              <td className="py-4 px-4">
                                <div>
                                  <div className="font-medium">
                                    {result.marksObtained}/{result.totalMarks}
                                  </div>
                                  <div className="text-sm text-gray-600">{result.percentage}%</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant={result.grade.includes("A") ? "default" : "secondary"}>
                                  {result.grade}
                                </Badge>
                              </td>
                              <td className="py-4 px-4">
                                <div className="font-medium">#{result.rank}</div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex space-x-2">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Edit className="h-4 w-4" />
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

              <TabsContent value="analytics">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Subject-wise Performance</CardTitle>
                      <CardDescription>Average marks by subject</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={performanceData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="subject" />
                            <YAxis />
                            <Tooltip formatter={(value) => [`${value}%`, "Average Marks"]} />
                            <Bar dataKey="avgMarks" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Performance Trend</CardTitle>
                      <CardDescription>Average scores over time</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={trendData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip formatter={(value) => [`${value}%`, "Average Score"]} />
                            <Line
                              type="monotone"
                              dataKey="avgScore"
                              stroke="#10b981"
                              strokeWidth={3}
                              dot={{ fill: "#10b981", strokeWidth: 2, r: 6 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="reports">
                <Card>
                  <CardHeader>
                    <CardTitle>Generate Report Cards</CardTitle>
                    <CardDescription>Create and download student report cards</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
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
                          <label className="block text-sm font-medium text-gray-700 mb-2">Select Term</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>First Term</option>
                            <option>Second Term</option>
                            <option>Final Term</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Individual Report Card</option>
                            <option>Batch Summary</option>
                            <option>Subject-wise Analysis</option>
                          </select>
                        </div>
                        <Button className="w-full">
                          <Download className="h-4 w-4 mr-2" />
                          Generate Report
                        </Button>
                      </div>
                      <div className="bg-gray-50 p-6 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-4">Report Preview</h3>
                        <div className="bg-white p-4 rounded border-2 border-dashed border-gray-300 h-64">
                          <p className="text-center text-gray-500 mt-20">Report card preview will appear here</p>
                        </div>
                      </div>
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
