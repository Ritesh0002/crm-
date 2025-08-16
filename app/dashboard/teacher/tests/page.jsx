"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { Plus, Edit, Eye, Clock, FileText, Users, CheckCircle } from "lucide-react"

export default function TeacherTestsPage() {
  const myTests = [
    {
      id: 1,
      title: "Unit Test - Quadratic Equations",
      batch: "Class 10 - Science A",
      subject: "Mathematics",
      date: "2024-02-15",
      time: "10:00 AM",
      duration: 90,
      totalMarks: 100,
      type: "MCQ",
      status: "scheduled",
      participants: 25,
      questionsCount: 50,
    },
    {
      id: 2,
      title: "Weekly Test - Trigonometry",
      batch: "Class 11 - Science B",
      subject: "Mathematics",
      date: "2024-02-10",
      time: "2:00 PM",
      duration: 60,
      totalMarks: 50,
      type: "Written",
      status: "completed",
      participants: 22,
      questionsCount: 10,
    },
    {
      id: 3,
      title: "Monthly Test - Calculus",
      batch: "Class 12 - Science",
      subject: "Advanced Mathematics",
      date: "2024-02-08",
      time: "4:00 PM",
      duration: 120,
      totalMarks: 100,
      type: "Mixed",
      status: "evaluated",
      participants: 18,
      questionsCount: 25,
    },
  ]

  const pendingEvaluations = [
    {
      id: 1,
      testTitle: "Weekly Test - Trigonometry",
      batch: "Class 11 - Science B",
      submittedPapers: 22,
      totalPapers: 22,
      evaluatedPapers: 0,
      testDate: "2024-02-10",
    },
    {
      id: 2,
      testTitle: "Unit Test - Algebra",
      batch: "Class 10 - Science A",
      submittedPapers: 24,
      totalPapers: 25,
      evaluatedPapers: 15,
      testDate: "2024-02-05",
    },
  ]

  const recentResults = [
    {
      id: 1,
      testTitle: "Monthly Test - Calculus",
      batch: "Class 12 - Science",
      avgScore: 85,
      highestScore: 98,
      lowestScore: 65,
      passPercentage: 94,
      evaluatedOn: "2024-02-12",
    },
    {
      id: 2,
      testTitle: "Weekly Test - Geometry",
      batch: "Class 10 - Science A",
      avgScore: 78,
      highestScore: 92,
      lowestScore: 58,
      passPercentage: 88,
      evaluatedOn: "2024-02-08",
    },
  ]

  const stats = [
    {
      title: "Total Tests Created",
      value: "15",
      change: "+3 this month",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Pending Evaluations",
      value: "2",
      change: "Need attention",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Students Tested",
      value: "65",
      change: "This month",
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Completed Tests",
      value: "12",
      change: "Evaluated",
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
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Tests & Evaluations</h1>
                <p className="text-gray-600">Create tests, evaluate papers, and analyze results</p>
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
                <TabsTrigger value="tests">My Tests</TabsTrigger>
                <TabsTrigger value="evaluations">Pending Evaluations</TabsTrigger>
                <TabsTrigger value="results">Results Analysis</TabsTrigger>
              </TabsList>

              <TabsContent value="tests">
                <Card>
                  <CardHeader>
                    <CardTitle>My Tests</CardTitle>
                    <CardDescription>All tests created by you</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {myTests.map((test) => (
                        <div key={test.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
                            <div className="flex-1 mb-4 lg:mb-0">
                              <div className="flex items-center space-x-3 mb-2">
                                <h3 className="text-lg font-semibold text-gray-900">{test.title}</h3>
                                <Badge variant="secondary">{test.subject}</Badge>
                                <Badge variant="outline">{test.type}</Badge>
                                <Badge
                                  variant={
                                    test.status === "completed"
                                      ? "default"
                                      : test.status === "evaluated"
                                        ? "secondary"
                                        : "outline"
                                  }
                                >
                                  {test.status}
                                </Badge>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                                <div>
                                  <p>
                                    <strong>Batch:</strong> {test.batch}
                                  </p>
                                </div>
                                <div>
                                  <p>
                                    <strong>Date:</strong> {test.date} at {test.time}
                                  </p>
                                </div>
                                <div>
                                  <p>
                                    <strong>Duration:</strong> {test.duration} minutes
                                  </p>
                                </div>
                                <div>
                                  <p>
                                    <strong>Marks:</strong> {test.totalMarks} | Questions: {test.questionsCount}
                                  </p>
                                </div>
                              </div>
                              <div className="mt-2 text-sm text-gray-600">
                                <p>
                                  <strong>Participants:</strong> {test.participants} students
                                </p>
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                              <Button variant="outline" size="sm">
                                <Edit className="h-4 w-4 mr-1" />
                                Edit
                              </Button>
                              {test.status === "completed" && <Button size="sm">Start Evaluation</Button>}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="evaluations">
                <Card>
                  <CardHeader>
                    <CardTitle>Pending Evaluations</CardTitle>
                    <CardDescription>Tests waiting for your evaluation</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {pendingEvaluations.map((evaluation) => (
                        <div key={evaluation.id} className="border rounded-lg p-6 bg-orange-50 border-orange-200">
                          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
                            <div className="flex-1 mb-4 lg:mb-0">
                              <h3 className="text-lg font-semibold text-gray-900 mb-2">{evaluation.testTitle}</h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                                <div>
                                  <p>
                                    <strong>Batch:</strong> {evaluation.batch}
                                  </p>
                                  <p>
                                    <strong>Test Date:</strong> {evaluation.testDate}
                                  </p>
                                </div>
                                <div>
                                  <p>
                                    <strong>Submitted Papers:</strong> {evaluation.submittedPapers}/
                                    {evaluation.totalPapers}
                                  </p>
                                  <p>
                                    <strong>Evaluated:</strong> {evaluation.evaluatedPapers}/
                                    {evaluation.submittedPapers}
                                  </p>
                                </div>
                              </div>
                              <div className="mt-3">
                                <div className="flex justify-between text-sm text-gray-600 mb-1">
                                  <span>Evaluation Progress</span>
                                  <span>
                                    {evaluation.evaluatedPapers}/{evaluation.submittedPapers}
                                  </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-orange-500 h-2 rounded-full"
                                    style={{
                                      width: `${(evaluation.evaluatedPapers / evaluation.submittedPapers) * 100}%`,
                                    }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-1" />
                                View Papers
                              </Button>
                              <Button size="sm">Continue Evaluation</Button>
                            </div>
                          </div>
                        </div>
                      ))}
                      {pendingEvaluations.length === 0 && (
                        <div className="text-center py-8 text-gray-500">No pending evaluations</div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="results">
                <Card>
                  <CardHeader>
                    <CardTitle>Results Analysis</CardTitle>
                    <CardDescription>Performance analysis of completed tests</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {recentResults.map((result) => (
                        <div key={result.id} className="border rounded-lg p-6 bg-green-50 border-green-200">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900">{result.testTitle}</h3>
                              <p className="text-sm text-gray-600">
                                {result.batch} • Evaluated on {result.evaluatedOn}
                              </p>
                            </div>
                            <Badge variant="default">Completed</Badge>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="text-center p-3 bg-white rounded-lg">
                              <div className="text-2xl font-bold text-blue-600">{result.avgScore}%</div>
                              <div className="text-sm text-gray-600">Average Score</div>
                            </div>
                            <div className="text-center p-3 bg-white rounded-lg">
                              <div className="text-2xl font-bold text-green-600">{result.highestScore}%</div>
                              <div className="text-sm text-gray-600">Highest Score</div>
                            </div>
                            <div className="text-center p-3 bg-white rounded-lg">
                              <div className="text-2xl font-bold text-red-600">{result.lowestScore}%</div>
                              <div className="text-sm text-gray-600">Lowest Score</div>
                            </div>
                            <div className="text-center p-3 bg-white rounded-lg">
                              <div className="text-2xl font-bold text-purple-600">{result.passPercentage}%</div>
                              <div className="text-sm text-gray-600">Pass Rate</div>
                            </div>
                          </div>
                          <div className="flex justify-end mt-4">
                            <Button variant="outline" size="sm">
                              View Detailed Report
                            </Button>
                          </div>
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
