'use client'

import { useState, useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Bot, Send, X, MessageCircle, Sparkles } from 'lucide-react'
import { getCurrentUser, supabase } from '@/lib/supabase'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 })
  const [chatPosition, setChatPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const chatRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<HTMLDivElement>(null)
  const snapThreshold = 50 // Distance from edge to snap

  // Check authentication state
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { user } } = await getCurrentUser()
        setIsAuthenticated(!!user)
      } catch (error) {
        console.error('Error checking auth:', error)
        setIsAuthenticated(false)
      }
    }
    
    checkAuth()
    
    // Listen for auth changes
    const { data: { subscription } } = supabase?.auth.onAuthStateChange((_event: any, session: any) => {
      setIsAuthenticated(!!session?.user)
    }) || { data: { subscription: null } }
    
    return () => {
      subscription?.unsubscribe()
    }
  }, [])

  // Set initial position to bottom right on mount
  useEffect(() => {
    const updateInitialPosition = () => {
      const buttonSize = 60
      const margin = 20
      const initialX = window.innerWidth - buttonSize - margin
      const initialY = window.innerHeight - buttonSize - margin
      
      setButtonPosition({ x: initialX, y: initialY })
      setChatPosition({ x: initialX, y: initialY })
    }
    
    updateInitialPosition()
    window.addEventListener('resize', updateInitialPosition)
    return () => window.removeEventListener('resize', updateInitialPosition)
  }, [])

  // Add welcome message when chat opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        role: 'assistant',
        content: "Hi! I'm your AI aviation assistant. I can help you with questions about scheduling visits, what to expect during your tour, directions, and getting started with flight training. What would you like to know?"
      }])
    }
  }, [isOpen, messages.length])

  // Update chat position when opening to match button position, adjusted for size difference
  useEffect(() => {
    if (isOpen) {
      // Calculate chat position based on button position
      const elementSize = 320
      const snappedPosition = snapToCorner(buttonPosition.x, buttonPosition.y, elementSize)
      setChatPosition(snappedPosition)
    }
  }, [isOpen, buttonPosition])

  // Mouse event handlers
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, dragStart])

  // Snap to nearest corner
  const snapToCorner = (x: number, y: number, elementSize: number) => {
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight
    const margin = 20
    
    // Calculate distances to each corner
    const distToTopLeft = Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2))
    const distToTopRight = Math.sqrt(Math.pow(viewportWidth - x - elementSize, 2) + Math.pow(y, 2))
    const distToBottomLeft = Math.sqrt(Math.pow(x, 2) + Math.pow(viewportHeight - y - elementSize, 2))
    const distToBottomRight = Math.sqrt(Math.pow(viewportWidth - x - elementSize, 2) + Math.pow(viewportHeight - y - elementSize, 2))
    
    // Find nearest corner
    const minDistance = Math.min(distToTopLeft, distToTopRight, distToBottomLeft, distToBottomRight)
    
    // Snap to nearest corner if within threshold
    if (minDistance < snapThreshold) {
      if (minDistance === distToTopLeft) {
        return { x: margin, y: margin }
      } else if (minDistance === distToTopRight) {
        return { x: viewportWidth - elementSize - margin, y: margin }
      } else if (minDistance === distToBottomLeft) {
        return { x: margin, y: viewportHeight - elementSize - margin }
      } else {
        return { x: viewportWidth - elementSize - margin, y: viewportHeight - elementSize - margin }
      }
    }
    
    // Return original position if not near any corner
    return { x, y }
  }

  const generateAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase()
    
    // FAQ for Campus Visit
    if (lowerQuestion.includes('campus visit') || lowerQuestion.includes('tour') || lowerQuestion.includes('visit')) {
      return "Campus visits are a great way to experience our training facilities! You can schedule a visit through our website, and typical visits include fleet inspection, meeting instructors, facility tours, and training demonstrations. Visits are available Monday-Friday from 9AM-5PM. Would you like me to help you schedule a visit?"
    }
    
    if (lowerQuestion.includes('what to expect') || lowerQuestion.includes('during visit')) {
      return "During your campus visit, you'll get a hands-on aircraft experience, meet our FAA-certified instructors, tour our modern training facilities, see live training demonstrations, receive career planning consultation, and hear real student testimonials. The visit typically lasts 2-3 hours."
    }
    
    if (lowerQuestion.includes('schedule') || lowerQuestion.includes('book') || lowerQuestion.includes('appointment')) {
      return "You can schedule your campus visit right here on our website! Fill out the schedule visit form with your preferred date and time, and our admissions team will contact you within 24 hours to confirm. We offer individual, group, family, and school visits."
    }
    
    if (lowerQuestion.includes('directions') || lowerQuestion.includes('location') || lowerQuestion.includes('address')) {
      return "We have two convenient Florida locations! Our main campus is located in Orlando, and we have a satellite location in Miami. Both locations offer year-round flying weather and diverse airspace experience. When you schedule your visit, you'll receive detailed directions and parking information."
    }
    
    if (lowerQuestion.includes('bring') || lowerQuestion.includes('what to bring') || lowerQuestion.includes('prepare')) {
      return "For your campus visit, bring comfortable walking shoes, a valid ID, and any questions you have about flight training! You might also want to bring a notebook to jot down information, and if you're considering financing, bring relevant financial documents. We provide all materials needed for the tour."
    }
    
    if (lowerQuestion.includes('cost') || lowerQuestion.includes('price') || lowerQuestion.includes('expensive')) {
      return "Private pilot training typically costs $8,000-$15,000 total. This includes aircraft rental ($150-$200/hour), instructor fees ($50-$80/hour), materials, and exam fees. We offer financing options and payment plans to make training more affordable. Would you like specific details about any of these costs?"
    }
    
    if (lowerQuestion.includes('long') || lowerQuestion.includes('time') || lowerQuestion.includes('duration')) {
      return "Most students complete their private pilot training in 6-12 months. Full-time students can finish in 3-4 months, while part-time students typically take 8-12 months. The timeline depends on how frequently you fly - we recommend 2-3 times per week for optimal progress."
    }
    
    if (lowerQuestion.includes('requirement') || lowerQuestion.includes('age') || lowerQuestion.includes('medical')) {
      return "To become a private pilot, you must be at least 17 years old, hold a valid FAA medical certificate, complete 40+ flight hours, and pass written and practical exams. You can start training at any age though! Most healthy people pass the medical exam without issues."
    }
    
    if (lowerQuestion.includes('discovery') || lowerQuestion.includes('introductory') || lowerQuestion.includes('first flight')) {
      return "A discovery flight is a perfect way to experience flying! You'll work with a certified instructor, learn basic controls, and even take the controls yourself. It typically lasts 60-90 minutes and costs around $150-200. Would you like to schedule one?"
    }
    
    if (lowerQuestion.includes('experience') || lowerQuestion.includes('beginner') || lowerQuestion.includes('start')) {
      return "No experience is necessary! Many of our successful students started with zero aviation background. We provide comprehensive training from the ground up. The best way to start is with a discovery flight to see if you enjoy flying."
    }
    
    if (lowerQuestion.includes('contact') || lowerQuestion.includes('phone') || lowerQuestion.includes('email')) {
      return "You can reach us at (407) 555-0123 or admissions@sunstateaviation.com. Our office hours are Monday-Friday 8AM-6PM and Saturday 9AM-4PM. You can also use this chat or our contact form for detailed inquiries!"
    }
    
    return "That's a great question! I can help with information about campus visits, costs, requirements, training timeline, discovery flights, or scheduling. For more specific questions about your campus visit, you might want to check our FAQ page or contact our admissions team directly. What would you like to know more about?"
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
    }, 1500)
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    const currentPosition = isOpen ? chatPosition : buttonPosition
    setDragStart({
      x: e.clientX - currentPosition.x,
      y: e.clientY - currentPosition.y
    })
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return
    
    const newX = e.clientX - dragStart.x
    const newY = e.clientY - dragStart.y
    
    // Apply snap-to-corner logic
    const elementSize = isOpen ? 320 : 60 // Use width for both button and chat (square-ish)
    const snappedPosition = snapToCorner(newX, newY, elementSize)
    
    if (isOpen) {
      setChatPosition(snappedPosition)
    } else {
      setButtonPosition(snappedPosition)
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <div
          ref={dragRef}
          className="fixed z-50 cursor-move"
          style={{
            left: `${buttonPosition.x}px`,
            top: `${buttonPosition.y}px`,
            userSelect: 'none'
          }}
          onMouseDown={handleMouseDown}
        >
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsOpen(true)
            }}
            className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
          >
            <MessageCircle className="h-6 w-6" />
            <Sparkles className="h-4 w-4 absolute -top-1 -right-1 text-yellow-300 animate-pulse" />
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              Aviation Assistant
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
            </div>
          </button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          ref={chatRef}
          className="fixed z-50 w-80 h-96 bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden"
          style={{
            left: `${chatPosition.x}px`,
            top: `${chatPosition.y}px`,
            userSelect: 'none'
          }}
        >
          {/* Header */}
          <div
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 cursor-move"
            onMouseDown={handleMouseDown}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bot className="h-6 w-6" />
                <div>
                  <h3 className="font-semibold">Aviation Assistant</h3>
                  <p className="text-xs text-blue-100">Ask about visits & training!</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-blue-200 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="h-64 overflow-y-auto p-4 bg-gray-50">
            <div className="space-y-3">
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
                placeholder="Ask about flight training..."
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
      )}
    </>
  )
}
