'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import Link from 'next/link'
import { 
  Plane, 
  Eye, 
  EyeOff, 
  AlertTriangle, 
  ArrowLeft, 
  User, 
  Users, 
  Shield, 
  Lock,
  Key,
  CheckCircle,
  XCircle
} from 'lucide-react'

type UserRole = 'student' | 'team' | 'manager'

interface LoginCredentials {
  email: string
  password: string
  securityCode?: string
}

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('student')
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
    securityCode: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showSecurityCode, setShowSecurityCode] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [loginAttempts, setLoginAttempts] = useState(0)
  const [isLocked, setIsLocked] = useState(false)
  const [lockTimeRemaining, setLockTimeRemaining] = useState(0)
  const router = useRouter()

  // Demo credentials for different roles
  const demoCredentials = {
    student: {
      email: 'student@sunstate.demo',
      password: 'Student123!',
      securityCode: ''
    },
    team: {
      email: 'instructor@sunstate.demo',
      password: 'Instructor456!',
      securityCode: 'TEAM2024'
    },
    manager: {
      email: 'manager@sunstate.demo',
      password: 'Manager789!',
      securityCode: 'MGR2024'
    }
  }

  // Check if account is locked due to failed attempts
  const checkAccountLock = () => {
    if (typeof window === 'undefined') return false
    
    const lockData = localStorage.getItem('accountLock')
    if (lockData) {
      const { timestamp, attempts } = JSON.parse(lockData)
      const lockDuration = 15 * 60 * 1000 // 15 minutes
      const timeElapsed = Date.now() - timestamp
      
      if (timeElapsed < lockDuration) {
        setIsLocked(true)
        setLockTimeRemaining(Math.ceil((lockDuration - timeElapsed) / 60000))
        return true
      } else {
        localStorage.removeItem('accountLock')
        setLoginAttempts(0)
        setIsLocked(false)
      }
    }
    return false
  }

  useEffect(() => {
    checkAccountLock()
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (checkAccountLock()) {
      return
    }

    setLoading(true)
    setError('')

    // Validate security code for team and manager roles
    if ((selectedRole === 'team' || selectedRole === 'manager') && !credentials.securityCode) {
      setError('Security code is required for this role')
      setLoading(false)
      return
    }

    try {
      // Demo mode authentication
      if (!isSupabaseConfigured) {
        const demoCreds = demoCredentials[selectedRole]
        
        if (credentials.email === demoCreds.email && 
            credentials.password === demoCreds.password &&
            (selectedRole === 'student' || credentials.securityCode === demoCreds.securityCode)) {
          
          // Store user session
          localStorage.setItem('userSession', JSON.stringify({
            role: selectedRole,
            email: credentials.email,
            timestamp: Date.now()
          }))

          // Redirect based on role
          switch (selectedRole) {
            case 'student':
              router.push('/dashboard')
              break
            case 'team':
              router.push('/team-dashboard')
              break
            case 'manager':
              router.push('/manager-dashboard')
              break
          }
          return
        } else {
          throw new Error('Invalid credentials')
        }
      }

      // Production authentication with Supabase
      const { data, error } = await supabase!.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      })

      if (error) throw error

      // Verify security code for team/manager roles
      if ((selectedRole === 'team' || selectedRole === 'manager') && credentials.securityCode) {
        // In production, verify security code against database
        const securityCodeValid = await verifySecurityCode(credentials.email, credentials.securityCode, selectedRole)
        if (!securityCodeValid) {
          throw new Error('Invalid security code')
        }
      }

      // Store user role and redirect
      if (data.user) {
        localStorage.setItem('userRole', selectedRole)
        
        switch (selectedRole) {
          case 'student':
            router.push('/dashboard')
            break
          case 'team':
            router.push('/team-dashboard')
            break
          case 'manager':
            router.push('/manager-dashboard')
            break
        }
      }
    } catch (error: any) {
      // Handle failed login attempt
      const newAttempts = loginAttempts + 1
      setLoginAttempts(newAttempts)
      
      if (newAttempts >= 3) {
        // Lock account for 15 minutes
        localStorage.setItem('accountLock', JSON.stringify({
          timestamp: Date.now(),
          attempts: newAttempts
        }))
        setIsLocked(true)
        setError('Account locked due to too many failed attempts. Please try again in 15 minutes.')
      } else {
        setError(`Invalid credentials. ${3 - newAttempts} attempts remaining.`)
      }
    } finally {
      setLoading(false)
    }
  }

  const verifySecurityCode = async (email: string, code: string, role: UserRole): Promise<boolean> => {
    // In production, verify against database
    // For demo, return true for valid codes
    return true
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

  const getRoleTitle = (role: UserRole) => {
    switch (role) {
      case 'student':
        return 'Student Login'
      case 'team':
        return 'Team Member Login'
      case 'manager':
        return 'Manager Login'
    }
  }

  const getRoleDescription = (role: UserRole) => {
    switch (role) {
      case 'student':
        return 'Access your flight training dashboard'
      case 'team':
        return 'Instructor and staff portal'
      case 'manager':
        return 'Administrative access and controls'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4 relative">
            <Link href="/" className="absolute -left-12 text-gray-600 hover:text-gray-900 transition">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <Plane className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold">SunState Aviation</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Secure Login Portal</h2>
          <p className="text-gray-600 mt-2">Select your role to continue</p>
        </div>

        {/* Role Selection */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {(['student', 'team', 'manager'] as UserRole[]).map((role) => (
            <button
              key={role}
              onClick={() => {
                setSelectedRole(role)
                setError('')
                setCredentials({ email: '', password: '', securityCode: '' })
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
                  {getRoleDescription(role)}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center space-x-2 mb-6">
            {getRoleIcon(selectedRole)}
            <h3 className="text-xl font-semibold">{getRoleTitle(selectedRole)}</h3>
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
                  Account will unlock in {lockTimeRemaining} minutes.
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={credentials.email}
                onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={selectedRole === 'student' ? 'student@sunstate.demo' : 
                          selectedRole === 'team' ? 'instructor@sunstate.demo' : 
                          'manager@sunstate.demo'}
                required
                disabled={isLocked}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={credentials.password}
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                  placeholder="••••••••"
                  required
                  disabled={isLocked}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  disabled={isLocked}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Security Code Field for Team and Manager */}
            {(selectedRole === 'team' || selectedRole === 'manager') && (
              <div>
                <label htmlFor="securityCode" className="block text-sm font-medium text-gray-700 mb-2">
                  <Key className="h-4 w-4 inline mr-1" />
                  Security Code
                </label>
                <div className="relative">
                  <input
                    id="securityCode"
                    type={showSecurityCode ? 'text' : 'password'}
                    value={credentials.securityCode}
                    onChange={(e) => setCredentials({...credentials, securityCode: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                    placeholder="Enter security code"
                    required
                    disabled={isLocked}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSecurityCode(!showSecurityCode)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    disabled={isLocked}
                  >
                    {showSecurityCode ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  {selectedRole === 'team' ? 'Team members: Use your assigned security code' : 
                   'Managers: Use your administrative security code'}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  disabled={isLocked}
                />
                <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                  Remember me
                </label>
              </div>
              <Link href="/forgot-password" className="text-sm text-blue-600 hover:text-blue-700">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading || isLocked}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <Lock className="h-5 w-5" />
                  <span>Sign in as {selectedRole}</span>
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials Info */}
          {!isSupabaseConfigured && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-blue-900">Demo Credentials</span>
              </div>
              <div className="text-sm text-blue-800 space-y-1">
                <div><strong>Student:</strong> student@sunstate.demo / Student123!</div>
                <div><strong>Team:</strong> instructor@sunstate.demo / Instructor456! / Security: TEAM2024</div>
                <div><strong>Manager:</strong> manager@sunstate.demo / Manager789! / Security: MGR2024</div>
              </div>
            </div>
          )}

          {/* Demo Notice */}
          <div className="mt-8 text-center">
            {!isSupabaseConfigured && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div className="text-left">
                    <div className="font-medium text-yellow-900">Supabase Not Configured</div>
                    <div className="text-sm text-yellow-800 mt-1">
                      Authentication is disabled. Set up Supabase credentials in .env.local to enable login.
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-700">
                <strong>Demo Mode:</strong> View the{' '}
                <Link href="/dashboard" className="underline hover:text-blue-800">
                  student dashboard
                </Link>{' '}
                without creating an account.
                {' '}Also explore the{' '}
                <Link href="/team-dashboard" className="underline hover:text-blue-800">
                  instructor dashboard
                </Link>{' '}
                or{' '}
                <Link href="/manager-dashboard" className="underline hover:text-blue-800">
                  management dashboard
                </Link>.
                {' '}You can also access the{' '}
                <Link href="/front-desk-dashboard" className="underline hover:text-blue-800">
                  front desk dashboard
                </Link>.
              </p>
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              This is a secure system. Unauthorized access is prohibited.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
