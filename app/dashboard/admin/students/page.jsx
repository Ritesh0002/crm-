"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { Search, Plus, Edit, Trash2, Eye, Download } from "lucide-react"

export default function StudentsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const students = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@email.com",
      phone: "+91 9876543210",
      batch: "Class 10 - Science",
      joinDate: "2024-01-15",
      feeStatus: "Paid",
      attendance: "92%",
    },
    {
      id: 2,
      name: "Priya Patel",
      email: "priya@email.com",
      phone: "+91 9876543211",
      batch: "Class 12 - Commerce",
      joinDate: "2024-02-01",
      feeStatus: "Due",
      attendance: "88%",
    },
    {
      id: 3,
      name: "Amit Kumar",
      email: "amit@email.com",
      phone: "+91 9876543212",
      batch: "Class 11 - Science",
      joinDate: "2024-01-20",
      feeStatus: "Paid",
      attendance: "95%",
    },
  ]

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.batch.toLowerCase().includes(searchTerm.toLowerCase()),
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
                <h1 className="text-3xl font-bold text-gray-900">Student Management</h1>
                <p className="text-gray-600">Manage students, track attendance, and monitor performance</p>
              </div>
              <Button className="mt-4 sm:mt-0">
                <Plus className="h-4 w-4 mr-2" />
                Add Student
              </Button>
            </div>

            <Tabs defaultValue="list" className="space-y-6">
              <TabsList>
                <TabsTrigger value="list">Student List</TabsTrigger>
                <TabsTrigger value="attendance">Attendance</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>

              <TabsContent value="list">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                      <div>
                        <CardTitle>All Students</CardTitle>
                        <CardDescription>Total {students.length} students enrolled</CardDescription>
                      </div>
                      <div className="flex space-x-2 w-full sm:w-auto">
                        <div className="relative flex-1 sm:flex-none">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            placeholder="Search students..."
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
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Student</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Contact</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Batch</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Fee Status</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Attendance</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredStudents.map((student) => (
                            <tr key={student.id} className="border-b hover:bg-gray-50">
                              <td className="py-4 px-4">
                                <div>
                                  <div className="font-medium text-gray-900">{student.name}</div>
                                  <div className="text-sm text-gray-500">Joined {student.joinDate}</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div>
                                  <div className="text-sm text-gray-900">{student.email}</div>
                                  <div className="text-sm text-gray-500">{student.phone}</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant="secondary">{student.batch}</Badge>
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant={student.feeStatus === "Paid" ? "default" : "destructive"}>
                                  {student.feeStatus}
                                </Badge>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center">
                                  <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                                    <div
                                      className="bg-green-600 h-2 rounded-full"
                                      style={{ width: student.attendance }}
                                    ></div>
                                  </div>
                                  <span className="text-sm font-medium">{student.attendance}</span>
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

              <TabsContent value="attendance">
                <Card>
                  <CardHeader>
                    <CardTitle>Attendance Tracking</CardTitle>
                    <CardDescription>Mark and track student attendance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <p className="text-gray-500">Attendance tracking interface would go here</p>
                      <p className="text-sm text-gray-400 mt-2">Calendar view with daily attendance marking</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reports">
                <Card>
                  <CardHeader>
                    <CardTitle>Student Reports</CardTitle>
                    <CardDescription>Generate and download student reports</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Button variant="outline" className="h-24 flex flex-col bg-transparent">
                        <Download className="h-6 w-6 mb-2" />
                        Attendance Report
                      </Button>
                      <Button variant="outline" className="h-24 flex flex-col bg-transparent">
                        <Download className="h-6 w-6 mb-2" />
                        Performance Report
                      </Button>
                      <Button variant="outline" className="h-24 flex flex-col bg-transparent">
                        <Download className="h-6 w-6 mb-2" />
                        Fee Status Report
                      </Button>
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
