"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  DollarSign,
  FileText,
  BookOpen,
  Bell,
  Menu,
  X,
  LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const menuItems = {
  admin: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/admin" },
    { icon: Users, label: "Students", href: "/dashboard/admin/students" },
    { icon: GraduationCap, label: "Teachers", href: "/dashboard/admin/teachers" },
    { icon: DollarSign, label: "Fees", href: "/dashboard/admin/fees" },
    { icon: FileText, label: "Tests & Results", href: "/dashboard/admin/tests" },
    { icon: BookOpen, label: "Study Material", href: "/dashboard/admin/materials" },
    { icon: Bell, label: "Notice Board", href: "/dashboard/admin/notices" },
  ],
  teacher: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/teacher" },
    { icon: Users, label: "My Batches", href: "/dashboard/teacher/batches" },
    { icon: FileText, label: "Tests", href: "/dashboard/teacher/tests" },
    { icon: BookOpen, label: "Materials", href: "/dashboard/teacher/materials" },
    { icon: Bell, label: "Notices", href: "/dashboard/teacher/notices" },
  ],
  student: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/student" },
    { icon: FileText, label: "Tests", href: "/dashboard/student/tests" },
    { icon: BookOpen, label: "Materials", href: "/dashboard/student/materials" },
    { icon: Bell, label: "Notices", href: "/dashboard/student/notices" },
  ],
  parent: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/parent" },
    { icon: DollarSign, label: "Fees", href: "/dashboard/parent/fees" },
    { icon: FileText, label: "Results", href: "/dashboard/parent/results" },
    { icon: Bell, label: "Notices", href: "/dashboard/parent/notices" },
  ],
}

export default function Sidebar({ role = "student" }) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const items = menuItems[role] || menuItems.student

  const handleLogout = () => {
    // Clear local storage or cookies
    localStorage.removeItem("token")
    localStorage.removeItem("user") // if you stored user data

    // Redirect to login page
    router.push("/dashboard/admin/login")
  }

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static md:inset-0`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16 px-4 bg-blue-600 text-white">
            <GraduationCap className="h-8 w-8 mr-2" />
            <span className="text-xl font-bold">Tuition CRM</span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {items.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* User info and logout */}
          <div className="p-4 border-t">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-semibold text-sm">
                  {role.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">John Doe</p>
                <p className="text-xs text-gray-500 capitalize">{role}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
