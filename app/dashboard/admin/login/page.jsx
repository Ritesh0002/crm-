"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { GraduationCap, Mail, Lock } from "lucide-react"

export default function LoginPage() {
  const [loginData, setLoginData] = useState({ email: "", password: "" })
  const [errors, setErrors] = useState({})
  const router = useRouter()

  const handleLoginChange = (field, value) => {
    setLoginData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  const validateLogin = () => {
    const newErrors = {}
    if (!loginData.email.trim()) newErrors.email = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(loginData.email)) newErrors.email = "Invalid email"
    if (!loginData.password) newErrors.password = "Password is required"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (validateLogin()) {
      console.log("Login attempt:", loginData)

      // ✅ Dummy credential check (replace with your backend logic later)
      if (loginData.email === "test@demo.com" && loginData.password === "123456") {
        router.push("/dashboard/admin") // 👈 replace this with your real CRM path
      } else {
        setErrors({ general: "Invalid credentials" })
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <GraduationCap className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-gray-500">Sign in to your tuition management account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 mt-6">
          {errors.general && <p className="text-sm text-red-500 text-center">{errors.general}</p>}

          <div>
            <label className="block text-sm font-medium">Email Address</label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="email"
                placeholder="Enter your email"
                value={loginData.email}
                onChange={(e) => handleLoginChange("email", e.target.value)}
                className={`w-full border rounded-lg px-10 py-2 ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>
            {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Password</label>
            <div className="relative mt-1">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="password"
                placeholder="Enter your password"
                value={loginData.password}
                onChange={(e) => handleLoginChange("password", e.target.value)}
                className={`w-full border rounded-lg px-10 py-2 ${
                  errors.password ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>
            {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
          </div>

          <button type="submit" className="w-full h-11 bg-blue-600 text-white rounded-lg font-medium">
            Sign In
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <Link href="/dashboard/admin/registration" className="text-blue-600 hover:underline font-medium">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
