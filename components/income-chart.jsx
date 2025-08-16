"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { month: "Jan", income: 45000 },
  { month: "Feb", income: 52000 },
  { month: "Mar", income: 48000 },
  { month: "Apr", income: 61000 },
  { month: "May", income: 55000 },
  { month: "Jun", income: 67000 },
]

export default function IncomeChart() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, "Income"]} />
          <Bar dataKey="income" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
