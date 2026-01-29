'use client'

import { useState, useRef, useEffect } from 'react'
import { Bot, Send } from 'lucide-react'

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

export default function DashboardChatWidget() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const generateAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase()
    
    if (lowerQuestion.includes('flight') || lowerQuestion.includes('schedule') || lowerQuestion.includes('booking')) {
      return "I can help you manage your flight schedule! You can view your upcoming flights, book new lessons, or check instructor availability through the dashboard. Would you like me to guide you to the scheduling section?"
    }
    
    if (lowerQuestion.includes('progress') || lowerQuestion.includes('hours') || lowerQuestion.includes('training')) {
      return "Your training progress is tracked in the dashboard! You can view your total flight hours, completed lessons, and upcoming milestones. Check the Progress section to see detailed statistics and achievements."
    }
    
    if (lowerQuestion.includes('payment') || lowerQuestion.includes('billing') || lowerQuestion.includes('cost')) {
      return "You can manage payments and view your billing history in the dashboard. Go to the Billing section to see recent transactions, make payments, or set up payment plans. Is there a specific payment issue I can help with?"
    }
    
    if (lowerQuestion.includes('instructor') || lowerQuestion.includes('teacher')) {
      return "You can view your assigned instructor's profile and availability in the dashboard. The Instructors section shows contact information, ratings, and scheduling options. Would you like to see your instructor's details?"
    }
    
    if (lowerQuestion.includes('document') || lowerQuestion.includes('certificate') || lowerQuestion.includes('medical')) {
      return "Your documents and certificates are stored securely in the dashboard. Visit the Documents section to upload, view, and manage your medical certificate, student pilot certificate, and other important paperwork."
    }
    
    if (lowerQuestion.includes('weather') || lowerQuestion.includes('cancel') || lowerQuestion.includes('delay')) {
      return "Weather updates and flight status are available in your dashboard. You'll receive notifications about any weather-related delays or cancellations. Check your Flight Schedule for real-time updates."
    }
    
    return "I'm here to help with your flight training! I can assist with scheduling, progress tracking, payments, instructor information, documents, and weather updates. What specific aspect of your training would you like help with?"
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
      content: "Hi! I'm your flight training assistant. I can help you with scheduling, progress tracking, payments, and more. What would you like to know?"
    }])
  }, [])

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-96 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 cursor-move drag-handle">
        <div className="flex items-center space-x-2">
          <Bot className="h-5 w-5" />
          <span className="font-medium text-sm">AI Training Assistant</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 bg-gray-50 min-h-0">
            <div className="space-y-2">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    message.role === 'user' 
                      ? 'bg-blue-600 text-white' 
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
                placeholder="Ask about your training..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={isTyping}
              />
              <button
                type="submit"
                disabled={isTyping || !input.trim()}
                className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
    </div>
  )
}
