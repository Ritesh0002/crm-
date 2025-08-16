"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import Sidebar from "@/components/sidebar"
import { Search, Bell, Calendar, Users, AlertCircle } from "lucide-react"

export default function StudentNoticesPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const notices = [
    {
      id: 1,
      title: "Mid-term Examination Schedule",
      content:
        "Mid-term examinations will be conducted from March 15-25, 2024. Please check the detailed timetable attached with this notice. Students are advised to prepare well and bring all necessary materials including calculator, geometry box, and extra pens. Report to the examination hall 15 minutes before the scheduled time.",
      priority: "High",
      publishDate: "2024-02-10",
      author: "Admin",
      isRead: false,
      category: "Exam",
    },
    {
      id: 2,
      title: "Holiday Notice - Holi Festival",
      content:
        "Classes will remain closed on March 8-9, 2024 for Holi festival. Regular classes will resume from March 10, 2024. Students are requested to complete their pending assignments during the holiday period. Have a safe and colorful Holi!",
      priority: "Medium",
      publishDate: "2024-02-08",
      author: "Admin",
      isRead: true,
      category: "Holiday",
    },
    {
      id: 3,
      title: "New Physics Lab Equipment",
      content:
        "We have installed new physics lab equipment including digital oscilloscopes and advanced measuring instruments. Students of Class 11 and 12 can now perform more advanced experiments. Lab sessions will be rescheduled to accommodate the new equipment training.",
      priority: "Low",
      publishDate: "2024-02-05",
      author: "Dr. Priya Patel",
      isRead: true,
      category: "Facility",
    },
    {
      id: 4,
      title: "Parent-Teacher Meeting",
      content:
        "Parent-teacher meeting is scheduled for February 20, 2024 from 10:00 AM to 4:00 PM. Parents are requested to attend and discuss their child's academic progress with respective subject teachers. Please bring your child's progress report and fee receipt.",
      priority: "High",
      publishDate: "2024-02-03",
      author: "Mr. Rajesh Sharma",
      isRead: false,
      category: "Meeting",
    },
    {
      id: 5,
      title: "Library Timing Update",
      content:
        "Library timing has been extended from Monday to Friday. New timings: 8:00 AM to 8:00 PM. Students can now access library resources for longer hours. Weekend timing remains the same (9:00 AM to 5:00 PM).",
      priority: "Low",
      publishDate: "2024-01-30",
      author: "Librarian",
      isRead: true,
      category: "Facility",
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
      case "Exam":
        return <AlertCircle className="h-4 w-4" />
      case "Holiday":
        return <Calendar className="h-4 w-4" />
      case "Meeting":
        return <Users className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const filteredNotices = notices.filter(
    (notice) =>
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const unreadCount = notices.filter((notice) => !notice.isRead).length

  const stats = [
    { title: "Total Notices", value: notices.length.toString(), change: "All time" },
    { title: "Unread", value: unreadCount.toString(), change: "New notices" },
    { title: "This Week", value: "3", change: "Recent" },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="student" />

      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Notice Board</h1>
              <p className="text-gray-600">Stay updated with important announcements and notices</p>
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

            {/* Search and Filter */}
            <Card className="mb-6">
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search notices..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <select className="p-2 border border-gray-300 rounded-md">
                    <option>All Categories</option>
                    <option>Exam</option>
                    <option>Holiday</option>
                    <option>Meeting</option>
                    <option>Facility</option>
                  </select>
                  <select className="p-2 border border-gray-300 rounded-md">
                    <option>All Priorities</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Notices List */}
            <div className="space-y-4">
              {filteredNotices.map((notice) => (
                <Card
                  key={notice.id}
                  className={`hover:shadow-md transition-shadow ${!notice.isRead ? "border-l-4 border-l-blue-500" : ""}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          {getCategoryIcon(notice.category)}
                          <h3 className="text-lg font-semibold text-gray-900">{notice.title}</h3>
                        </div>
                        {!notice.isRead && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getPriorityColor(notice.priority)}>{notice.priority}</Badge>
                        <Badge variant="outline">{notice.category}</Badge>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4 leading-relaxed">{notice.content}</p>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {notice.publishDate}
                        </div>
                        <div>By {notice.author}</div>
                      </div>
                      {!notice.isRead && (
                        <button className="text-blue-600 hover:text-blue-700 font-medium">Mark as Read</button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredNotices.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No notices found</h3>
                  <p className="text-gray-600">Try adjusting your search terms or filters</p>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
