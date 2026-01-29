'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { AlertTriangle, ArrowLeft, Mic, MicOff, Send, Phone, MapPin, Clock, Users, Shield, CheckCircle, AlertCircle } from 'lucide-react'

export default function EmergencySOS() {
  const [isRecording, setIsRecording] = useState(false)
  const [message, setMessage] = useState('')
  const [audioURL, setAudioURL] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [autoSent, setAutoSent] = useState(false)
  const [location, setLocation] = useState('')
  const [contactStatus, setContactStatus] = useState<'idle' | 'auto-sent' | 'manual-sent' | 'error'>('idle')
  const [countdown, setCountdown] = useState(60)
  const [countdownInterval, setCountdownInterval] = useState<NodeJS.Timeout | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])

  useEffect(() => {
    // Get user location
    if (typeof window !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`)
        },
        (error) => {
          setLocation('Location access denied')
        }
      )
    }

    // Countdown timer
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          sendEmergencySOS(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    setCountdownInterval(interval)

    return () => {
      clearInterval(interval)
    }
  }, [])

  const cancelCountdown = () => {
    if (countdownInterval) {
      clearInterval(countdownInterval)
      setCountdownInterval(null)
    }
    setCountdown(0)
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data)
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' })
        const audioUrl = URL.createObjectURL(audioBlob)
        setAudioURL(audioUrl)
      }

      mediaRecorder.start()
      setIsRecording(true)
    } catch (error) {
      console.error('Error accessing microphone:', error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      
      // Stop all tracks
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop())
    }
  }

  const sendEmergencySOS = async (isAuto = false) => {
    if (contactStatus !== 'idle' && !isAuto) return

    setIsSending(true)
    
    const emergencyData = {
      timestamp: new Date().toISOString(),
      type: isAuto ? 'auto-sos' : 'manual-sos',
      location: location || 'Unknown',
      message: message || (isAuto ? 'Emergency SOS automatically triggered - Immediate assistance required' : ''),
      audioRecording: audioURL,
      userAgent: typeof window !== 'undefined' ? navigator.userAgent : 'Unknown',
      sessionId: `SOS-${Date.now().toString().slice(-8)}`,
      urgency: 'critical'
    }

    try {
      // Simulate sending to emergency services
      console.log('Sending Emergency SOS:', emergencyData)
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      if (isAuto) {
        setAutoSent(true)
        setContactStatus('auto-sent')
      } else {
        setContactStatus('manual-sent')
      }
    } catch (error) {
      console.error('Error sending SOS:', error)
      setContactStatus('error')
    } finally {
      setIsSending(false)
    }
  }

  const handleManualSend = () => {
    cancelCountdown() // Cancel the countdown timer
    sendEmergencySOS(false)
  }

  const emergencyContacts = [
    { name: 'Emergency Services', number: '911', type: 'primary' },
    { name: 'Security Director', number: '(555) 123-4567', type: 'internal' },
    { name: 'Local Hospital', number: '(555) 987-6543', type: 'medical' },
    { name: 'FAA Emergency', number: '1-866-835-5322', type: 'aviation' }
  ]

  return (
    <div className="min-h-screen bg-red-50">
      {/* Header */}
      <header className="bg-white border-b border-red-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/emergency-lockdown" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Lockdown
            </Link>
          </div>
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-6 w-6 text-red-600" />
            <span className="text-lg font-bold">Emergency SOS</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Auto-Send Warning */}
          <div className={`rounded-lg p-6 mb-8 ${
            autoSent || contactStatus === 'manual-sent' 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-orange-50 border border-orange-200'
          }`}>
            <div className="flex items-center space-x-3">
              {autoSent || contactStatus === 'manual-sent' ? (
                <CheckCircle className="h-8 w-8 text-green-600" />
              ) : (
                <AlertCircle className="h-8 w-8 text-orange-600" />
              )}
              <div>
                <h2 className={`text-xl font-bold mb-2 ${
                  autoSent || contactStatus === 'manual-sent' ? 'text-green-900' : 'text-orange-900'
                }`}>
                  {autoSent ? 'Emergency SOS Sent Automatically' : 
                   contactStatus === 'manual-sent' ? 'SOS Message Sent!' :
                   `Auto-Sending Emergency SOS in ${countdown} Seconds`}
                </h2>
                <p className={`${autoSent || contactStatus === 'manual-sent' ? 'text-green-700' : 'text-orange-700'}`}>
                  {autoSent 
                    ? 'Your location and basic emergency information has been sent to all emergency contacts.'
                    : contactStatus === 'manual-sent'
                    ? 'Your emergency message has been successfully sent to all emergency contacts!'
                    : 'Your current location and emergency alert will be automatically sent to all emergency contacts. You can add more information below.'
                  }
                </p>
              </div>
            </div>
            {!autoSent && contactStatus === 'idle' && (
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-700">Time remaining:</span>
                  <span className={`text-lg font-mono font-bold ${
                    countdown <= 10 ? 'text-red-600' : 'text-orange-600'
                  }`}>
                    {countdown}s
                  </span>
                </div>
                <div className="w-full bg-orange-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-1000 ${
                      countdown <= 10 ? 'bg-red-600' : 'bg-orange-600'
                    }`}
                    style={{ width: `${(countdown / 60) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Status Display */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Emergency Status</h3>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                contactStatus === 'auto-sent' ? 'bg-green-100 text-green-700' :
                contactStatus === 'manual-sent' ? 'bg-blue-100 text-blue-700' :
                contactStatus === 'error' ? 'bg-red-100 text-red-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {contactStatus === 'auto-sent' ? 'Auto-Sent' :
                 contactStatus === 'manual-sent' ? 'Manual-Sent' :
                 contactStatus === 'error' ? 'Error' :
                 'Pending'}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">Location</span>
                </div>
                <div className="text-sm text-gray-900 font-mono">{location || 'Acquiring...'}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">Time</span>
                </div>
                <div className="text-sm text-gray-900">{new Date().toLocaleString()}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Users className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">Session ID</span>
                </div>
                <div className="text-sm text-gray-900 font-mono">SOS-{Date.now().toString().slice(-8)}</div>
              </div>
            </div>
          </div>

          {/* Voice Recording */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <h3 className="text-lg font-semibold mb-4">Voice Message</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-center">
                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  disabled={contactStatus !== 'idle'}
                  className={`p-6 rounded-full transition-all ${
                    isRecording 
                      ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                      : 'bg-red-500 hover:bg-red-600'
                  } ${contactStatus !== 'idle' ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isRecording ? (
                    <MicOff className="h-8 w-8 text-white" />
                  ) : (
                    <Mic className="h-8 w-8 text-white" />
                  )}
                </button>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  {isRecording ? 'Recording... Click to stop' : 'Click to start voice recording'}
                </p>
              </div>
              
              {audioURL && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Voice Recording</span>
                    <audio controls className="h-8">
                      <source src={audioURL} type="audio/wav" />
                    </audio>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Text Message */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <h3 className="text-lg font-semibold mb-4">Additional Information</h3>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe the emergency situation or provide additional details..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
              rows={4}
              disabled={contactStatus !== 'idle'}
            />
            <div className="mt-2 text-sm text-gray-500">
              {message.length}/500 characters
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <h3 className="text-lg font-semibold mb-4">Emergency Contacts Notified</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {emergencyContacts.map((contact, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium">{contact.name}</div>
                    <div className="text-sm text-gray-600">{contact.number}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      contact.type === 'primary' ? 'bg-red-100 text-red-700' :
                      contact.type === 'internal' ? 'bg-blue-100 text-blue-700' :
                      contact.type === 'medical' ? 'bg-green-100 text-green-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {contact.type}
                    </span>
                    {contactStatus !== 'idle' && (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium mb-1">Send Emergency SOS</h3>
                <p className="text-sm text-gray-600">
                  {autoSent 
                    ? 'Additional information has been sent to emergency contacts'
                    : contactStatus === 'manual-sent'
                    ? 'Your emergency message has been sent successfully'
                    : 'Send additional details to emergency contacts or wait for auto-send'
                  }
                </p>
              </div>
              <div className="flex space-x-4">
                {contactStatus === 'idle' && !autoSent && (
                  <button
                    onClick={handleManualSend}
                    disabled={isSending}
                    className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition flex items-center space-x-2"
                  >
                    {isSending ? (
                      <>
                        <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        <span>Send SOS Now</span>
                      </>
                    )}
                  </button>
                )}
                <Link
                  href="/emergency-lockdown"
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Back to Lockdown
                </Link>
              </div>
            </div>
          </div>

          {/* Information Panel */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-start space-x-3">
              <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900 mb-2">Emergency SOS Information</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Your location is automatically detected and sent</li>
                  <li>• Emergency services are notified immediately</li>
                  <li>• Voice and text messages are recorded for documentation</li>
                  <li>• All internal emergency contacts receive the alert</li>
                  <li>• System maintains a complete audit trail of the emergency</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
