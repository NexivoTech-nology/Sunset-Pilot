'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Shield, AlertTriangle, ArrowLeft, Lock, Eye, EyeOff, FileText } from 'lucide-react'

export default function EmergencyLockdown() {
  const [securityCode, setSecurityCode] = useState('')
  const [showCode, setShowCode] = useState(false)
  const [countdown, setCountdown] = useState(60)
  const [isLockedDown, setIsLockedDown] = useState(false)
  const [error, setError] = useState('')
  const [isFlashing, setIsFlashing] = useState(false)

  // Correct security code - in production this should be more secure
  const CORRECT_CODE = '123456'

  useEffect(() => {
    if (countdown > 0 && !isLockedDown) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else if (countdown === 0 && !isLockedDown) {
      setError('Time expired. Session terminated for security.')
      // Log out user and redirect to login after 2 seconds
      setTimeout(() => {
        // Clear any existing session
        if (typeof window !== 'undefined') {
          localStorage.removeItem('userSession')
          localStorage.removeItem('authToken')
          sessionStorage.clear()
        }
        // Redirect to login page
        window.location.href = '/login'
      }, 2000)
    }
  }, [countdown, isLockedDown])

  useEffect(() => {
    if (isLockedDown) {
      // Remove flashing effect - keep solid red background
      document.body.classList.add('bg-red-50')
      return () => {
        document.body.classList.remove('bg-red-50')
      }
    }
  }, [isLockedDown])

  const handleLockdown = () => {
    if (securityCode === CORRECT_CODE) {
      setIsLockedDown(true)
      setError('')
      // In a real application, this would trigger actual lockdown procedures
      console.log('EMERGENCY LOCKDOWN ACTIVATED')
    } else {
      setError('Invalid security code. Please try again.')
      setSecurityCode('')
    }
  }

  const handleCancel = () => {
    window.location.href = '/manager-dashboard'
  }

  if (isLockedDown) {
    return (
      <div className="min-h-screen bg-red-600 animate-pulse">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Lock className="h-8 w-8 text-red-600" />
                  <h1 className="text-3xl font-bold text-red-600">EMERGENCY LOCKDOWN ACTIVATED</h1>
                </div>
                <div className="text-2xl font-mono text-red-600">
                  {new Date().toLocaleTimeString()}
                </div>
              </div>
            </div>

            {/* Alert Banner */}
            <div className="bg-red-800 text-white rounded-lg p-8 mb-8 text-center">
              <AlertTriangle className="h-16 w-16 mx-auto mb-4" />
              <h2 className="text-4xl font-bold mb-4">SYSTEM LOCKDOWN IN PROGRESS</h2>
              <p className="text-xl mb-2">All systems have been secured</p>
              <p className="text-lg">Emergency protocols have been initiated</p>
            </div>

            {/* Lockdown Details */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">System Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">User Access</span>
                    <span className="text-red-600 font-medium">● LOCKED</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Flight Operations</span>
                    <span className="text-red-600 font-medium">● SUSPENDED</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Database Access</span>
                    <span className="text-red-600 font-medium">● RESTRICTED</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">External Communications</span>
                    <span className="text-red-600 font-medium">● DISABLED</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Emergency Contacts</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Security Director</span>
                    <span className="text-red-600 font-medium">● NOTIFIED</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">FAA Authorities</span>
                    <span className="text-red-600 font-medium">● ALERTED</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Local Emergency</span>
                    <span className="text-red-600 font-medium">● CONTACTED</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Legal Department</span>
                    <span className="text-red-600 font-medium">● INFORMED</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Log */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Lockdown Actions</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-sm">
                  <span className="text-gray-500">{new Date().toLocaleTimeString()}</span>
                  <span className="text-red-600 font-medium">●</span>
                  <span className="text-gray-700">Emergency lockdown initiated by system administrator</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <span className="text-gray-500">{new Date().toLocaleTimeString()}</span>
                  <span className="text-red-600 font-medium">●</span>
                  <span className="text-gray-700">All user sessions terminated</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <span className="text-gray-500">{new Date().toLocaleTimeString()}</span>
                  <span className="text-red-600 font-medium">●</span>
                  <span className="text-gray-700">Flight operations suspended</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <span className="text-gray-500">{new Date().toLocaleTimeString()}</span>
                  <span className="text-red-600 font-medium">●</span>
                  <span className="text-gray-700">Emergency services notified</span>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Lockdown ID: LD-{Date.now().toString().slice(-6)}
                </div>
                <div className="flex space-x-4">
                  <Link href="/emergency-lockdown/report" className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition">
                    Generate Report
                  </Link>
                  <Link href="/emergency-sos" className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition">
                    Contact Administrator
                  </Link>
                </div>
              </div>
            </div>
          </div>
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
            <Link href="/manager-dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-red-600" />
            <span className="text-lg font-bold">Emergency Lockdown System</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Warning Banner */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <h1 className="text-2xl font-bold text-red-900">Emergency Lockdown Activation</h1>
            </div>
            <p className="text-red-700 mb-4">
              This action will immediately lock down all systems and suspend flight operations. 
              This should only be used in emergency situations.
            </p>
            <div className="bg-red-100 rounded-lg p-4">
              <p className="text-sm text-red-800 font-medium">
                <strong>Warning:</strong> This action cannot be easily reversed and will require 
                administrator intervention to restore normal operations.
              </p>
            </div>
          </div>

          {/* Security Code Input */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Security Verification</h2>
            
            {countdown > 0 ? (
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Time remaining:</span>
                  <span className={`text-lg font-mono font-bold ${
                    countdown <= 10 ? 'text-red-600' : 'text-gray-900'
                  }`}>
                    {countdown}s
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-1000 ${
                      countdown <= 10 ? 'bg-red-600' : 'bg-blue-600'
                    }`}
                    style={{ width: `${(countdown / 60) * 100}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="mb-4 p-4 bg-red-50 rounded-lg">
                <div className="text-center space-y-3">
                  <div className="h-12 w-12 text-red-600 mx-auto animate-pulse">
                    <Lock className="h-12 w-12" />
                  </div>
                  <p className="text-red-700 font-medium">Session Terminated</p>
                  <p className="text-red-600 text-sm">Time expired. Redirecting to login for security...</p>
                  <div className="flex justify-center space-x-1">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter 6-digit Security Code
              </label>
              <div className="relative">
                <input
                  type={showCode ? 'text' : 'password'}
                  value={securityCode}
                  onChange={(e) => setSecurityCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-center text-2xl font-mono"
                  placeholder="------"
                  maxLength={6}
                  disabled={countdown === 0}
                />
                <button
                  type="button"
                  onClick={() => setShowCode(!showCode)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showCode ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            <div className="flex space-x-4">
              <button
                onClick={handleLockdown}
                disabled={securityCode.length !== 6 || countdown === 0}
                className="flex-1 py-3 px-6 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition font-medium flex items-center justify-center space-x-2"
              >
                <Lock className="h-5 w-5" />
                <span>Activate Lockdown</span>
              </button>
                <button
                  onClick={handleCancel}
                  className="py-3 px-6 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition font-medium"
                >
                  Cancel
                </button>
            </div>
          </div>

          {/* Information Panel */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">What happens during lockdown:</h3>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>All user access is immediately terminated</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Flight operations are suspended</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Database access is restricted to administrators only</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Emergency services are automatically notified</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>System audit logs are automatically generated</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
