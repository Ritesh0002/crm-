"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { GraduationCap, ArrowRight, ArrowLeft } from "lucide-react"

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin",
    tutionName: "",
    tutionAddress: "",
  })
  const [errors, setErrors] = useState({})
  const [showToast, setShowToast] = useState(false)
  const router = useRouter()

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  const validateStep = (step) => {
    const newErrors = {}
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = "Name is required"
      if (!formData.email.trim()) newErrors.email = "Email is required"
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email"
      if (!formData.password) newErrors.password = "Password is required"
      else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters"
    }
    if (step === 2) {
      if (!formData.tutionName.trim()) newErrors.tutionName = "Tuition name is required"
      if (!formData.tutionAddress.trim()) newErrors.tutionAddress = "Tuition address is required"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep(currentStep)) setCurrentStep(2)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateStep(2)) {
      console.log("Registration completed:", formData)

      // 👉 Show toast
      setShowToast(true)

      // Hide toast automatically after 2s
      setTimeout(() => {
        setShowToast(false)
        router.push("/dashboard/admin/login")
      }, 2000)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <GraduationCap className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Register Your Tuition</h2>
          <p className="text-gray-500">Create your account to get started</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center space-x-4 mt-6">
          <div className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= 1 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"
              }`}
            >
              1
            </div>
            <span
              className={`ml-2 text-sm ${
                currentStep >= 1 ? "text-blue-600 font-medium" : "text-gray-500"
              }`}
            >
              Personal Info
            </span>
          </div>
          <div className={`w-12 h-0.5 ${currentStep >= 2 ? "bg-blue-600" : "bg-gray-300"}`}></div>
          <div className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= 2 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"
              }`}
            >
              2
            </div>
            <span
              className={`ml-2 text-sm ${
                currentStep >= 2 ? "text-blue-600 font-medium" : "text-gray-500"
              }`}
            >
              Tuition Info
            </span>
          </div>
        </div>

        {/* Step 1 */}
        {currentStep === 1 && (
          <div className="space-y-4 mt-6">
            <div>
              <label className="block text-sm font-medium">Name *</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={`w-full border rounded-lg px-4 py-2 ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium">Email *</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={`w-full border rounded-lg px-4 py-2 ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium">Password *</label>
              <input
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className={`w-full border rounded-lg px-4 py-2 ${
                  errors.password ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium">Role</label>
              <select
                value={formData.role}
                onChange={(e) => handleInputChange("role", e.target.value)}
                className="w-full border rounded-lg px-4 py-2 border-gray-300"
              >
                <option value="admin">Admin</option>
                <option value="teacher">Teacher</option>
                <option value="manager">Manager</option>
              </select>
            </div>

            <div className="flex justify-between pt-4">
              <Link href="/login" className="px-4 py-2 border rounded-lg">
                Back to Login
              </Link>
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center"
              >
                Next Step <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {currentStep === 2 && (
          <form onSubmit={handleSubmit} className="space-y-4 mt-6">
            <div>
              <label className="block text-sm font-medium">Tuition Name *</label>
              <input
                type="text"
                placeholder="Enter tuition name"
                value={formData.tutionName}
                onChange={(e) => handleInputChange("tutionName", e.target.value)}
                className={`w-full border rounded-lg px-4 py-2 ${
                  errors.tutionName ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.tutionName && <p className="text-sm text-red-500">{errors.tutionName}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium">Tuition Address *</label>
              <input
                type="text"
                placeholder="Enter address"
                value={formData.tutionAddress}
                onChange={(e) => handleInputChange("tutionAddress", e.target.value)}
                className={`w-full border rounded-lg px-4 py-2 ${
                  errors.tutionAddress ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.tutionAddress && <p className="text-sm text-red-500">{errors.tutionAddress}</p>}
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="px-4 py-2 border rounded-lg flex items-center"
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Previous Step
              </button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                Create Account
              </button>
            </div>
          </form>
        )}
      </div>

      {/* ✅ Toast Notification (Top Right) */}
      {showToast && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg">
          ✅ Account Created Successfully!
        </div>
      )}
    </div>
  )
}
