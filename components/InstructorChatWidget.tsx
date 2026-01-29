'use client'

import { useState, useRef, useEffect } from 'react'
import { UserCheck, Send } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface WidgetPosition {
  x: number
  y: number
  width: number
  height: number
}

export default function InstructorChatWidget() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const generateAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase()
    
    if (lowerQuestion.includes('student') || lowerQuestion.includes('trainee') || lowerQuestion.includes('pilot')) {
      return "I can help you manage your students! You can view student progress, check their flight hours, track training milestones, and access their contact information. Would you like me to show you your student roster?"
    }
    
    if (lowerQuestion.includes('schedule') || lowerQuestion.includes('flight') || lowerQuestion.includes('booking')) {
      return "As an instructor, you can manage your flight schedule, check student bookings, view aircraft availability, and coordinate training sessions. The schedule section shows all your assigned flights and student appointments."
    }
    
    if (lowerQuestion.includes('weather') || lowerQuestion.includes('conditions') || lowerQuestion.includes('vfr')) {
      return "Weather conditions are crucial for flight planning! I can help you check current conditions, flight suitability, and weather alerts. The dashboard shows real-time weather updates including wind, visibility, and ceiling information for safe flight planning."
    }
    
    if (lowerQuestion.includes('log') || lowerQuestion.includes('record') || lowerQuestion.includes('documentation')) {
      return "Flight logging is essential for training records! You can log flight hours, record lesson outcomes, document student performance, and update training progress. Each flight entry should include duration, maneuvers practiced, and student competency assessment."
    }
    
    if (lowerQuestion.includes('front desk') || lowerQuestion.includes('check') || lowerQuestion.includes('admin')) {
      return "Front desk tasks help keep operations running smoothly! You can handle student check-ins, process paperwork, manage aircraft scheduling, and coordinate with ground staff. Priority tasks are shown in your dashboard for quick action."
    }
    
    if (lowerQuestion.includes('progress') || lowerQuestion.includes('hours') || lowerQuestion.includes('training')) {
      return "Track your students' training progress effectively! Monitor their total flight hours, lesson completion rates, skill development, and readiness for checkrides. The dashboard provides detailed analytics for each student's journey."
    }
    
    if (lowerQuestion.includes('aircraft') || lowerQuestion.includes('maintenance') || lowerQuestion.includes('plane')) {
      return "Aircraft management is part of your responsibilities! You can check aircraft availability, review maintenance status, view aircraft specifications, and report any issues. Ensure aircraft are airworthy before each training flight."
    }
    
    return "Hello! I'm your Instructor Assistant, here to help you manage your teaching responsibilities efficiently. I can assist with student management, flight scheduling, weather monitoring, flight logging, front desk tasks, and training progress tracking. How can I support your instruction today?"
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = input.trim()
    setInput('')
    setIsTyping(true)

    setMessages(prev => [...prev, { role: 'user', content: userMessage }])

    setTimeout(() => {
      const aiResponse = generateAIResponse(userMessage)
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }])
      setIsTyping(false)
    }, 1200)
  }

  // Add welcome message on mount
  useEffect(() => {
    setMessages([{
      role: 'assistant',
      content: "Welcome back, Captain! I'm your Instructor Assistant, ready to help you manage your students and flights efficiently. Let me know how I can support your teaching duties today!"
    }])
  }, [])

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-96 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-3 cursor-move drag-handle">
        <div className="flex items-center space-x-2">
          <UserCheck className="h-5 w-5" />
          <span className="font-medium text-sm">Instructor Assistant</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 bg-gray-50 min-h-0">
            <div className="space-y-2">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    message.role === 'user' 
                      ? 'bg-green-600 text-white' 
                      : 'bg-white border border-gray-200 text-gray-700'
                  }`}>
                    {message.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 px-3 py-2 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                      <span className="text-xs text-gray-500">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-gray-200 bg-white">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your instruction duties..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                disabled={isTyping}
              />
              <button
                type="submit"
                disabled={isTyping || !input.trim()}
                className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
    </div>
  )
}
