"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { Search, Plus, Edit, Trash2, Eye, Download, DollarSign, Users, BookOpen } from "lucide-react"

export default function TeachersPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const teachers = [
    {
      id: 1,
      name: "Mr. Rajesh Sharma",
      email: "rajesh@email.com",
      phone: "+91 9876543210",
      subjects: ["Mathematics", "Physics"],
      batches: ["Class 10 - Science A", "Class 11 - Science B"],
      salary: 45000,
      salaryStatus: "Paid",
      joinDate: "2023-06-15",
      experience: "8 years",
    },
    {
      id: 2,
      name: "Dr. Priya Patel",
      email: "priya@email.com",
      phone: "+91 9876543211",
      subjects: ["Chemistry", "Biology"],
      batches: ["Class 11 - Science A", "Class 12 - Science"],
      salary: 50000,
      salaryStatus: "Due",
      joinDate: "2023-08-01",
      experience: "12 years",
    },
    {
      id: 3,
      name: "Ms. Sarah Wilson",
      email: "sarah@email.com",
      phone: "+91 9876543212",
      subjects: ["English", "Literature"],
      batches: ["Class 10 - Arts", "Class 12 - Arts"],
      salary: 40000,
      salaryStatus: "Paid",
      joinDate: "2024-01-10",
      experience: "5 years",
    },
  ]

  const stats = [
    {
      title: "Total Teachers",
      value: "24",
      change: "+2 this month",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Total Salary",
      value: "₹10,80,000",
      change: "Monthly",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Subjects Covered",
      value: "12",
      change: "All streams",
      icon: BookOpen,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ]

  const filteredTeachers = teachers.filter(
    (teacher) =>
      teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.subjects.some((subject) => subject.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="admin" />

      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Teacher Management</h1>
                <p className="text-gray-600">Manage teachers, assign subjects, and track salaries</p>
              </div>
              <Button className="mt-4 sm:mt-0">
                <Plus className="h-4 w-4 mr-2" />
                Add Teacher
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

            <Tabs defaultValue="list" className="space-y-6">
              <TabsList>
                <TabsTrigger value="list">Teacher List</TabsTrigger>
                <TabsTrigger value="assignments">Subject Assignments</TabsTrigger>
                <TabsTrigger value="salary">Salary Management</TabsTrigger>
              </TabsList>

              <TabsContent value="list">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                      <div>
                        <CardTitle>All Teachers</CardTitle>
                        <CardDescription>Total {teachers.length} teachers in your institute</CardDescription>
                      </div>
                      <div className="flex space-x-2 w-full sm:w-auto">
                        <div className="relative flex-1 sm:flex-none">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            placeholder="Search teachers..."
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
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Teacher</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Contact</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Subjects</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Batches</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Salary</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredTeachers.map((teacher) => (
                            <tr key={teacher.id} className="border-b hover:bg-gray-50">
                              <td className="py-4 px-4">
                                <div>
                                  <div className="font-medium text-gray-900">{teacher.name}</div>
                                  <div className="text-sm text-gray-500">
                                    {teacher.experience} experience • Joined {teacher.joinDate}
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div>
                                  <div className="text-sm text-gray-900">{teacher.email}</div>
                                  <div className="text-sm text-gray-500">{teacher.phone}</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex flex-wrap gap-1">
                                  {teacher.subjects.map((subject, index) => (
                                    <Badge key={index} variant="secondary" className="text-xs">
                                      {subject}
                                    </Badge>
                                  ))}
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="text-sm text-gray-900">{teacher.batches.length} batches</div>
                                <div className="text-xs text-gray-500">
                                  {teacher.batches.slice(0, 1).join(", ")}
                                  {teacher.batches.length > 1 && "..."}
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="font-medium">₹{teacher.salary.toLocaleString()}</div>
                                <Badge variant={teacher.salaryStatus === "Paid" ? "default" : "destructive"}>
                                  {teacher.salaryStatus}
                                </Badge>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex space-x-2">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Edit className="h-4 w-4" />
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

              <TabsContent value="assignments">
                <Card>
                  <CardHeader>
                    <CardTitle>Subject & Batch Assignments</CardTitle>
                    <CardDescription>Assign teachers to subjects and batches</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h3 className="font-medium text-gray-900">Assign New Subject</h3>
                        <div className="space-y-3">
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Select Teacher</option>
                            {teachers.map((teacher) => (
                              <option key={teacher.id}>{teacher.name}</option>
                            ))}
                          </select>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Select Subject</option>
                            <option>Mathematics</option>
                            <option>Physics</option>
                            <option>Chemistry</option>
                            <option>Biology</option>
                            <option>English</option>
                          </select>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Select Batch</option>
                            <option>Class 10 - Science A</option>
                            <option>Class 11 - Science B</option>
                            <option>Class 12 - Science</option>
                          </select>
                          <Button className="w-full">Assign Subject</Button>
                        </div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-4">Current Assignments</h3>
                        <div className="space-y-3">
                          <div className="bg-white p-3 rounded border">
                            <div className="font-medium">Mr. Rajesh Sharma</div>
                            <div className="text-sm text-gray-600">Mathematics → Class 10 - Science A</div>
                          </div>
                          <div className="bg-white p-3 rounded border">
                            <div className="font-medium">Dr. Priya Patel</div>
                            <div className="text-sm text-gray-600">Chemistry → Class 11 - Science A</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="salary">
                <Card>
                  <CardHeader>
                    <CardTitle>Salary Management</CardTitle>
                    <CardDescription>Track and manage teacher salaries</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card>
                          <CardContent className="p-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-green-600">18</div>
                              <div className="text-sm text-gray-600">Salaries Paid</div>
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="p-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-orange-600">6</div>
                              <div className="text-sm text-gray-600">Pending Payments</div>
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="p-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-blue-600">₹10,80,000</div>
                              <div className="text-sm text-gray-600">Total Monthly</div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-3 px-4 font-medium text-gray-900">Teacher</th>
                              <th className="text-left py-3 px-4 font-medium text-gray-900">Monthly Salary</th>
                              <th className="text-left py-3 px-4 font-medium text-gray-900">Last Paid</th>
                              <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                              <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {teachers.map((teacher) => (
                              <tr key={teacher.id} className="border-b hover:bg-gray-50">
                                <td className="py-4 px-4">
                                  <div className="font-medium text-gray-900">{teacher.name}</div>
                                </td>
                                <td className="py-4 px-4">
                                  <div className="font-medium">₹{teacher.salary.toLocaleString()}</div>
                                </td>
                                <td className="py-4 px-4">
                                  <div className="text-sm text-gray-600">Jan 31, 2024</div>
                                </td>
                                <td className="py-4 px-4">
                                  <Badge variant={teacher.salaryStatus === "Paid" ? "default" : "destructive"}>
                                    {teacher.salaryStatus}
                                  </Badge>
                                </td>
                                <td className="py-4 px-4">
                                  <div className="flex space-x-2">
                                    {teacher.salaryStatus === "Due" && (
                                      <Button size="sm" variant="outline">
                                        Pay Now
                                      </Button>
                                    )}
                                    <Button size="sm" variant="ghost">
                                      View History
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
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
