'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, 
  Download, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX,
  Maximize,
  SkipBack,
  SkipForward,
  FileText,
  Bookmark,
  Share2,
  Clock,
  Star,
  CheckCircle,
  MessageCircle,
  ThumbsUp,
  Eye,
  Calendar,
  XCircle,
  Mail,
  Twitter,
  Facebook
} from 'lucide-react'

export default function DocumentViewer() {
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(100)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showSharePopup, setShowSharePopup] = useState(false)
  const [likes, setLikes] = useState<{ [key: string]: number }>({ 'comment-1': 12 })
  const [userLikes, setUserLikes] = useState<{ [key: string]: boolean }>({})
  const [showReplyForm, setShowReplyForm] = useState<string | null>(null)
  const [replyText, setReplyText] = useState('')
  const [replies, setReplies] = useState<{ [key: string]: Array<{ id: string; author: string; content: string; timestamp: Date }> }>({})

  const flightDocument = {
    id: '1',
    title: 'Private Pilot Oral Exam Guide',
    description: 'Comprehensive guide covering all topics for the private pilot oral examination',
    category: 'Regulations',
    difficulty: 'Intermediate',
    totalPages: 156,
    size: '15.2 MB',
    lastUpdated: '2024-01-15',
    rating: 4.8,
    downloads: 1247,
    author: 'FAA Aviation Safety',
    isbn: '978-1-56227-140-9',
    tableOfContents: [
      'Chapter 1: Aircraft Systems',
      'Chapter 2: Aerodynamics',
      'Chapter 3: Weather Theory',
      'Chapter 4: Navigation',
      'Chapter 5: Regulations',
      'Chapter 6: Airport Operations',
      'Chapter 7: Airspace',
      'Chapter 8: Communications',
      'Chapter 9: Emergency Procedures',
      'Chapter 10: Flight Planning'
    ]
  }

  const handleDownload = () => {
    // Create comprehensive document content
    const documentContent = `
${flightDocument.title}
=====================

Author: ${flightDocument.author}
ISBN: ${flightDocument.isbn}
Last Updated: ${flightDocument.lastUpdated}
Category: ${flightDocument.category}
Difficulty: ${flightDocument.difficulty}

TABLE OF CONTENTS
${flightDocument.tableOfContents.map((chapter: string, index: number) => `${index + 1}. ${chapter}`).join('\n')}

Chapter ${currentPage}: ${flightDocument.tableOfContents[currentPage - 1]?.replace('Chapter ', '').split(': ')[1] || 'Introduction'}

This comprehensive guide provides essential knowledge for private pilot candidates preparing for their oral examination. 
Each chapter covers critical topics that FAA examiners commonly test during the practical test.

Key Learning Objectives:
• Understand fundamental aircraft systems and their operation
• Master aerodynamic principles affecting flight characteristics
• Interpret weather information and make informed decisions
• Plan and execute navigation using various methods
• Apply FAA regulations appropriately in different scenarios

Study Tips:
• Review each section thoroughly before moving to the next
• Take notes on important concepts and regulations
• Practice explaining concepts in your own words
• Use the provided examples to reinforce understanding

Examiner Tip:
Be prepared to demonstrate practical application of theoretical knowledge. 
Examiners often ask scenario-based questions to test your decision-making skills.

---
Generated on: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
SunState Flight School - Flight Training Materials
Page ${currentPage} of ${flightDocument.totalPages}
`

    // Create a blob and download the file
    if (typeof window !== 'undefined') {
      const blob = new Blob([documentContent], { type: 'text/plain;charset=utf-8' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${flightDocument.title.replace(/\s+/g, '_')}_Chapter_${currentPage}.txt`
      if (document.body) {
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
      }
      window.URL.revokeObjectURL(url)
      
      // Show success message
      alert(`Document downloaded successfully!\nFile: ${flightDocument.title.replace(/\s+/g, '_')}_Chapter_${currentPage}.txt`)
    }
  }

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
  }

  const handleShare = (platform: string) => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
    const shareText = `Check out this document: ${flightDocument.title}`
    
    switch (platform) {
      case 'copy':
        if (typeof window !== 'undefined') {
          navigator.clipboard.writeText(shareUrl)
          alert('Link copied to clipboard!')
        }
        break
      case 'email':
        if (typeof window !== 'undefined') {
          window.location.href = `mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(shareUrl)}`
        }
        break
      case 'twitter':
        if (typeof window !== 'undefined') {
          window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank')
        }
        break
      case 'facebook':
        if (typeof window !== 'undefined') {
          window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank')
        }
        break
    }
    setShowSharePopup(false)
  }

  const handleLike = (commentId: string) => {
    const newLikes = { ...likes }
    const newUserLikes = { ...userLikes }
    
    if (userLikes[commentId]) {
      // Unlike
      newLikes[commentId] = Math.max(0, (newLikes[commentId] || 0) - 1)
      newUserLikes[commentId] = false
    } else {
      // Like
      newLikes[commentId] = (newLikes[commentId] || 0) + 1
      newUserLikes[commentId] = true
    }
    
    setLikes(newLikes)
    setUserLikes(newUserLikes)
  }

  const handleReply = (commentId: string) => {
    if (replyText.trim() === '') return
    
    const newReply = {
      id: Date.now().toString(),
      author: 'You',
      content: replyText,
      timestamp: new Date()
    }
    
    const newReplies = { ...replies }
    if (!newReplies[commentId]) {
      newReplies[commentId] = []
    }
    newReplies[commentId] = [...newReplies[commentId], newReply]
    
    setReplies(newReplies)
    setReplyText('')
    setShowReplyForm(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/study-materials" className="inline-flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Study Materials
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">Document</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleBookmark}
                className={`p-2 rounded-lg border ${isBookmarked ? 'bg-yellow-50 border-yellow-300 text-yellow-600' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
              >
                <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
              <button 
                onClick={() => setShowSharePopup(true)}
                className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                <Share2 className="h-4 w-4" />
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Document Header */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{flightDocument.title}</h1>
              <p className="text-gray-600 mb-4">{flightDocument.description}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <FileText className="h-4 w-4" />
                  <span>{flightDocument.totalPages} pages</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Eye className="h-4 w-4" />
                  <span>{flightDocument.downloads} views</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span>{flightDocument.rating}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Updated {flightDocument.lastUpdated}</span>
                </div>
              </div>
            </div>

            {/* Document Viewer */}
            <div className="bg-white rounded-lg shadow-sm border">
              {/* Viewer Controls */}
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <SkipBack className="h-4 w-4" />
                    </button>
                    <span className="text-sm text-gray-600">
                      Page {currentPage} of {flightDocument.totalPages}
                    </span>
                    <button
                      onClick={() => setCurrentPage(Math.min(flightDocument.totalPages, currentPage + 1))}
                      disabled={currentPage === flightDocument.totalPages}
                      className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <SkipForward className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setZoom(Math.max(50, zoom - 10))}
                      className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
                    >
                      <span className="text-sm">-</span>
                    </button>
                    <span className="text-sm text-gray-600">{zoom}%</span>
                    <button
                      onClick={() => setZoom(Math.min(200, zoom + 10))}
                      className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
                    >
                      <span className="text-sm">+</span>
                    </button>
                    <button
                      onClick={() => setIsFullscreen(true)}
                      className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
                    >
                      <Maximize className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Document Content Area */}
              <div className="p-8 bg-gray-50 min-h-[600px] overflow-hidden">
                <div className="h-full overflow-auto flex items-center justify-center">
                  <div 
                    className="bg-white shadow-lg rounded-lg p-12 transition-transform duration-200"
                    style={{ 
                      transform: `scale(${zoom / 100})`,
                      transformOrigin: 'center',
                      minWidth: '300px',
                      maxWidth: '100%'
                    }}
                  >
                    <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold text-gray-900 mb-4">{flightDocument.title}</h2>
                      <div className="text-sm text-gray-600 space-y-2">
                        <p>Author: {flightDocument.author}</p>
                        <p>ISBN: {flightDocument.isbn}</p>
                        <p>Last Updated: {flightDocument.lastUpdated}</p>
                      </div>
                    </div>
                    
                    <div className="prose max-w-none">
                      <h3 className="text-lg font-semibold mb-4">Chapter {currentPage}: {flightDocument.tableOfContents[currentPage - 1]?.replace('Chapter ', '').split(': ')[1] || 'Introduction'}</h3>
                      
                      <div className="space-y-4 text-gray-700">
                        <p>
                          This comprehensive guide provides essential knowledge for private pilot candidates preparing for their oral examination. 
                          Each chapter covers critical topics that FAA examiners commonly test during the practical test.
                        </p>
                        
                        <h4 className="font-semibold mt-6 mb-3">Key Learning Objectives:</h4>
                        <ul className="list-disc pl-6 space-y-2">
                          <li>Understand fundamental aircraft systems and their operation</li>
                          <li>Master aerodynamic principles affecting flight characteristics</li>
                          <li>Interpret weather information and make informed decisions</li>
                          <li>Plan and execute navigation using various methods</li>
                          <li>Apply FAA regulations appropriately in different scenarios</li>
                        </ul>
                        
                        <h4 className="font-semibold mt-6 mb-3">Study Tips:</h4>
                        <ul className="list-disc pl-6 space-y-2">
                          <li>Review each section thoroughly before moving to the next</li>
                          <li>Take notes on important concepts and regulations</li>
                          <li>Practice explaining concepts in your own words</li>
                          <li>Use the provided examples to reinforce understanding</li>
                        </ul>
                        
                        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mt-6">
                          <p className="text-sm text-blue-800">
                            <strong>Examiner Tip:</strong> Be prepared to demonstrate practical application of theoretical knowledge. 
                            Examiners often ask scenario-based questions to test your decision-making skills.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
                      Page {currentPage} of {flightDocument.totalPages}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Comments & Discussion</h3>
              <div className="space-y-4">
                <div className="flex space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-blue-600">JS</span>
                  </div>
                  <div className="flex-1">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">John Smith</span>
                        <span className="text-xs text-gray-500">2 days ago</span>
                      </div>
                      <p className="text-sm text-gray-700">This guide was incredibly helpful for my oral exam preparation. The weather section was particularly detailed!</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <button 
                          onClick={() => handleLike('comment-1')}
                          className={`flex items-center space-x-1 text-xs ${
                            userLikes['comment-1'] 
                              ? 'text-blue-600 hover:text-blue-700' 
                              : 'text-gray-500 hover:text-gray-700'
                          }`}
                        >
                          <ThumbsUp className={`h-3 w-3 ${userLikes['comment-1'] ? 'fill-current' : ''}`} />
                          <span>Helpful ({likes['comment-1'] || 0})</span>
                        </button>
                        <button 
                          onClick={() => setShowReplyForm(showReplyForm === 'comment-1' ? null : 'comment-1')}
                          className="flex items-center space-x-1 text-xs text-gray-500 hover:text-gray-700"
                        >
                          <MessageCircle className="h-3 w-3" />
                          <span>Reply</span>
                        </button>
                      </div>
                      
                      {/* Reply Form */}
                      {showReplyForm === 'comment-1' && (
                        <div className="mt-3 p-3 bg-white border border-gray-200 rounded-lg">
                          <textarea
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Write your reply..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                            rows={3}
                          />
                          <div className="flex justify-end space-x-2 mt-2">
                            <button
                              onClick={() => {
                                setShowReplyForm(null)
                                setReplyText('')
                              }}
                              className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleReply('comment-1')}
                              className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                              Reply
                            </button>
                          </div>
                        </div>
                      )}
                      
                      {/* Display Replies */}
                      {replies['comment-1'] && replies['comment-1'].length > 0 && (
                        <div className="mt-3 space-y-2">
                          {replies['comment-1'].map((reply) => (
                            <div key={reply.id} className="flex space-x-2 pl-4 border-l-2 border-blue-200">
                              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                <span className="text-xs font-medium text-green-600">Y</span>
                              </div>
                              <div className="flex-1">
                                <div className="bg-white p-2 rounded border border-gray-100">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs font-medium text-gray-900">{reply.author}</span>
                                    <span className="text-xs text-gray-500">
                                      {reply.timestamp.toLocaleDateString()}
                                    </span>
                                  </div>
                                  <p className="text-xs text-gray-700">{reply.content}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Table of Contents */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Table of Contents</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                {flightDocument.tableOfContents.map((chapter, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`w-full text-left p-2 rounded-lg text-sm transition-colors ${
                      currentPage === index + 1
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {chapter}
                  </button>
                ))}
              </div>
            </div>

            {/* Document Info */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Document Information</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Category</span>
                  <p className="text-sm font-medium text-gray-900">{flightDocument.category}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Difficulty</span>
                  <p className="text-sm font-medium text-gray-900">{flightDocument.difficulty}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">File Size</span>
                  <p className="text-sm font-medium text-gray-900">{flightDocument.size}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Author</span>
                  <p className="text-sm font-medium text-gray-900">{flightDocument.author}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">ISBN</span>
                  <p className="text-sm font-medium text-gray-900">{flightDocument.isbn}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Document Popup */}
      {isFullscreen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          <div className="w-full h-full flex flex-col">
            {/* Fullscreen Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <h2 className="text-lg font-semibold text-gray-900">{flightDocument.title}</h2>
                  <span className="text-sm text-gray-600">Fullscreen Mode</span>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>
                  <span className="text-sm text-gray-600">
                    Page {currentPage} of {flightDocument.totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(Math.min(flightDocument.totalPages, currentPage + 1))}
                    disabled={currentPage === flightDocument.totalPages}
                    className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>
                  
                  <div className="flex items-center space-x-3 ml-6">
                    <button
                      onClick={() => setZoom(Math.max(50, zoom - 10))}
                      className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
                    >
                      <span className="text-sm">-</span>
                    </button>
                    <span className="text-sm text-gray-600">{zoom}%</span>
                    <button
                      onClick={() => setZoom(Math.min(200, zoom + 10))}
                      className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
                    >
                      <span className="text-sm">+</span>
                    </button>
                  </div>
                  
                  <button
                    onClick={() => setIsFullscreen(false)}
                    className="p-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                  >
                    <XCircle className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Fullscreen Document Content */}
            <div className="flex-1 bg-gray-100 overflow-auto p-8">
              <div className="h-full overflow-auto flex items-center justify-center">
                <div 
                  className="bg-white shadow-2xl rounded-lg p-16 transition-transform duration-200"
                  style={{ 
                    transform: `scale(${zoom / 100})`,
                    transformOrigin: 'center',
                    minWidth: '400px',
                    maxWidth: '90%'
                  }}
                >
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{flightDocument.title}</h2>
                    <div className="text-sm text-gray-600 space-y-2">
                      <p>Author: {flightDocument.author}</p>
                      <p>ISBN: {flightDocument.isbn}</p>
                      <p>Last Updated: {flightDocument.lastUpdated}</p>
                    </div>
                  </div>
                  
                  <div className="prose max-w-none">
                    <h3 className="text-2xl font-semibold mb-6">Chapter {currentPage}: {flightDocument.tableOfContents[currentPage - 1]?.replace('Chapter ', '').split(': ')[1] || 'Introduction'}</h3>
                    
                    <div className="space-y-6 text-gray-700 text-lg">
                      <p>
                        This comprehensive guide provides essential knowledge for private pilot candidates preparing for their oral examination. 
                        Each chapter covers critical topics that FAA examiners commonly test during the practical test.
                      </p>
                      
                      <h4 className="font-semibold mt-8 mb-4 text-xl">Key Learning Objectives:</h4>
                      <ul className="list-disc pl-8 space-y-3">
                        <li>Understand fundamental aircraft systems and their operation</li>
                        <li>Master aerodynamic principles affecting flight characteristics</li>
                        <li>Interpret weather information and make informed decisions</li>
                        <li>Plan and execute navigation using various methods</li>
                        <li>Apply FAA regulations appropriately in different scenarios</li>
                      </ul>
                      
                      <h4 className="font-semibold mt-8 mb-4 text-xl">Study Tips:</h4>
                      <ul className="list-disc pl-8 space-y-3">
                        <li>Review each section thoroughly before moving to the next</li>
                        <li>Take notes on important concepts and regulations</li>
                        <li>Practice explaining concepts in your own words</li>
                        <li>Use the provided examples to reinforce understanding</li>
                      </ul>
                      
                      <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg mt-8">
                        <p className="text-blue-800">
                          <strong>Examiner Tip:</strong> Be prepared to demonstrate practical application of theoretical knowledge. 
                          Examiners often ask scenario-based questions to test your decision-making skills.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-12 pt-8 border-t border-gray-200 text-center text-lg text-gray-500">
                    Page {currentPage} of {flightDocument.totalPages}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Popup */}
      {showSharePopup && (
        <div className="fixed inset-0 bg-transparent flex items-center justify-center z-50">
          <div className="fixed inset-0 bg-black bg-opacity-10 backdrop-blur-sm"></div>
          <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-lg shadow-xl p-4 max-w-xs w-full mx-4 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Share Document</h3>
              <button
                onClick={() => setShowSharePopup(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="h-4 w-4" />
              </button>
            </div>
            
            <div className="space-y-2">
              <button
                onClick={() => handleShare('copy')}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition text-left"
              >
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Copy Link</p>
                  <p className="text-xs text-gray-500">Copy to clipboard</p>
                </div>
              </button>
              
              <button
                onClick={() => handleShare('email')}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition text-left"
              >
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Mail className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Email</p>
                  <p className="text-xs text-gray-500">Send via email</p>
                </div>
              </button>
              
              <button
                onClick={() => handleShare('twitter')}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition text-left"
              >
                <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center">
                  <Twitter className="h-4 w-4 text-sky-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Twitter</p>
                  <p className="text-xs text-gray-500">Share on Twitter</p>
                </div>
              </button>
              
              <button
                onClick={() => handleShare('facebook')}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition text-left"
              >
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Facebook className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Facebook</p>
                  <p className="text-xs text-gray-500">Share on Facebook</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
