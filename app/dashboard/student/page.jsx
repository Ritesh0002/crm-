"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Sidebar from "@/components/sidebar"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { BookOpen, Clock, Trophy, Calendar, TrendingUp } from "lucide-react"

const attendanceData = [
  { month: "Jan", attendance: 92 },
  { month: "Feb", attendance: 88 },
  { month: "Mar", attendance: 95 },
  { month: "Apr", attendance: 90 },
  { month: "May", attendance: 87 },
  { month: "Jun", attendance: 93 },
]

const marksData = [
  { subject: "Math", marks: 85 },
  { subject: "Physics", marks: 78 },
  { subject: "Chemistry", marks: 92 },
  { subject: "Biology", marks: 88 },
  { subject: "English", marks: 76 },
]

export default function StudentDashboard() {
  const todayClasses = [
    { subject: "Mathematics", time: "10:00 AM - 11:30 AM", teacher: "Mr. Sharma", status: "upcoming" },
    { subject: "Physics", time: "2:00 PM - 3:30 PM", teacher: "Dr. Patel", status: "upcoming" },
    { subject: "Chemistry", time: "4:00 PM - 5:30 PM", teacher: "Ms. Singh", status: "completed" },
  ]

  const upcomingTests = [
    { subject: "Mathematics", date: "2024-02-15", type: "Unit Test", syllabus: "Chapters 1-3" },
    { subject: "Physics", date: "2024-02-18", type: "Weekly Test", syllabus: "Motion & Force" },
    { subject: "Chemistry", date: "2024-02-20", type: "Practical", syllabus: "Lab Experiments" },
  ]

  const stats = [
    {
      title: "Overall Attendance",
      value: "91%",
      change: "+3%",
      icon: Calendar,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Average Marks",
      value: "84%",
      change: "+5%",
      icon: Trophy,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Classes Today",
      value: "3",
      change: "2 remaining",
      icon: BookOpen,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Pending Tests",
      value: "3",
      change: "This week",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="student" />

      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
              <p className="text-gray-600">Welcome back, Rahul! Here's your academic overview.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                          <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                          <p className="text-sm text-green-600 flex items-center mt-1">
                            <TrendingUp className="h-4 w-4 mr-1" />
                            {stat.change}
                          </p>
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

            {/* Today's Schedule and Upcoming Tests */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle>Today's Classes</CardTitle>
                  <CardDescription>Your class schedule for today</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {todayClasses.map((class_, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{class_.subject}</h3>
                          <p className="text-sm text-gray-600">{class_.time}</p>
                          <p className="text-sm text-gray-500">Teacher: {class_.teacher}</p>
                        </div>
                        <Badge variant={class_.status === "completed" ? "default" : "secondary"}>
                          {class_.status === "completed" ? "Completed" : "Upcoming"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Tests</CardTitle>
                  <CardDescription>Tests scheduled for this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingTests.map((test, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium text-gray-900">{test.subject}</h3>
                          <Badge variant="outline">{test.type}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">Date: {test.date}</p>
                        <p className="text-sm text-gray-500">Syllabus: {test.syllabus}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Attendance Trend</CardTitle>
                  <CardDescription>Your attendance over the last 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={attendanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value}%`, "Attendance"]} />
                        <Line
                          type="monotone"
                          dataKey="attendance"
                          stroke="#10b981"
                          strokeWidth={3}
                          dot={{ fill: "#10b981", strokeWidth: 2, r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Subject-wise Performance</CardTitle>
                  <CardDescription>Your latest test marks by subject</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={marksData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="subject" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value}%`, "Marks"]} />
                        <Bar dataKey="marks" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
