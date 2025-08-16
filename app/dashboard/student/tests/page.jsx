"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { Clock, FileText, Trophy, TrendingUp, Play, Eye, Download } from "lucide-react"

const performanceData = [
  { subject: "Math", marks: 85 },
  { subject: "Physics", marks: 78 },
  { subject: "Chemistry", marks: 92 },
  { subject: "Biology", marks: 88 },
  { subject: "English", marks: 76 },
]

const progressData = [
  { month: "Jan", score: 75 },
  { month: "Feb", score: 78 },
  { month: "Mar", score: 82 },
  { month: "Apr", score: 79 },
  { month: "May", score: 85 },
  { month: "Jun", score: 88 },
]

export default function StudentTestsPage() {
  const upcomingTests = [
    {
      id: 1,
      title: "Unit Test - Quadratic Equations",
      subject: "Mathematics",
      date: "2024-02-15",
      time: "10:00 AM",
      duration: 90,
      totalMarks: 100,
      type: "MCQ",
      syllabus: "Chapters 1-3: Quadratic Equations, Polynomials",
      status: "upcoming",
    },
    {
      id: 2,
      title: "Weekly Test - Motion & Force",
      subject: "Physics",
      date: "2024-02-18",
      time: "2:00 PM",
      duration: 60,
      totalMarks: 50,
      type: "Written",
      syllabus: "Motion in straight line, Laws of Motion",
      status: "upcoming",
    },
    {
      id: 3,
      title: "Practical Test - Lab Experiments",
      subject: "Chemistry",
      date: "2024-02-20",
      time: "11:00 AM",
      duration: 120,
      totalMarks: 30,
      type: "Practical",
      syllabus: "Salt Analysis, Organic Compounds",
      status: "upcoming",
    },
  ]

  const completedTests = [
    {
      id: 1,
      title: "Monthly Test - Organic Chemistry",
      subject: "Chemistry",
      date: "2024-02-08",
      marksObtained: 92,
      totalMarks: 100,
      percentage: 92,
      grade: "A+",
      rank: 1,
      status: "evaluated",
    },
    {
      id: 2,
      title: "Weekly Test - Trigonometry",
      subject: "Mathematics",
      date: "2024-02-05",
      marksObtained: 42,
      totalMarks: 50,
      percentage: 84,
      grade: "A",
      rank: 3,
      status: "evaluated",
    },
    {
      id: 3,
      title: "Unit Test - Cell Biology",
      subject: "Biology",
      date: "2024-02-01",
      marksObtained: 44,
      totalMarks: 50,
      percentage: 88,
      grade: "A",
      rank: 2,
      status: "evaluated",
    },
  ]

  const stats = [
    {
      title: "Upcoming Tests",
      value: "3",
      change: "This week",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Tests Completed",
      value: "12",
      change: "This month",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Average Score",
      value: "88%",
      change: "+5% improvement",
      icon: Trophy,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Class Rank",
      value: "#3",
      change: "Out of 25",
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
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
              <h1 className="text-3xl font-bold text-gray-900">Tests & Examinations</h1>
              <p className="text-gray-600">View upcoming tests, take online tests, and check your results</p>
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

            <Tabs defaultValue="upcoming" className="space-y-6">
              <TabsList>
                <TabsTrigger value="upcoming">Upcoming Tests</TabsTrigger>
                <TabsTrigger value="results">My Results</TabsTrigger>
                <TabsTrigger value="performance">Performance Analysis</TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming">
                <div className="space-y-6">
                  {upcomingTests.map((test) => (
                    <Card key={test.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
                          <div className="flex-1 mb-4 lg:mb-0">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-xl font-semibold text-gray-900">{test.title}</h3>
                              <Badge variant="secondary">{test.subject}</Badge>
                              <Badge variant="outline">{test.type}</Badge>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                              <div>
                                <p>
                                  <strong>Date:</strong> {test.date}
                                </p>
                                <p>
                                  <strong>Time:</strong> {test.time}
                                </p>
                              </div>
                              <div>
                                <p>
                                  <strong>Duration:</strong> {test.duration} minutes
                                </p>
                                <p>
                                  <strong>Total Marks:</strong> {test.totalMarks}
                                </p>
                              </div>
                            </div>
                            <div className="mt-3">
                              <p className="text-sm text-gray-600">
                                <strong>Syllabus:</strong> {test.syllabus}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline">
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                            <Button>
                              <Play className="h-4 w-4 mr-2" />
                              Start Test
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="results">
                <Card>
                  <CardHeader>
                    <CardTitle>My Test Results</CardTitle>
                    <CardDescription>View your completed test results and performance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Test</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Subject</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Date</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Marks</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Grade</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Rank</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {completedTests.map((test) => (
                            <tr key={test.id} className="border-b hover:bg-gray-50">
                              <td className="py-4 px-4">
                                <div className="font-medium text-gray-900">{test.title}</div>
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant="secondary">{test.subject}</Badge>
                              </td>
                              <td className="py-4 px-4">
                                <div className="text-sm text-gray-900">{test.date}</div>
                              </td>
                              <td className="py-4 px-4">
                                <div>
                                  <div className="font-medium">
                                    {test.marksObtained}/{test.totalMarks}
                                  </div>
                                  <div className="text-sm text-gray-600">{test.percentage}%</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant={test.grade.includes("A") ? "default" : "secondary"}>{test.grade}</Badge>
                              </td>
                              <td className="py-4 px-4">
                                <div className="font-medium">#{test.rank}</div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex space-x-2">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Download className="h-4 w-4" />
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

              <TabsContent value="performance">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Subject-wise Performance</CardTitle>
                      <CardDescription>Your latest test marks by subject</CardDescription>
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

                  <Card>
                    <CardHeader>
                      <CardTitle>Progress Over Time</CardTitle>
                      <CardDescription>Your test scores trend over the last 6 months</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={progressData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip formatter={(value) => [`${value}%`, "Score"]} />
                            <Line
                              type="monotone"
                              dataKey="score"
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

                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                    <CardDescription>Detailed analysis of your academic performance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">A</div>
                        <div className="text-sm text-gray-600">Overall Grade</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">88%</div>
                        <div className="text-sm text-gray-600">Average Score</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">#3</div>
                        <div className="text-sm text-gray-600">Class Rank</div>
                      </div>
                    </div>
                    <div className="mt-6">
                      <h4 className="font-medium text-gray-900 mb-3">Strengths & Areas for Improvement</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="text-sm font-medium text-green-600 mb-2">Strengths</h5>
                          <ul className="text-sm text-gray-600 space-y-1">
                            <li>• Excellent in Chemistry (92% average)</li>
                            <li>• Consistent performance in Biology</li>
                            <li>• Good problem-solving skills</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="text-sm font-medium text-orange-600 mb-2">Areas for Improvement</h5>
                          <ul className="text-sm text-gray-600 space-y-1">
                            <li>• Focus more on English literature</li>
                            <li>• Practice more Physics numericals</li>
                            <li>• Time management in exams</li>
                          </ul>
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
