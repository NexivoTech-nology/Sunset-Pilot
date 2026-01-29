'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import Link from 'next/link'
import { Plane, ArrowLeft, Mail, CheckCircle, AlertTriangle, Clock } from 'lucide-react'

interface RateLimitData {
  attempts: number
  lastAttempt: number
  blockedUntil: number | null
}

const RATE_LIMIT_WINDOW = 5 * 60 * 1000 // 5 minutes in milliseconds
const MAX_ATTEMPTS = 7
const COOLDOWN_TIME = 15 * 60 * 1000 // 15 minutes cooldown after max attempts

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [rateLimitData, setRateLimitData] = useState<RateLimitData>({
    attempts: 0,
    lastAttempt: 0,
    blockedUntil: null
  })
  const [timeRemaining, setTimeRemaining] = useState(0)
  const router = useRouter()

  // Load rate limit data from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('passwordResetRateLimit')
    if (stored) {
      const data = JSON.parse(stored)
      const now = Date.now()
      
      // Reset if window has expired
      if (now - data.lastAttempt > RATE_LIMIT_WINDOW) {
        setRateLimitData({ attempts: 0, lastAttempt: 0, blockedUntil: null })
        localStorage.removeItem('passwordResetRateLimit')
      } else {
        setRateLimitData(data)
        if (data.blockedUntil && data.blockedUntil > now) {
          setTimeRemaining(Math.ceil((data.blockedUntil - now) / 1000))
        }
      }
    }
  }, [])

  // Countdown timer effect
  useEffect(() => {
    if (timeRemaining > 0) {
      const timer = setTimeout(() => {
        setTimeRemaining(timeRemaining - 1)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [timeRemaining])

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const isRateLimited = useCallback(() => {
    const now = Date.now()
    
    // Check if currently blocked
    if (rateLimitData.blockedUntil && rateLimitData.blockedUntil > now) {
      return true
    }
    
    // Check if within rate limit window and max attempts reached
    if (now - rateLimitData.lastAttempt < RATE_LIMIT_WINDOW && rateLimitData.attempts >= MAX_ATTEMPTS) {
      return true
    }
    
    return false
  }, [rateLimitData])

  const updateRateLimit = useCallback(() => {
    const now = Date.now()
    const newAttempts = rateLimitData.attempts + 1
    let blockedUntil: number | null = null
    
    // If max attempts reached, set block
    if (newAttempts >= MAX_ATTEMPTS) {
      blockedUntil = now + COOLDOWN_TIME
    }
    
    const newData: RateLimitData = {
      attempts: newAttempts,
      lastAttempt: now,
      blockedUntil
    }
    
    setRateLimitData(newData)
    localStorage.setItem('passwordResetRateLimit', JSON.stringify(newData))
    
    if (blockedUntil) {
      setTimeRemaining(Math.ceil(COOLDOWN_TIME / 1000))
    }
  }, [rateLimitData])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Check rate limiting
    if (isRateLimited()) {
      if (rateLimitData.attempts >= MAX_ATTEMPTS) {
        setError(`Maximum reset attempts reached. Please wait ${formatTime(timeRemaining)} or contact support.`)
      } else {
        setError(`Please wait before sending another reset request. Time remaining: ${formatTime(timeRemaining)}`)
      }
      setLoading(false)
      return
    }
    
    setLoading(true)
    setError('')
    setSuccess(false)

    // Check if Supabase is configured
    if (!isSupabaseConfigured) {
      setError('Password reset is not available. Please set up Supabase credentials.')
      setLoading(false)
      return
    }

    try {
      const { error } = await supabase!.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })

      if (error) throw error

      updateRateLimit()
      setSuccess(true)
    } catch (error: any) {
      setError(error.message || 'An error occurred while sending the reset email')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4 relative">
              <Link href="/login" className="absolute -left-12 text-gray-600 hover:text-gray-900 transition">
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <Plane className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold">SunState Aviation</span>
            </div>
          </div>

          {/* Success Message */}
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Reset Email Sent</h2>
            
            <p className="text-gray-600 mb-6">
              We've sent a password reset link to{' '}
              <span className="font-semibold">{email}</span>
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-700">
                <strong>Next steps:</strong><br />
                1. Check your email inbox<br />
                2. Click the reset link in the email<br />
                3. Create your new password<br />
                4. Return to login
              </p>
            </div>

            <div className="space-y-3">
              <Link 
                href="/login" 
                className="block w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition text-center"
              >
                Return to Login
              </Link>
              
              <button
                onClick={() => {
                  setSuccess(false)
                  setEmail('')
                }}
                className="block w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 transition"
              >
                Send Another Email
              </button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link href="/register" className="text-sm text-blue-600 hover:text-blue-700">
              Don't have an account? Sign up
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4 relative">
            <Link href="/login" className="absolute -left-12 text-gray-600 hover:text-gray-900 transition">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <Plane className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold">SunState Aviation</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Reset Password</h2>
          <p className="text-gray-600">Enter your email to receive a reset link</p>
        </div>

        {/* Reset Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Rate Limiting Status */}
          {rateLimitData.attempts > 0 && (
            <div className={`rounded-lg p-4 mb-6 ${
              rateLimitData.attempts >= MAX_ATTEMPTS 
                ? 'bg-red-50 border border-red-200' 
                : 'bg-yellow-50 border border-yellow-200'
            }`}>
              <div className="flex items-start space-x-2">
                <Clock className={`h-5 w-5 mt-0.5 ${
                  rateLimitData.attempts >= MAX_ATTEMPTS ? 'text-red-600' : 'text-yellow-600'
                }`} />
                <div className="text-left flex-1">
                  <div className={`font-medium ${
                    rateLimitData.attempts >= MAX_ATTEMPTS ? 'text-red-900' : 'text-yellow-900'
                  }`}>
                    {rateLimitData.attempts >= MAX_ATTEMPTS ? 'Maximum Attempts Reached' : 'Rate Limiting Active'}
                  </div>
                  <div className={`text-sm mt-1 ${
                    rateLimitData.attempts >= MAX_ATTEMPTS ? 'text-red-800' : 'text-yellow-800'
                  }`}>
                    {rateLimitData.attempts >= MAX_ATTEMPTS ? (
                      <>
                        You've reached the maximum of {MAX_ATTEMPTS} reset attempts. 
                        {timeRemaining > 0 && (
                          <span> Please wait {formatTime(timeRemaining)} before trying again.</span>
                        )}
                      </>
                    ) : (
                      <>
                        {rateLimitData.attempts} of {MAX_ATTEMPTS} attempts used. 
                        {timeRemaining > 0 && (
                          <span> Wait {formatTime(timeRemaining)} for attempts to reset.</span>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {!isSupabaseConfigured && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div className="text-left">
                  <div className="font-medium text-yellow-900">Demo Mode</div>
                  <div className="text-sm text-yellow-800 mt-1">
                    Password reset is disabled. Set up Supabase credentials to enable this feature.
                  </div>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !isSupabaseConfigured || isRateLimited()}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 
               isRateLimited() ? 
                 (rateLimitData.attempts >= MAX_ATTEMPTS ? 'Limit Reached' : 'Please Wait') : 
                 'Send Reset Link'
              }
            </button>
          </form>

          {/* Support Contact for Exceeded Limit */}
          {rateLimitData.attempts >= MAX_ATTEMPTS && (
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="text-center">
                <p className="text-sm text-blue-800 mb-3">
                  <strong>Need immediate assistance?</strong><br />
                  If you can't wait for the timer to expire, contact our support team for help with your password reset.
                </p>
                <div className="space-y-2">
                  <a 
                    href="mailto:support@sunstateaviation.com" 
                    className="block w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition text-center"
                  >
                    Email Support
                  </a>
                  <a 
                    href="tel:+14075550123" 
                    className="block w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-semibold hover:bg-gray-200 transition text-center"
                  >
                    Call (407) 555-0123
                  </a>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Remember your password?{' '}
              <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 text-center">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-700">
              <strong>Need help?</strong> Contact our support team at{' '}
              <a href="mailto:support@sunstateaviation.com" className="underline hover:text-blue-800">
                support@sunstateaviation.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
