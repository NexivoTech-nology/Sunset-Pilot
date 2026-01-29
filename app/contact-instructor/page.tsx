'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, 
  Send, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  MapPin, 
  Star,
  Award,
  BookOpen,
  Users,
  Plane,
  MessageCircle,
  ThumbsUp,
  User,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Globe,
  CheckCircle,
  AlertCircle,
  XCircle
} from 'lucide-react'

interface Message {
  id: string
  sender: 'user' | 'instructor'
  content: string
  timestamp: Date
  read: boolean
}

interface Instructor {
  id: string
  name: string
  title: string
  email: string
  phone: string
  office: string
  bio: string
  specialties: string[]
  certifications: string[]
  experience: string
  rating: number
  totalStudents: number
  totalHours: number
  availability: {
    monday: string
    tuesday: string
    wednesday: string
    thursday: string
    friday: string
    saturday: string
    sunday: string
  }
  social: {
    linkedin?: string
    twitter?: string
    facebook?: string
    instagram?: string
    website?: string
  }
  education: string[]
  languages: string[]
}

export default function ContactInstructor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'instructor',
      content: 'Hello! I\'m Mike Johnson, your Certified Flight Instructor. How can I help you with your flight training today?',
      timestamp: new Date(Date.now() - 3600000),
      read: true
    }
  ])
  const [newMessage, setNewMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showCallPopup, setShowCallPopup] = useState(false)
  const [showEmailPopup, setShowEmailPopup] = useState(false)
  const [emailSubject, setEmailSubject] = useState('')
  const [emailBody, setEmailBody] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const instructor: Instructor = {
    id: '1',
    name: 'Mike Johnson',
    title: 'Chief Flight Instructor & CFI/CFII/MEI',
    email: 'mike.johnson@sunstateaviation.com',
    phone: '(407) 555-0123',
    office: 'Building A, Room 201',
    bio: 'With over 15 years of experience in aviation instruction, I specialize in training pilots from private through commercial certifications. My passion is helping students achieve their aviation dreams with safety and professionalism.',
    specialties: ['Private Pilot Training', 'Instrument Rating', 'Commercial Pilot', 'Multi-Engine', 'Flight Reviews'],
    certifications: ['CFI', 'CFII', 'MEI', 'ATP', 'Commercial Pilot', 'Instrument Rating'],
    experience: '15+ years',
    rating: 4.9,
    totalStudents: 247,
    totalHours: 3250,
    availability: {
      monday: '8:00 AM - 6:00 PM',
      tuesday: '8:00 AM - 6:00 PM',
      wednesday: '8:00 AM - 6:00 PM',
      thursday: '8:00 AM - 6:00 PM',
      friday: '8:00 AM - 6:00 PM',
      saturday: '9:00 AM - 4:00 PM',
      sunday: 'Closed'
    },
    social: {
      linkedin: 'https://linkedin.com/in/mikejohnson-cfi',
      twitter: 'https://twitter.com/mikejohnsonaviation',
      facebook: 'https://facebook.com/mikejohnsonflighttraining',
      instagram: 'https://instagram.com/mikejohnsonaviation',
      website: 'https://mikejohnsonaviation.com'
    },
    education: [
      'B.S. Aviation Management - Embry-Riddle Aeronautical University',
      'FAA Certified Flight Instructor - 2009',
      'ATP Certificate - 2015'
    ],
    languages: ['English', 'Spanish']
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateInstructorResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()
    
    if (lowerMessage.includes('schedule') || lowerMessage.includes('book')) {
      return 'I can help you schedule your next flight! You can book through the dashboard\'s "Schedule New Flight" button, or I can assist you directly. What type of training are you looking to schedule?'
    }
    
    if (lowerMessage.includes('weather') || lowerMessage.includes('conditions')) {
      return 'Weather is looking good for the next few days! We have VFR conditions expected with light winds. Always check the weather briefing before your flight, and I\'ll go over the current conditions with you during our pre-flight briefing.'
    }
    
    if (lowerMessage.includes('solo') || lowerMessage.includes('solo flight')) {
      return 'Solo flights are a major milestone! Based on your recent performance, you\'re making great progress. We\'ll need to complete a few more dual flights focusing on emergency procedures before your solo endorsement. How are you feeling about the maneuvers we practiced yesterday?'
    }
    
    if (lowerMessage.includes('checkride') || lowerMessage.includes('exam') || lowerMessage.includes('test')) {
      return 'Your checkride preparation is going well! Let\'s schedule a mock checkride session next week to make sure you\'re fully prepared. Remember to review the ACS (Airman Certification Standards) and practice your oral exam questions. I have confidence in your abilities!'
    }
    
    if (lowerMessage.includes('question') || lowerMessage.includes('help') || lowerMessage.includes('confused')) {
      return 'I\'m here to help! Don\'t hesitate to ask any questions about flight procedures, regulations, or techniques. No question is too basic - we all started somewhere. What specific topic can I clarify for you?'
    }
    
    if (lowerMessage.includes('cancel') || lowerMessage.includes('reschedule')) {
      return 'I understand that sometimes plans need to change. Please give me at least 24 hours notice when possible so I can accommodate other students. What\'s the reason for the schedule change, and when would you like to reschedule?'
    }
    
    return 'Thanks for your message! I\'m here to support your flight training journey. Whether you have questions about procedures, need help with scheduling, or want to discuss your progress, don\'t hesitate to reach out. What specific aspect of your training can I help with today?'
  }

  const sendMessage = () => {
    if (newMessage.trim() === '') return

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: newMessage,
      timestamp: new Date(),
      read: false
    }

    setMessages(prev => [...prev, userMessage])
    setNewMessage('')
    setIsTyping(true)

    // Simulate instructor response
    setTimeout(() => {
      const instructorResponse: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'instructor',
        content: generateInstructorResponse(newMessage),
        timestamp: new Date(),
        read: false
      }
      setMessages(prev => [...prev, instructorResponse])
      setIsTyping(false)
    }, 1500)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Contact Instructor</h1>
          <p className="text-gray-600 mt-2">Get in touch with your flight instructor for questions, scheduling, and support</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Chat Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Chat Window */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-gray-900">{instructor.name}</h2>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Online</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-96 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'user' ? 'text-blue-200' : 'text-gray-500'
                      }`}>
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-gray-200 p-4">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type your message..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <button
                    onClick={sendMessage}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <Link href="/reschedule" className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <span className="text-sm">Schedule Flight</span>
                </Link>
                <button 
                  onClick={() => setShowCallPopup(true)}
                  className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                >
                  <Phone className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Call Instructor</span>
                </button>
                <button 
                  onClick={() => setShowEmailPopup(true)}
                  className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                >
                  <Mail className="h-4 w-4 text-purple-600" />
                  <span className="text-sm">Send Email</span>
                </button>
                <Link href="/study-materials" className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                  <BookOpen className="h-4 w-4 text-orange-600" />
                  <span className="text-sm">Study Materials</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Instructor Info Sidebar */}
          <div className="space-y-6">
            {/* Instructor Profile */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="text-center mb-4">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <User className="h-10 w-10 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900">{instructor.name}</h3>
                <p className="text-sm text-gray-600">{instructor.title}</p>
                <div className="flex items-center justify-center space-x-1 mt-2">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">{instructor.rating}</span>
                  <span className="text-sm text-gray-500">({instructor.totalStudents} students)</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">{instructor.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">{instructor.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">{instructor.office}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">{instructor.totalHours.toLocaleString()} total hours</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Connect</h3>
              <div className="grid grid-cols-2 gap-3">
                {instructor.social.linkedin && (
                  <a href={instructor.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <Linkedin className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">LinkedIn</span>
                  </a>
                )}
                {instructor.social.twitter && (
                  <a href={instructor.social.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <Twitter className="h-4 w-4 text-blue-400" />
                    <span className="text-sm">Twitter</span>
                  </a>
                )}
                {instructor.social.facebook && (
                  <a href={instructor.social.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <Facebook className="h-4 w-4 text-blue-700" />
                    <span className="text-sm">Facebook</span>
                  </a>
                )}
                {instructor.social.instagram && (
                  <a href={instructor.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <Instagram className="h-4 w-4 text-pink-600" />
                    <span className="text-sm">Instagram</span>
                  </a>
                )}
                {instructor.social.website && (
                  <a href={instructor.social.website} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition col-span-2">
                    <Globe className="h-4 w-4 text-gray-600" />
                    <span className="text-sm">Website</span>
                  </a>
                )}
              </div>
            </div>

            {/* Expertise */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Expertise</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Specialties</h4>
                  <div className="flex flex-wrap gap-1">
                    {instructor.specialties.map((specialty, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Certifications</h4>
                  <div className="flex flex-wrap gap-1">
                    {instructor.certifications.map((cert, index) => (
                      <span key={index} className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Languages</h4>
                  <div className="flex flex-wrap gap-1">
                    {instructor.languages.map((lang, index) => (
                      <span key={index} className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Availability</h3>
              <div className="space-y-2">
                {Object.entries(instructor.availability).map(([day, hours]) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-gray-600 capitalize">{day}</span>
                    <span className="text-gray-900">{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call Popup Modal */}
      {showCallPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Contact Instructor</h3>
              <button
                onClick={() => setShowCallPopup(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Phone className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="font-medium text-gray-900">{instructor.name}</h4>
                <p className="text-sm text-gray-600">{instructor.title}</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <Phone className="h-4 w-4 text-gray-600" />
                  <span className="font-medium text-gray-900">Phone Number</span>
                </div>
                <div className="text-lg font-semibold text-blue-600">{instructor.phone}</div>
                <a 
                  href={`tel:${instructor.phone}`}
                  className="inline-flex items-center space-x-2 mt-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-gray-900">Available Hours</span>
                </div>
                <div className="space-y-1 text-sm">
                  {Object.entries(instructor.availability).map(([day, hours]) => (
                    <div key={day} className="flex justify-between">
                      <span className="text-gray-600 capitalize">{day}:</span>
                      <span className="text-gray-900">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                  <div className="text-sm text-yellow-800">
                    <strong>Note:</strong> Please respect instructor's availability hours. For urgent matters outside these hours, please send a message through the chat.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Email Popup Modal */}
      {showEmailPopup && (
        <div className="fixed inset-0 bg-transparent flex items-center justify-center z-50">
          <div className="fixed inset-0 bg-black bg-opacity-10 backdrop-blur-sm"></div>
          <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-lg shadow-xl p-6 max-w-lg w-full mx-4 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Send Email to Instructor</h3>
              <button
                onClick={() => setShowEmailPopup(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="text-center mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Mail className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="font-medium text-gray-900">{instructor.name}</h4>
                <p className="text-sm text-gray-600">{instructor.email}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  placeholder="Enter email subject..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white bg-opacity-80"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  placeholder="Type your message here..."
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white bg-opacity-80 resize-none"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    if (emailSubject && emailBody) {
                      const mailtoLink = `mailto:${instructor.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
                      window.open(mailtoLink)
                      setShowEmailPopup(false)
                      setEmailSubject('')
                      setEmailBody('')
                    } else {
                      alert('Please fill in both subject and message fields')
                    }
                  }}
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition flex items-center justify-center space-x-2"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </button>
                <button
                  onClick={() => setShowEmailPopup(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>

              <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    This will open your default email client with the pre-filled information. Make sure you have an email client configured on your device.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
