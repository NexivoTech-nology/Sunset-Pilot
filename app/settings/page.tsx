'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  Bell, 
  CreditCard, 
  Plane,
  ArrowLeft,
  Save,
  Eye,
  EyeOff
} from 'lucide-react'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

interface UserProfile {
  id: string
  user_id: string
  student_number: string
  first_name: string
  last_name: string
  email: string
  phone: string
  address: string
  emergency_contact_name: string
  emergency_contact_phone: string
  medical_certificate: string
  flight_experience: string
  preferences: {
    email_notifications: boolean
    sms_notifications: boolean
    flight_reminders: boolean
    weather_alerts: boolean
  }
}

export default function Settings() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPasswords, setShowPasswords] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  // Password strength calculation
  const getPasswordStrength = (password: string) => {
    if (!password) return { score: 0, text: '', color: '' }
    
    let score = 0
    const checks = {
      length: password.length >= 8,
      length12: password.length >= 12,
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      numbers: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }
    
    // Calculate score based on criteria
    if (checks.length) score += 1
    if (checks.length12) score += 1
    if (checks.lowercase) score += 1
    if (checks.uppercase) score += 1
    if (checks.numbers) score += 1
    if (checks.special) score += 1
    
    // Determine strength text and color
    let text = '', color = ''
    if (score <= 2) {
      text = 'Weak'
      color = 'bg-red-500'
    } else if (score <= 4) {
      text = 'Fair'
      color = 'bg-yellow-500'
    } else {
      text = 'Strong'
      color = 'bg-green-500'
    }
    
    return { score, text, color }
  }

  const passwordStrength = getPasswordStrength(newPassword)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    if (!isSupabaseConfigured) {
      // Check if there's saved profile data in localStorage first
      const savedProfile = localStorage.getItem('userProfile')
      if (savedProfile) {
        try {
          const parsedProfile = JSON.parse(savedProfile)
          setProfile(parsedProfile)
          setLoading(false)
          return
        } catch (error) {
          console.error('Error parsing saved profile:', error)
        }
      }

      // Use the same demo data as dashboard
      const demoStudent = {
        id: 'demo-student',
        user_id: 'demo-user',
        student_number: 'SS-2024-001',
        program_id: 'demo-program',
        total_hours_flown: 87.5,
        status: 'active',
        user: {
          first_name: 'John',
          last_name: 'Doe',
          email: 'student@sunstate.demo'
        },
        program: {
          name: 'Commercial Pilot',
          required_hours: 250
        }
      }

      setProfile({
        id: demoStudent.id,
        user_id: demoStudent.user_id,
        student_number: demoStudent.student_number,
        first_name: demoStudent.user.first_name,
        last_name: demoStudent.user.last_name,
        email: demoStudent.user.email,
        phone: '(555) 123-4567',
        address: '123 Aviation Way, Orlando, FL 32801',
        emergency_contact_name: 'Jane Doe',
        emergency_contact_phone: '(555) 987-6543',
        medical_certificate: 'FAA Class 3 - Valid until 2025-12-31',
        flight_experience: `${demoStudent.total_hours_flown} total hours, 20 solo hours - ${demoStudent.program.name} Program`,
        preferences: {
          email_notifications: true,
          sms_notifications: false,
          flight_reminders: true,
          weather_alerts: true
        }
      })
      setLoading(false)
      return
    }

    try {
      const { data: { user } } = await supabase!.auth.getUser()
      if (!user) {
        setErrorMessage('Please log in to view settings')
        setLoading(false)
        return
      }

      // In production, fetch actual student data from database
      // For now, use mock data that matches the dashboard structure
      setProfile({
        id: user.id,
        user_id: user.id,
        student_number: 'SS-2024-001',
        first_name: 'John',
        last_name: 'Doe',
        email: user.email || 'student@sunstate.demo',
        phone: '(555) 123-4567',
        address: '123 Aviation Way, Orlando, FL 32801',
        emergency_contact_name: 'Jane Doe',
        emergency_contact_phone: '(555) 987-6543',
        medical_certificate: 'FAA Class 3 - Valid until 2025-12-31',
        flight_experience: '87.5 total hours, 20 solo hours - Commercial Pilot Program',
        preferences: {
          email_notifications: true,
          sms_notifications: false,
          flight_reminders: true,
          weather_alerts: true
        }
      })
    } catch (error) {
      console.error('Error fetching profile:', error)
      setErrorMessage('Failed to load profile data')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveProfile = async () => {
    if (!profile) return

    setSaving(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      // In production, save to database via Supabase
      // For demo mode, simulate saving with a delay
      await new Promise(resolve => setTimeout(resolve, 1500)) // Simulate API call
      
      // Store updated profile in localStorage for demo persistence
      if (!isSupabaseConfigured) {
        localStorage.setItem('userProfile', JSON.stringify(profile))
      }
      
      setSuccessMessage('Profile updated successfully! Your changes have been saved.')
      setTimeout(() => setSuccessMessage(''), 5000)
    } catch (error) {
      console.error('Error saving profile:', error)
      setErrorMessage('Failed to update profile. Please try again.')
      setTimeout(() => setErrorMessage(''), 5000)
    } finally {
      setSaving(false)
    }
  }

  const handlePasswordChange = async () => {
    // Clear previous messages
    setErrorMessage('')
    setSuccessMessage('')

    // Validation checks
    if (!currentPassword) {
      setErrorMessage('Please enter your current password')
      setTimeout(() => setErrorMessage(''), 3000)
      return
    }

    if (!newPassword) {
      setErrorMessage('Please enter a new password')
      setTimeout(() => setErrorMessage(''), 3000)
      return
    }

    if (newPassword.length < 8) {
      setErrorMessage('Password must be at least 8 characters long')
      setTimeout(() => setErrorMessage(''), 3000)
      return
    }

    if (passwordStrength.score < 3) {
      setErrorMessage('Password is too weak. Please include uppercase, lowercase, numbers, and special characters.')
      setTimeout(() => setErrorMessage(''), 5000)
      return
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('New passwords do not match')
      setTimeout(() => setErrorMessage(''), 3000)
      return
    }

    if (currentPassword === newPassword) {
      setErrorMessage('New password must be different from current password')
      setTimeout(() => setErrorMessage(''), 3000)
      return
    }

    setSaving(true)

    try {
      // In production, update password via Supabase Auth
      // For demo mode, simulate password change
      await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API call
      
      // Store password change in localStorage for demo persistence
      if (!isSupabaseConfigured) {
        localStorage.setItem('passwordChanged', 'true')
        localStorage.setItem('passwordTimestamp', new Date().toISOString())
        localStorage.setItem('passwordStrength', passwordStrength.text)
      }
      
      setSuccessMessage(`Password changed successfully! Your password strength is ${passwordStrength.text}.`)
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setShowPasswordForm(false)
      setTimeout(() => setSuccessMessage(''), 5000)
    } catch (error) {
      console.error('Error changing password:', error)
      setErrorMessage('Failed to change password. Please try again.')
      setTimeout(() => setErrorMessage(''), 5000)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading settings...</p>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-4">
            <h2 className="text-red-800 font-semibold mb-2">Error</h2>
            <p className="text-red-600">{errorMessage || 'Unable to load profile'}</p>
          </div>
          <Link href="/dashboard" className="text-blue-600 hover:text-blue-700 underline">
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>
            <div className="h-6 w-px bg-gray-300"></div>
            <h1 className="text-xl font-semibold">Account Settings</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Plane className="h-6 w-6 text-blue-600" />
            <span className="text-lg font-bold">SunState Aviation</span>
          </div>
        </div>
      </header>

      {/* Success/Error Messages */}
      {successMessage && (
        <div className="container mx-auto px-4 pt-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              <p className="text-green-800">{successMessage}</p>
            </div>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="container mx-auto px-4 pt-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-red-600 rounded-full"></div>
              <p className="text-red-800">{errorMessage}</p>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-6">
                <User className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-semibold">Personal Information</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={profile.first_name}
                    onChange={(e) => setProfile({...profile, first_name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={profile.last_name}
                    onChange={(e) => setProfile({...profile, last_name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="h-4 w-4 inline mr-1" />
                    Email
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="h-4 w-4 inline mr-1" />
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="h-4 w-4 inline mr-1" />
                    Address
                  </label>
                  <input
                    type="text"
                    value={profile.address}
                    onChange={(e) => setProfile({...profile, address: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Shield className="h-5 w-5 text-red-600" />
                <h2 className="text-xl font-semibold">Emergency Contact</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    value={profile.emergency_contact_name}
                    onChange={(e) => setProfile({...profile, emergency_contact_name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={profile.emergency_contact_phone}
                    onChange={(e) => setProfile({...profile, emergency_contact_phone: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Flight Information */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Plane className="h-5 w-5 text-green-600" />
                <h2 className="text-xl font-semibold">Flight Information</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Student Number
                  </label>
                  <input
                    type="text"
                    value={profile.student_number}
                    disabled
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Medical Certificate
                  </label>
                  <input
                    type="text"
                    value={profile.medical_certificate}
                    onChange={(e) => setProfile({...profile, medical_certificate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Flight Experience
                  </label>
                  <textarea
                    value={profile.flight_experience}
                    onChange={(e) => setProfile({...profile, flight_experience: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Bell className="h-5 w-5 text-purple-600" />
                <h2 className="text-xl font-semibold">Notification Preferences</h2>
              </div>
              
              <div className="space-y-4">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.preferences.email_notifications}
                    onChange={(e) => setProfile({
                      ...profile, 
                      preferences: {...profile.preferences, email_notifications: e.target.checked}
                    })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-700">Email notifications</span>
                </label>
                
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.preferences.sms_notifications}
                    onChange={(e) => setProfile({
                      ...profile, 
                      preferences: {...profile.preferences, sms_notifications: e.target.checked}
                    })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-700">SMS notifications</span>
                </label>
                
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.preferences.flight_reminders}
                    onChange={(e) => setProfile({
                      ...profile, 
                      preferences: {...profile.preferences, flight_reminders: e.target.checked}
                    })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-700">Flight reminders</span>
                </label>
                
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.preferences.weather_alerts}
                    onChange={(e) => setProfile({
                      ...profile, 
                      preferences: {...profile.preferences, weather_alerts: e.target.checked}
                    })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-700">Weather alerts</span>
                </label>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Shield className="h-5 w-5 text-orange-600" />
                <h2 className="text-xl font-semibold">Security Settings</h2>
              </div>
              
              {!showPasswordForm ? (
                <button
                  onClick={() => setShowPasswordForm(true)}
                  className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
                >
                  Change Password
                </button>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPasswords ? "text" : "password"}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10"
                        placeholder="Enter current password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPasswords(!showPasswords)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPasswords ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Password
                    </label>
                    <input
                      type={showPasswords ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter new password"
                    />
                    
                    {/* Password Strength Bar */}
                    {newPassword && (
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Password Strength:</span>
                          <span className={`font-medium ${
                            passwordStrength.text === 'Weak' ? 'text-red-600' :
                            passwordStrength.text === 'Fair' ? 'text-yellow-600' :
                            'text-green-600'
                          }`}>
                            {passwordStrength.text}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                          <div 
                            className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.color}`}
                            style={{ width: `${(passwordStrength.score / 6) * 100}%` }}
                          />
                        </div>
                        <div className="text-xs text-gray-500 space-y-1">
                          <div className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full ${newPassword.length >= 8 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                            <span>At least 8 characters</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full ${/[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                            <span>Upper and lowercase letters</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full ${/\d/.test(newPassword) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                            <span>At least one number</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full ${/[!@#$%^&*(),.?":{}|<>]/.test(newPassword) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                            <span>Special character</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type={showPasswords ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Confirm new password"
                    />
                    {confirmPassword && newPassword && (
                      <div className="mt-1">
                        {confirmPassword === newPassword ? (
                          <div className="flex items-center space-x-1 text-green-600 text-xs">
                            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                            <span>Passwords match</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-1 text-red-600 text-xs">
                            <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                            <span>Passwords do not match</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex space-x-3 pt-2">
                    <button
                      onClick={handlePasswordChange}
                      disabled={saving || !currentPassword || !newPassword || !confirmPassword || passwordStrength.score < 3}
                      className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                    >
                      {saving ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          <span>Changing...</span>
                        </>
                      ) : (
                        <>
                          <Shield className="h-4 w-4" />
                          <span>Change Password</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => {
                        setShowPasswordForm(false)
                        setCurrentPassword('')
                        setNewPassword('')
                        setConfirmPassword('')
                        setErrorMessage('')
                        setSuccessMessage('')
                      }}
                      disabled={saving}
                      className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSaveProfile}
              disabled={saving}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2 disabled:opacity-50"
            >
              <Save className="h-5 w-5" />
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
