"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Sidebar from "@/components/sidebar"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Search, Plus, Download, Receipt, DollarSign, TrendingUp, Users } from "lucide-react"

const collectionData = [
  { month: "Jan", amount: 45000 },
  { month: "Feb", amount: 52000 },
  { month: "Mar", amount: 48000 },
  { month: "Apr", amount: 61000 },
  { month: "May", amount: 55000 },
  { month: "Jun", amount: 67000 },
]

export default function FeesPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const feeRecords = [
    {
      id: 1,
      studentName: "Rahul Sharma",
      batch: "Class 10 - Science",
      amount: 5000,
      dueDate: "2024-01-31",
      paidDate: "2024-01-28",
      status: "Paid",
      method: "Online",
    },
    {
      id: 2,
      studentName: "Priya Patel",
      batch: "Class 12 - Commerce",
      amount: 4500,
      dueDate: "2024-01-31",
      paidDate: null,
      status: "Due",
      method: null,
    },
    {
      id: 3,
      studentName: "Amit Kumar",
      batch: "Class 11 - Science",
      amount: 5000,
      dueDate: "2024-01-31",
      paidDate: "2024-01-30",
      status: "Paid",
      method: "Cash",
    },
  ]

  const stats = [
    {
      title: "Total Collection",
      value: "₹67,000",
      change: "+12%",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Pending Fees",
      value: "₹18,500",
      change: "8 students",
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Paid Students",
      value: "145",
      change: "81%",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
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
                <h1 className="text-3xl font-bold text-gray-900">Fee Management</h1>
                <p className="text-gray-600">Track payments, generate receipts, and manage fee collection</p>
              </div>
              <Button className="mt-4 sm:mt-0">
                <Plus className="h-4 w-4 mr-2" />
                Add Payment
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

            <Tabs defaultValue="payments" className="space-y-6">
              <TabsList>
                <TabsTrigger value="payments">Payment Records</TabsTrigger>
                <TabsTrigger value="collection">Collection Chart</TabsTrigger>
                <TabsTrigger value="receipts">Generate Receipts</TabsTrigger>
              </TabsList>

              <TabsContent value="payments">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                      <div>
                        <CardTitle>Payment Records</CardTitle>
                        <CardDescription>Track all fee payments and due amounts</CardDescription>
                      </div>
                      <div className="flex space-x-2 w-full sm:w-auto">
                        <div className="relative flex-1 sm:flex-none">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            placeholder="Search payments..."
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
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Batch</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Amount</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Due Date</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {feeRecords.map((record) => (
                            <tr key={record.id} className="border-b hover:bg-gray-50">
                              <td className="py-4 px-4">
                                <div className="font-medium text-gray-900">{record.studentName}</div>
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant="secondary">{record.batch}</Badge>
                              </td>
                              <td className="py-4 px-4">
                                <div className="font-medium">₹{record.amount.toLocaleString()}</div>
                                {record.method && <div className="text-sm text-gray-500">{record.method}</div>}
                              </td>
                              <td className="py-4 px-4">
                                <div>{record.dueDate}</div>
                                {record.paidDate && (
                                  <div className="text-sm text-green-600">Paid: {record.paidDate}</div>
                                )}
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant={record.status === "Paid" ? "default" : "destructive"}>
                                  {record.status}
                                </Badge>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex space-x-2">
                                  <Button variant="ghost" size="sm">
                                    <Receipt className="h-4 w-4" />
                                  </Button>
                                  {record.status === "Due" && (
                                    <Button variant="ghost" size="sm" className="text-green-600">
                                      Mark Paid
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

              <TabsContent value="collection">
                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Collection Chart</CardTitle>
                    <CardDescription>Track fee collection trends over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={collectionData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, "Collection"]} />
                          <Line
                            type="monotone"
                            dataKey="amount"
                            stroke="#10b981"
                            strokeWidth={3}
                            dot={{ fill: "#10b981", strokeWidth: 2, r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="receipts">
                <Card>
                  <CardHeader>
                    <CardTitle>Generate Receipts</CardTitle>
                    <CardDescription>Create and download fee receipts</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Select Student</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Choose a student...</option>
                            <option>Rahul Sharma</option>
                            <option>Priya Patel</option>
                            <option>Amit Kumar</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                          <Input type="number" placeholder="Enter amount" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                          <select className="w-full p-2 border border-gray-300 rounded-md">
                            <option>Cash</option>
                            <option>Online</option>
                            <option>Cheque</option>
                          </select>
                        </div>
                        <Button className="w-full">
                          <Receipt className="h-4 w-4 mr-2" />
                          Generate Receipt
                        </Button>
                      </div>
                      <div className="bg-gray-50 p-6 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-4">Receipt Preview</h3>
                        <div className="bg-white p-4 rounded border-2 border-dashed border-gray-300">
                          <p className="text-center text-gray-500">Receipt preview will appear here</p>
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
