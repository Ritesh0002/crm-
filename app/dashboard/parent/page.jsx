"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Sidebar from "@/components/sidebar"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { User, Calendar, Trophy, DollarSign, TrendingUp, AlertCircle } from "lucide-react"

const attendanceData = [
  { month: "Jan", attendance: 92 },
  { month: "Feb", attendance: 88 },
  { month: "Mar", attendance: 95 },
  { month: "Apr", attendance: 90 },
  { month: "May", attendance: 87 },
  { month: "Jun", attendance: 93 },
]

const performanceData = [
  { subject: "Math", marks: 85 },
  { subject: "Physics", marks: 78 },
  { subject: "Chemistry", marks: 92 },
  { subject: "Biology", marks: 88 },
  { subject: "English", marks: 76 },
]

export default function ParentDashboard() {
  const childInfo = {
    name: "Rahul Sharma",
    class: "Class 10 - Science",
    rollNumber: "S10-025",
    batch: "Morning Batch",
  }

  const recentResults = [
    { test: "Unit Test - Mathematics", marks: "85/100", grade: "A", date: "2024-01-28" },
    { test: "Weekly Test - Physics", marks: "78/100", grade: "B+", date: "2024-01-25" },
    { test: "Monthly Test - Chemistry", marks: "92/100", grade: "A+", date: "2024-01-20" },
  ]

  const feeStatus = [
    { month: "January 2024", amount: 5000, status: "Paid", dueDate: "2024-01-31", paidDate: "2024-01-28" },
    { month: "February 2024", amount: 5000, status: "Due", dueDate: "2024-02-29", paidDate: null },
    { month: "March 2024", amount: 5000, status: "Upcoming", dueDate: "2024-03-31", paidDate: null },
  ]

  const stats = [
    {
      title: "Overall Attendance",
      value: "91%",
      change: "+3% this month",
      icon: Calendar,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Average Performance",
      value: "84%",
      change: "+5% improvement",
      icon: Trophy,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Fee Status",
      value: "Current",
      change: "Feb due soon",
      icon: DollarSign,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Class Rank",
      value: "#8",
      change: "Out of 25",
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="parent" />

      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Parent Dashboard</h1>
              <p className="text-gray-600">Monitor {childInfo.name}'s academic progress and activities</p>
            </div>

            {/* Child Info Card */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900">{childInfo.name}</h2>
                    <div className="flex flex-wrap gap-4 mt-2">
                      <Badge variant="secondary">{childInfo.class}</Badge>
                      <Badge variant="outline">Roll No: {childInfo.rollNumber}</Badge>
                      <Badge variant="outline">{childInfo.batch}</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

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

            {/* Recent Results and Fee Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Test Results</CardTitle>
                  <CardDescription>Latest test performances</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentResults.map((result, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{result.test}</h3>
                          <p className="text-sm text-gray-600">Date: {result.date}</p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg text-gray-900">{result.marks}</div>
                          <Badge variant={result.grade.includes("A") ? "default" : "secondary"}>
                            Grade {result.grade}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Fee Status</CardTitle>
                  <CardDescription>Payment history and upcoming dues</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {feeStatus.map((fee, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{fee.month}</h3>
                          <p className="text-sm text-gray-600">Due: {fee.dueDate}</p>
                          {fee.paidDate && <p className="text-sm text-green-600">Paid: {fee.paidDate}</p>}
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg text-gray-900">₹{fee.amount.toLocaleString()}</div>
                          <Badge
                            variant={
                              fee.status === "Paid" ? "default" : fee.status === "Due" ? "destructive" : "secondary"
                            }
                          >
                            {fee.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  {feeStatus.some((fee) => fee.status === "Due") && (
                    <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-center">
                      <AlertCircle className="h-5 w-5 text-orange-600 mr-2" />
                      <span className="text-sm text-orange-800">You have pending fee payments</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Attendance Trend</CardTitle>
                  <CardDescription>Monthly attendance over the last 6 months</CardDescription>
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
                  <CardDescription>Latest test marks by subject</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={performanceData}>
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
