'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plane, ArrowLeft, ChevronDown, ChevronUp, Clock, Users, DollarSign, GraduationCap, Shield, Bot, Send, Sparkles } from 'lucide-react'

interface FAQItem {
  id: string
  question: string
  answer: string
  category: string
  icon: React.ReactNode
}

export default function FAQ() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set())
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'assistant', content: string}>>([])
  const [chatInput, setChatInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id)
    } else {
      newOpenItems.add(id)
    }
    setOpenItems(newOpenItems)
  }

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!chatInput.trim()) return

    const userMessage = chatInput.trim()
    setChatInput('')
    setIsTyping(true)

    // Add user message
    setChatMessages(prev => [...prev, { role: 'user', content: userMessage }])

    // Simulate AI response - in real implementation, this would call an AI service
    setTimeout(() => {
      const aiResponse = generateAIResponse(userMessage)
      setChatMessages(prev => [...prev, { role: 'assistant', content: aiResponse }])
      setIsTyping(false)
    }, 1500)
  }

  const generateAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase()
    
    // Simple keyword-based responses for demo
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
    
    return "That's a great question! Based on what you're asking, I'd recommend checking out our FAQ categories above, or feel free to ask me more specifically about costs, requirements, training timeline, or getting started. You can also contact our team directly for personalized advice!"
  }

  const faqData: FAQItem[] = [
    {
      id: '1',
      question: 'What are the requirements to become a private pilot?',
      answer: 'To become a private pilot, you must: be at least 17 years old, hold a valid FAA medical certificate, complete at least 40 hours of flight time (including 20 hours of instruction and 10 hours solo), pass the FAA written exam, and pass the practical flight test with an FAA examiner.',
      category: 'requirements',
      icon: <GraduationCap className="h-5 w-5" />
    },
    {
      id: '2',
      question: 'How long does it take to get a private pilot license?',
      answer: 'The timeline varies based on your schedule and learning pace. Most students complete their private pilot training in 6-12 months. Full-time students can finish in as little as 3-4 months, while part-time students typically take 8-12 months.',
      category: 'timeline',
      icon: <Clock className="h-5 w-5" />
    },
    {
      id: '3',
      question: 'What does flight training cost?',
      answer: 'Private pilot training typically costs $8,000-$15,000 total. This includes aircraft rental ($150-$200/hour), instructor fees ($50-$80/hour), ground school materials, and exam fees. We offer various payment plans and financing options to make training more affordable.',
      category: 'costs',
      icon: <DollarSign className="h-5 w-5" />
    },
    {
      id: '4',
      question: 'Do I need any experience before starting?',
      answer: 'No experience is necessary! Many of our successful students started with zero aviation background. Our comprehensive training program is designed to take you from complete beginner to licensed pilot.',
      category: 'requirements',
      icon: <Users className="h-5 w-5" />
    },
    {
      id: '5',
      question: 'What is a discovery flight?',
      answer: 'A discovery flight is an introductory flight lesson where you get to experience flying firsthand. You\'ll work with a certified instructor, learn basic aircraft controls, and even take the controls yourself. It\'s a perfect way to see if aviation is right for you.',
      category: 'general',
      icon: <Plane className="h-5 w-5" />
    },
    {
      id: '6',
      question: 'How often should I fly during training?',
      answer: 'We recommend flying 2-3 times per week for optimal progress. Consistent training helps retain knowledge and skills. Flying less than once a week can significantly extend your training time and costs.',
      category: 'training',
      icon: <Clock className="h-5 w-5" />
    },
    {
      id: '7',
      question: 'What aircraft will I train in?',
      answer: 'We primarily train in Cessna 172S aircraft - the most popular training aircraft in the world. They\'re reliable, stable, and perfect for learning. We also have Piper PA-28s for advanced training.',
      category: 'training',
      icon: <Plane className="h-5 w-5" />
    },
    {
      id: '8',
      question: 'Are there age limits for flight training?',
      answer: 'You can start training at any age, but there are minimum ages for specific milestones: solo flight at 16, private pilot license at 17, instrument rating at 18, and commercial pilot at 18. There\'s no maximum age - we have students in their 60s and 70s!',
      category: 'requirements',
      icon: <Users className="h-5 w-5" />
    },
    {
      id: '9',
      question: 'What medical requirements exist?',
      answer: 'You need an FAA medical certificate for private pilot training. There are three classes: Third Class (private pilots), Second Class (commercial pilots), and First Class (airline pilots). Most healthy people pass the medical exam without issues.',
      category: 'requirements',
      icon: <Shield className="h-5 w-5" />
    },
    {
      id: '10',
      question: 'What if I fail a checkride?',
      answer: 'It\'s okay - many pilots don\'t pass on their first attempt. If you fail, you\'ll receive specific feedback on areas to improve. After additional training with your instructor, you can retake the test. There\'s no limit on attempts, though additional fees apply.',
      category: 'training',
      icon: <GraduationCap className="h-5 w-5" />
    },
    {
      id: '11',
      question: 'Can I fly internationally with a private pilot license?',
      answer: 'Yes, a US private pilot license allows you to fly internationally. However, you must comply with each country\'s specific regulations, obtain necessary permissions, and may need additional endorsements. We provide international flight training for interested students.',
      category: 'general',
      icon: <Plane className="h-5 w-5" />
    },
    {
      id: '12',
      question: 'What career opportunities exist after training?',
      answer: 'Private pilot training opens many doors: commercial pilot, flight instructor, corporate pilot, cargo pilot, airline pilot, agricultural pilot, and more. The aviation industry is growing with excellent career prospects and salaries.',
      category: 'career',
      icon: <GraduationCap className="h-5 w-5" />
    },
    {
      id: '13',
      question: 'Do you offer financing options?',
      answer: 'Yes! We offer various financing options including payment plans, flight training loans through partner banks, and VA benefits for eligible veterans. We also offer discounts for paying in advance and block-time packages.',
      category: 'costs',
      icon: <DollarSign className="h-5 w-5" />
    },
    {
      id: '14',
      question: 'What about weather cancellations?',
      answer: 'Safety is our priority. We cancel flights for unsafe weather conditions at no charge. We use advanced weather forecasting and have flexible rescheduling policies. Florida weather is generally favorable for year-round training.',
      category: 'policies',
      icon: <Shield className="h-5 w-5" />
    },
    {
      id: '15',
      question: 'How do I get started?',
      answer: 'Getting started is easy! Schedule a discovery flight to experience flying, then meet with our admissions team to discuss your goals and create a training plan. We\'ll handle all the paperwork and get you scheduled for your first lesson.',
      category: 'getting-started',
      icon: <Plane className="h-5 w-5" />
    }
  ]

  const categories = [
    { id: 'all', name: 'All Questions', count: faqData.length },
    { id: 'requirements', name: 'Requirements', count: faqData.filter(item => item.category === 'requirements').length },
    { id: 'costs', name: 'Costs & Payment', count: faqData.filter(item => item.category === 'costs').length },
    { id: 'training', name: 'Training Process', count: faqData.filter(item => item.category === 'training').length },
    { id: 'general', name: 'General', count: faqData.filter(item => item.category === 'general').length },
    { id: 'career', name: 'Career', count: faqData.filter(item => item.category === 'career').length },
    { id: 'policies', name: 'Policies', count: faqData.filter(item => item.category === 'policies').length },
    { id: 'getting-started', name: 'Getting Started', count: faqData.filter(item => item.category === 'getting-started').length }
  ]

  const filteredFAQs = selectedCategory === 'all' 
    ? faqData 
    : faqData.filter(item => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm fixed w-full z-10">
        <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Plane className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold">SunState Aviation</span>
          </div>
          <Link href="/" className="text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-5 w-5 inline mr-2" />
            Back to Home
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions about flight training, requirements, costs, and getting started with your aviation journey.
            </p>
          </div>

          {/* AI Chatbot */}
          <div className="mb-8">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Bot className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">AI Aviation Assistant</h3>
                    <p className="text-sm text-blue-100">Ask me anything about flight training!</p>
                  </div>
                  <div className="ml-auto">
                    <Sparkles className="h-5 w-5 text-yellow-300" />
                  </div>
                </div>
              </div>
              
              <div className="h-64 overflow-y-auto p-4 bg-gray-50">
                {chatMessages.length === 0 ? (
                  <div className="text-center text-gray-500 py-8">
                    <Bot className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p className="font-medium">Hi! I'm your AI aviation assistant.</p>
                    <p className="text-sm">Ask me about costs, requirements, training timeline, or getting started!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {chatMessages.map((message, index) => (
                      <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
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
                        <div className="bg-white border border-gray-200 px-4 py-2 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                            </div>
                            <span className="text-sm text-gray-500">Thinking...</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <form onSubmit={handleChatSubmit} className="p-4 border-t border-gray-200 bg-white">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about flight training..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={isTyping}
                  />
                  <button
                    type="submit"
                    disabled={isTyping || !chatInput.trim()}
                    className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredFAQs.map(item => (
              <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200">
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition"
                >
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="text-blue-600">
                      {item.icon}
                    </div>
                    <span className="font-medium text-gray-900">{item.question}</span>
                  </div>
                  <div className="text-gray-400">
                    {openItems.has(item.id) ? (
                      <ChevronUp className="h-5 w-5" />
                    ) : (
                      <ChevronDown className="h-5 w-5" />
                    )}
                  </div>
                </button>
                {openItems.has(item.id) && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed pl-8">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-12 text-center">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Still Have Questions?</h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Our team is here to help you start your aviation journey. Contact us for personalized answers to your specific questions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact" 
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                >
                  Contact Us
                </Link>
                <Link 
                  href="/schedule-discover-flight" 
                  className="bg-white border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
                >
                  Schedule Discovery Flight
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-blue-600 mb-2">300+</div>
              <div className="text-gray-600">Happy Students</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
              <div className="text-gray-600">Pass Rate</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-purple-600 mb-2">15+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
