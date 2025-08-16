"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Sidebar from "@/components/sidebar"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Users, BookOpen, Clock, CheckCircle } from "lucide-react"

const evaluationData = [
  { name: "Completed", value: 45, color: "#10b981" },
  { name: "Pending", value: 12, color: "#f59e0b" },
]

export default function TeacherDashboard() {
  const myBatches = [
    { name: "Class 10 - Science A", students: 25, subject: "Mathematics", schedule: "Mon, Wed, Fri - 10:00 AM" },
    { name: "Class 11 - Science B", students: 22, subject: "Mathematics", schedule: "Tue, Thu, Sat - 2:00 PM" },
    { name: "Class 12 - Science", students: 18, subject: "Advanced Math", schedule: "Mon, Wed, Fri - 4:00 PM" },
  ]

  const todaySchedule = [
    { batch: "Class 10 - Science A", time: "10:00 AM - 11:30 AM", topic: "Quadratic Equations", status: "completed" },
    { batch: "Class 12 - Science", time: "4:00 PM - 5:30 PM", topic: "Calculus - Derivatives", status: "upcoming" },
  ]

  const pendingEvaluations = [
    { test: "Unit Test - Algebra", batch: "Class 10 - Science A", students: 25, date: "2024-01-28" },
    { test: "Weekly Test - Trigonometry", batch: "Class 11 - Science B", students: 22, date: "2024-01-30" },
    { test: "Monthly Test - Calculus", batch: "Class 12 - Science", students: 18, date: "2024-02-01" },
  ]

  const stats = [
    {
      title: "Total Batches",
      value: "3",
      change: "65 students",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Classes Today",
      value: "2",
      change: "1 remaining",
      icon: BookOpen,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Pending Evaluations",
      value: "12",
      change: "3 tests",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Completed This Week",
      value: "45",
      change: "78% done",
      icon: CheckCircle,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="teacher" />

      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Teacher Dashboard</h1>
              <p className="text-gray-600">Welcome back, Mr. Sharma! Here's your teaching overview.</p>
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

            {/* My Batches and Today's Schedule */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle>My Batches</CardTitle>
                  <CardDescription>Classes you're currently teaching</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {myBatches.map((batch, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium text-gray-900">{batch.name}</h3>
                          <Badge variant="secondary">{batch.students} students</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">Subject: {batch.subject}</p>
                        <p className="text-sm text-gray-500">{batch.schedule}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Today's Schedule</CardTitle>
                  <CardDescription>Your classes for today</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {todaySchedule.map((class_, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{class_.batch}</h3>
                          <p className="text-sm text-gray-600">{class_.time}</p>
                          <p className="text-sm text-gray-500">Topic: {class_.topic}</p>
                        </div>
                        <Badge variant={class_.status === "completed" ? "default" : "secondary"}>
                          {class_.status === "completed" ? "Completed" : "Upcoming"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Evaluation Status and Pending Tasks */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Test Evaluation Status</CardTitle>
                  <CardDescription>Pending vs completed evaluations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={evaluationData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {evaluationData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Pending Evaluations</CardTitle>
                  <CardDescription>Tests waiting for evaluation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingEvaluations.map((evaluation, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium text-gray-900">{evaluation.test}</h3>
                          <Badge variant="outline">{evaluation.students} papers</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">Batch: {evaluation.batch}</p>
                        <p className="text-sm text-gray-500 mb-3">Test Date: {evaluation.date}</p>
                        <Button size="sm" className="w-full">
                          Start Evaluation
                        </Button>
                      </div>
                    ))}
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
