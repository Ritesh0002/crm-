"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { Users, Clock, BookOpen, Calendar, Eye, Edit, MessageSquare } from "lucide-react"

export default function TeacherBatchesPage() {
  const batches = [
    {
      id: 1,
      name: "Class 10 - Science A",
      subject: "Mathematics",
      students: 25,
      schedule: "Mon, Wed, Fri - 10:00 AM",
      room: "Room 101",
      duration: "1.5 hours",
      startDate: "2024-01-15",
      endDate: "2024-05-15",
      completedClasses: 45,
      totalClasses: 60,
      nextClass: "2024-02-15 10:00 AM",
      syllabus: "Algebra, Geometry, Trigonometry",
    },
    {
      id: 2,
      name: "Class 11 - Science B",
      subject: "Mathematics",
      students: 22,
      schedule: "Tue, Thu, Sat - 2:00 PM",
      room: "Room 102",
      duration: "1.5 hours",
      startDate: "2024-01-20",
      endDate: "2024-05-20",
      completedClasses: 38,
      totalClasses: 55,
      nextClass: "2024-02-15 2:00 PM",
      syllabus: "Calculus, Coordinate Geometry, Statistics",
    },
    {
      id: 3,
      name: "Class 12 - Science",
      subject: "Advanced Mathematics",
      students: 18,
      schedule: "Mon, Wed, Fri - 4:00 PM",
      room: "Room 103",
      duration: "2 hours",
      startDate: "2024-01-10",
      endDate: "2024-04-30",
      completedClasses: 52,
      totalClasses: 65,
      nextClass: "2024-02-15 4:00 PM",
      syllabus: "Differential Calculus, Integral Calculus, Vectors",
    },
  ]

  const todaySchedule = [
    {
      batch: "Class 10 - Science A",
      time: "10:00 AM - 11:30 AM",
      topic: "Quadratic Equations - Solving Methods",
      room: "Room 101",
      status: "upcoming",
    },
    {
      batch: "Class 12 - Science",
      time: "4:00 PM - 6:00 PM",
      topic: "Integration by Parts",
      room: "Room 103",
      status: "upcoming",
    },
  ]

  const recentActivities = [
    { action: "Assignment submitted", batch: "Class 10 - Science A", student: "Rahul Sharma", time: "2 hours ago" },
    { action: "Test completed", batch: "Class 11 - Science B", student: "Priya Patel", time: "4 hours ago" },
    { action: "Question asked", batch: "Class 12 - Science", student: "Amit Kumar", time: "6 hours ago" },
    { action: "Attendance marked", batch: "Class 10 - Science A", student: "All students", time: "1 day ago" },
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
      change: "Scheduled",
      icon: Clock,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Total Classes",
      value: "135",
      change: "Completed",
      icon: BookOpen,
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
              <h1 className="text-3xl font-bold text-gray-900">My Batches</h1>
              <p className="text-gray-600">Manage your assigned batches and track class progress</p>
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

            <Tabs defaultValue="batches" className="space-y-6">
              <TabsList>
                <TabsTrigger value="batches">All Batches</TabsTrigger>
                <TabsTrigger value="schedule">Today's Schedule</TabsTrigger>
                <TabsTrigger value="activities">Recent Activities</TabsTrigger>
              </TabsList>

              <TabsContent value="batches">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {batches.map((batch) => (
                    <Card key={batch.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">{batch.name}</CardTitle>
                            <CardDescription>{batch.subject}</CardDescription>
                          </div>
                          <Badge variant="secondary">{batch.students} students</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="flex items-center text-gray-600 mb-1">
                              <Clock className="h-4 w-4 mr-1" />
                              Schedule
                            </div>
                            <div className="font-medium">{batch.schedule}</div>
                          </div>
                          <div>
                            <div className="flex items-center text-gray-600 mb-1">
                              <BookOpen className="h-4 w-4 mr-1" />
                              Room
                            </div>
                            <div className="font-medium">{batch.room}</div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm text-gray-600 mb-2">
                            <span>Progress</span>
                            <span>
                              {batch.completedClasses}/{batch.totalClasses} classes
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${(batch.completedClasses / batch.totalClasses) * 100}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="text-sm">
                          <div className="text-gray-600 mb-1">Next Class:</div>
                          <div className="font-medium">{batch.nextClass}</div>
                        </div>

                        <div className="text-sm">
                          <div className="text-gray-600 mb-1">Syllabus:</div>
                          <div className="text-gray-800">{batch.syllabus}</div>
                        </div>

                        <div className="flex space-x-2 pt-4">
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                            <Edit className="h-4 w-4 mr-1" />
                            Manage
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            Chat
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="schedule">
                <Card>
                  <CardHeader>
                    <CardTitle>Today's Class Schedule</CardTitle>
                    <CardDescription>Your classes scheduled for today</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {todaySchedule.map((class_, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900">{class_.batch}</h3>
                            <p className="text-sm text-gray-600">
                              {class_.time} • {class_.room}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">Topic: {class_.topic}</p>
                          </div>
                          <div className="flex space-x-2">
                            <Badge variant={class_.status === "completed" ? "default" : "secondary"}>
                              {class_.status === "completed" ? "Completed" : "Upcoming"}
                            </Badge>
                            <Button variant="outline" size="sm">
                              <Calendar className="h-4 w-4 mr-1" />
                              Details
                            </Button>
                          </div>
                        </div>
                      ))}
                      {todaySchedule.length === 0 && (
                        <div className="text-center py-8 text-gray-500">No classes scheduled for today</div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activities">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activities</CardTitle>
                    <CardDescription>Latest activities from your batches</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => (
                        <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                            <p className="text-sm text-gray-600">
                              {activity.batch} • {activity.student}
                            </p>
                          </div>
                          <span className="text-xs text-gray-500">{activity.time}</span>
                        </div>
                      ))}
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
