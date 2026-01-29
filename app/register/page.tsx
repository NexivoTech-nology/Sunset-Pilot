'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import Link from 'next/link'
import { 
  Plane, 
  Eye, 
  EyeOff, 
  User, 
  Users, 
  Shield, 
  Mail, 
  Phone, 
  ArrowLeft, 
  Key,
  CheckCircle,
  AlertTriangle,
  Lock,
  UserCheck
} from 'lucide-react'

type UserRole = 'student' | 'team' | 'manager'

interface RegistrationData {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  confirmPassword: string
  securityCode?: string
  inviteCode?: string
}

interface PasswordStrength {
  score: number
  feedback: string[]
  color: string
  text: string
}

export default function RegisterPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('student')
  const [formData, setFormData] = useState<RegistrationData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    securityCode: '',
    inviteCode: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showSecurityCode, setShowSecurityCode] = useState(false)
  const [showInviteCode, setShowInviteCode] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>({
    score: 0,
    feedback: [],
    color: 'bg-gray-300',
    text: ''
  })
  const [registrationAttempts, setRegistrationAttempts] = useState(0)
  const [isLocked, setIsLocked] = useState(false)
  const [lockTimeRemaining, setLockTimeRemaining] = useState(0)
  const router = useRouter()

  // Role-specific requirements
  const roleRequirements = {
    student: {
      needsInvite: false,
      needsSecurityCode: false,
      description: 'Join as a flight student'
    },
    team: {
      needsInvite: true,
      needsSecurityCode: true,
      description: 'Join as instructor or staff'
    },
    manager: {
      needsInvite: true,
      needsSecurityCode: true,
      description: 'Join as management staff'
    }
  }

  // Check if registration is locked due to failed attempts
  const checkRegistrationLock = () => {
    if (typeof window !== 'undefined') {
      const lockData = localStorage.getItem('registrationLock')
      if (lockData) {
        const { timestamp, attempts } = JSON.parse(lockData)
        const lockDuration = 30 * 60 * 1000 // 30 minutes for registration
        const timeElapsed = Date.now() - timestamp
        
        if (timeElapsed < lockDuration) {
          setIsLocked(true)
          setLockTimeRemaining(Math.ceil((lockDuration - timeElapsed) / 60000))
          return true
        } else {
          localStorage.removeItem('registrationLock')
          setRegistrationAttempts(0)
          setIsLocked(false)
        }
      }
    }
    return false
  }

  useState(() => {
    checkRegistrationLock()
  })

  const calculatePasswordStrength = (password: string): PasswordStrength => {
    let score = 0
    const feedback: string[] = []
    
    // Length check
    if (password.length >= 8) {
      score += 1
    } else {
      feedback.push('Password must be at least 8 characters')
    }
    
    if (password.length >= 12) {
      score += 1
    }
    
    // Uppercase letter
    if (/[A-Z]/.test(password)) {
      score += 1
    } else {
      feedback.push('Include uppercase letter')
    }
    
    // Lowercase letter
    if (/[a-z]/.test(password)) {
      score += 1
    } else {
      feedback.push('Include lowercase letter')
    }
    
    // Number
    if (/\d/.test(password)) {
      score += 1
    } else {
      feedback.push('Include number')
    }
    
    // Special character
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      score += 1
    } else {
      feedback.push('Include special character')
    }
    
    // Determine color and text based on score
    let color = 'bg-red-500'
    let text = 'Weak'
    
    if (score >= 5) {
      color = 'bg-green-500'
      text = 'Strong'
    } else if (score >= 3) {
      color = 'bg-yellow-500'
      text = 'Fair'
    } else if (score >= 1) {
      color = 'bg-orange-500'
      text = 'Weak'
    } else {
      color = 'bg-red-500'
      text = 'Very Weak'
    }
    
    return {
      score: Math.min(score, 6),
      feedback,
      color,
      text
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFormData = {
      ...formData,
      [e.target.name]: e.target.value
    }
    setFormData(newFormData)
    
    // Calculate password strength when password changes
    if (e.target.name === 'password') {
      setPasswordStrength(calculatePasswordStrength(e.target.value))
    }
  }

  const validateRegistration = (): boolean => {
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      setError('Please fill in all required fields')
      return false
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address')
      return false
    }

    // Password validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return false
    }

    if (passwordStrength.score < 4) {
      setError('Password is not strong enough. Please include uppercase, lowercase, numbers, and special characters.')
      return false
    }

    // Role-specific validation
    const requirements = roleRequirements[selectedRole]
    
    if (requirements.needsInvite && !formData.inviteCode) {
      setError('Invite code is required for this role')
      return false
    }

    if (requirements.needsSecurityCode && !formData.securityCode) {
      setError('Security code is required for this role')
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (checkRegistrationLock()) {
      return
    }

    if (!validateRegistration()) {
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    // Validate password strength
    if (passwordStrength.score < 4) {
      setError('Password is not strong enough. Please include uppercase, lowercase, numbers, and special characters.')
      setLoading(false)
      return
    }

    try {
      // Demo mode registration
      if (!isSupabaseConfigured) {
        // Simulate registration validation
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Validate invite codes for team/manager
        if (selectedRole === 'team' && formData.inviteCode !== 'TEAM2024') {
          throw new Error('Invalid invite code')
        }
        
        if (selectedRole === 'manager' && formData.inviteCode !== 'MGR2024') {
          throw new Error('Invalid invite code')
        }

        // Validate security codes
        if (selectedRole === 'team' && formData.securityCode !== 'TEAM2024') {
          throw new Error('Invalid security code')
        }
        
        if (selectedRole === 'manager' && formData.securityCode !== 'MGR2024') {
          throw new Error('Invalid security code')
        }

        // Store registration data
        if (typeof window !== 'undefined') {
          localStorage.setItem('pendingRegistration', JSON.stringify({
            ...formData,
            role: selectedRole,
            timestamp: Date.now()
          }))
        }

        setSuccess(`Registration successful! Your ${selectedRole} account has been created and is pending approval.`)
        
        // Redirect after a delay
        setTimeout(() => {
          router.push('/login')
        }, 3000)
        return
      }

      // Production registration with Supabase
      const { data: authData, error: authError } = await supabase!.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            phone: formData.phone,
            role: selectedRole
          }
        }
      })

      if (authError) throw authError

      if (authData.user) {
        // Create user profile in our users table
        const { error: profileError } = await supabase!
          .from('users')
          .insert({
            id: authData.user.id,
            email: formData.email,
            first_name: formData.firstName,
            last_name: formData.lastName,
            phone: formData.phone,
            role: selectedRole,
            invite_code: formData.inviteCode,
            security_code: formData.securityCode,
            status: selectedRole === 'student' ? 'active' : 'pending_approval'
          })

        if (profileError) throw profileError

        setSuccess(`Registration successful! Your ${selectedRole} account has been created and is pending approval.`)
        
        // Redirect after a delay
        setTimeout(() => {
          router.push('/login')
        }, 3000)
      }
    } catch (error: any) {
      // Handle failed registration attempt
      const newAttempts = registrationAttempts + 1
      setRegistrationAttempts(newAttempts)
      
      if (newAttempts >= 3) {
        // Lock registration for 30 minutes
        if (typeof window !== 'undefined') {
          localStorage.setItem('registrationLock', JSON.stringify({
            timestamp: Date.now(),
            attempts: newAttempts
          }))
        }
        setIsLocked(true)
        setError('Registration locked due to too many failed attempts. Please try again in 30 minutes.')
      } else {
        setError(error.message || `Registration failed. ${3 - newAttempts} attempts remaining.`)
      }
    } finally {
      setLoading(false)
    }
  }

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case 'student':
        return <User className="h-6 w-6" />
      case 'team':
        return <Users className="h-6 w-6" />
      case 'manager':
        return <Shield className="h-6 w-6" />
    }
  }

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'student':
        return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'team':
        return 'text-green-600 bg-green-50 border-green-200'
      case 'manager':
        return 'text-purple-600 bg-purple-50 border-purple-200'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4 relative">
            <Link href="/" className="absolute -left-12 text-gray-600 hover:text-gray-900 transition">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <Plane className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold">SunState Aviation</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Create Your Account</h2>
          <p className="text-gray-600 mt-2">Select your role to get started</p>
        </div>

        {/* Role Selection */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {(['student', 'team', 'manager'] as UserRole[]).map((role) => (
            <button
              key={role}
              onClick={() => {
                setSelectedRole(role)
                setError('')
                setFormData({
                  firstName: '',
                  lastName: '',
                  email: '',
                  phone: '',
                  password: '',
                  confirmPassword: '',
                  securityCode: '',
                  inviteCode: ''
                })
              }}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedRole === role 
                  ? getRoleColor(role) 
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex flex-col items-center space-y-2">
                {getRoleIcon(role)}
                <div className="font-semibold capitalize">{role}</div>
                <div className="text-xs text-center opacity-75">
                  {roleRequirements[role].description}
                </div>
                {roleRequirements[role].needsInvite && (
                  <div className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                    Invite Required
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center space-x-2 mb-6">
            {getRoleIcon(selectedRole)}
            <h3 className="text-xl font-semibold">Register as {selectedRole}</h3>
          </div>

          {error && (
            <div className={`border rounded-lg p-4 mb-6 ${
              isLocked 
                ? 'bg-red-50 border-red-200 text-red-700' 
                : 'bg-yellow-50 border-yellow-200 text-yellow-700'
            }`}>
              <div className="flex items-center space-x-2">
                {isLocked ? <Lock className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}
                <span>{error}</span>
              </div>
              {isLocked && (
                <div className="text-sm mt-2">
                  Registration will unlock in {lockTimeRemaining} minutes.
                </div>
              )}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5" />
                <span>{success}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="John"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                    placeholder="••••••••"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                
                {/* Password Strength Bar */}
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600">Password Strength</span>
                      <span className={`text-xs font-medium ${
                        passwordStrength.text === 'Strong' ? 'text-green-600' :
                        passwordStrength.text === 'Fair' ? 'text-yellow-600' :
                        passwordStrength.text === 'Weak' ? 'text-orange-600' :
                        'text-red-600'
                      }`}>
                        {passwordStrength.text}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.color}`}
                        style={{ width: `${(passwordStrength.score / 6) * 100}%` }}
                      />
                    </div>
                    {passwordStrength.feedback.length > 0 && (
                      <div className="mt-2">
                        <p className="text-xs text-gray-600 mb-1">To strengthen your password:</p>
                        <ul className="text-xs text-gray-500 space-y-1">
                          {passwordStrength.feedback.map((item, index) => (
                            <li key={index} className="flex items-center">
                              <span className="w-1 h-1 bg-gray-400 rounded-full mr-2" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                    placeholder="••••••••"
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">
                By creating an account, you agree to our{' '}
                <Link href="/terms" className="text-blue-600 hover:text-blue-700 underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-blue-600 hover:text-blue-700 underline">
                  Privacy Policy
                </Link>
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || isLocked || passwordStrength.score < 4}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <UserCheck className="h-5 w-5" />
                  <span>Create {selectedRole} account</span>
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials Info */}
          {!isSupabaseConfigured && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-blue-900">Demo Registration</span>
              </div>
              <div className="text-sm text-blue-800 space-y-1">
                <div><strong>Student:</strong> No invite required</div>
                <div><strong>Team:</strong> Invite code: TEAM2024, Security code: TEAM2024</div>
                <div><strong>Manager:</strong> Invite code: MGR2024, Security code: MGR2024</div>
              </div>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-8 text-center">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-500">
              This is a secure registration system. All accounts are subject to approval.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
