'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX,
  Maximize,
  SkipBack,
  SkipForward,
  Settings,
  Bookmark,
  Share2,
  Clock,
  Star,
  CheckCircle,
  MessageCircle,
  ThumbsUp,
  Eye,
  Calendar,
  Download,
  FileText
} from 'lucide-react'

export default function VideoViewer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(2700) // 45 minutes in seconds
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [showSettings, setShowSettings] = useState(false)
  const [likes, setLikes] = useState<{ [key: string]: number }>({ 'video-comment-1': 12 })
  const [userLikes, setUserLikes] = useState<{ [key: string]: boolean }>({})
  const [showReplyForm, setShowReplyForm] = useState<string | null>(null)
  const [replyText, setReplyText] = useState('')
  const [replies, setReplies] = useState<{ [key: string]: Array<{ id: string; author: string; content: string; timestamp: Date }> }>({})
  const videoRef = useRef<HTMLVideoElement>(null)

  const video = {
    id: '2',
    title: 'VFR Cross-Country Planning',
    description: 'Step-by-step video tutorial on planning VFR cross-country flights including weather briefings and route planning',
    category: 'Navigation',
    difficulty: 'Beginner',
    duration: '45 min',
    fileSize: '856 MB',
    lastUpdated: '2024-01-20',
    rating: 4.9,
    downloads: 892,
    instructor: 'Mike Johnson',
    resolution: '1080p HD',
    chapters: [
      { time: 0, title: 'Introduction to Cross-Country Planning' },
      { time: 180, title: 'Weather Briefing Procedures' },
      { time: 420, title: 'Route Selection and Waypoints' },
      { time: 720, title: 'Fuel Planning Calculations' },
      { time: 1020, title: 'Navigation Log Preparation' },
      { time: 1320, title: 'Alternate Airport Planning' },
      { time: 1620, title: 'Filing Flight Plans' },
      { time: 1920, title: 'Pre-Flight Preparation' },
      { time: 2220, title: 'In-Flight Navigation Techniques' },
      { time: 2520, title: 'Conclusion and Best Practices' }
    ]
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = Math.floor(seconds % 60)
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value)
    setCurrentTime(newTime)
  }

  const handleVolumeToggle = () => {
    setIsMuted(!isMuted)
  }

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
  }

  const handleDownload = () => {
    // Simulate video download
    const link = document.createElement('a')
    link.href = '#'
    link.download = `${video.title.replace(/\s+/g, '_')}.mp4`
    link.click()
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

  const jumpToChapter = (time: number) => {
    setCurrentTime(time)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying && currentTime < duration) {
        setCurrentTime(prev => prev + 1)
      }
    }, 1000)
    
    return () => clearInterval(interval)
  }, [isPlaying, currentTime, duration])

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
                <Play className="h-5 w-5 text-red-600" />
                <span className="text-sm text-gray-600">Video</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleBookmark}
                className={`p-2 rounded-lg border ${isBookmarked ? 'bg-yellow-50 border-yellow-300 text-yellow-600' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
              >
                <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
              <button className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50">
                <Share2 className="h-4 w-4" />
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Download className="h-4 w-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Video Header */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{video.title}</h1>
              <p className="text-gray-600 mb-4">{video.description}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{video.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Eye className="h-4 w-4" />
                  <span>{video.downloads} views</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span>{video.rating}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Updated {video.lastUpdated}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <FileText className="h-4 w-4" />
                  <span>{video.resolution}</span>
                </div>
              </div>
            </div>

            {/* Video Player */}
            <div className="bg-black rounded-lg shadow-sm overflow-hidden mb-6">
              <div className="relative aspect-video bg-gray-900">
                {/* Video Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <Play className="h-10 w-10 text-white" />
                    </div>
                    <p className="text-white text-lg font-medium">Video Player</p>
                    <p className="text-gray-400 text-sm mt-2">{video.title}</p>
                  </div>
                </div>

                {/* Video Controls */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <input
                      type="range"
                      min="0"
                      max={duration}
                      value={currentTime}
                      onChange={handleSeek}
                      className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #3B82F6 0%, #3B82F6 ${(currentTime / duration) * 100}%, #4B5563 ${(currentTime / duration) * 100}%, #4B5563 100%)`
                      }}
                    />
                    <div className="flex justify-between text-xs text-white mt-1">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  {/* Control Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={handlePlayPause}
                        className="p-2 rounded-lg bg-white bg-opacity-20 text-white hover:bg-opacity-30 transition"
                      >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </button>
                      <button
                        onClick={() => setCurrentTime(Math.max(0, currentTime - 10))}
                        className="p-2 rounded-lg bg-white bg-opacity-20 text-white hover:bg-opacity-30 transition"
                      >
                        <SkipBack className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setCurrentTime(Math.min(duration, currentTime + 10))}
                        className="p-2 rounded-lg bg-white bg-opacity-20 text-white hover:bg-opacity-30 transition"
                      >
                        <SkipForward className="h-4 w-4" />
                      </button>
                      <button
                        onClick={handleVolumeToggle}
                        className="p-2 rounded-lg bg-white bg-opacity-20 text-white hover:bg-opacity-30 transition"
                      >
                        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </button>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className="text-xs text-white">{playbackSpeed}x</span>
                      <button
                        onClick={() => setShowSettings(!showSettings)}
                        className="p-2 rounded-lg bg-white bg-opacity-20 text-white hover:bg-opacity-30 transition"
                      >
                        <Settings className="h-4 w-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-white bg-opacity-20 text-white hover:bg-opacity-30 transition">
                        <Maximize className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Description */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">About this Video</h3>
              <div className="prose max-w-none text-gray-700">
                <p className="mb-4">
                  This comprehensive video tutorial covers everything you need to know about planning VFR cross-country flights. 
                  Whether you're a student pilot working on your private pilot certificate or an experienced pilot looking to refresh your skills, 
                  this video provides valuable insights and practical techniques.
                </p>
                
                <h4 className="font-semibold mb-2">What You'll Learn:</h4>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>How to obtain and interpret weather briefings</li>
                  <li>Techniques for selecting optimal routes and waypoints</li>
                  <li>Fuel planning calculations and safety margins</li>
                  <li>Navigation log preparation and completion</li>
                  <li>Alternate airport selection and planning</li>
                  <li>Flight plan filing procedures</li>
                  <li>Pre-flight preparation checklists</li>
                  <li>In-flight navigation and course correction techniques</li>
                </ul>

                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Instructor Tip:</strong> Always have a backup plan and know your personal minimums. 
                    Good planning is the foundation of safe flight operations.
                  </p>
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Comments & Questions</h3>
              <div className="space-y-4">
                <div className="flex space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-blue-600">SJ</span>
                  </div>
                  <div className="flex-1">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">Sarah Johnson</span>
                        <span className="text-xs text-gray-500">1 week ago</span>
                      </div>
                      <p className="text-sm text-gray-700">Excellent video! The section on fuel planning was exactly what I needed for my upcoming cross-country.</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <button 
                          onClick={() => handleLike('video-comment-1')}
                          className={`flex items-center space-x-1 text-xs ${
                            userLikes['video-comment-1'] 
                              ? 'text-blue-600 hover:text-blue-700' 
                              : 'text-gray-500 hover:text-gray-700'
                          }`}
                        >
                          <ThumbsUp className={`h-3 w-3 ${userLikes['video-comment-1'] ? 'fill-current' : ''}`} />
                          <span>Helpful ({likes['video-comment-1'] || 0})</span>
                        </button>
                        <button 
                          onClick={() => setShowReplyForm(showReplyForm === 'video-comment-1' ? null : 'video-comment-1')}
                          className="flex items-center space-x-1 text-xs text-gray-500 hover:text-gray-700"
                        >
                          <MessageCircle className="h-3 w-3" />
                          <span>Reply</span>
                        </button>
                      </div>
                      
                      {/* Reply Form */}
                      {showReplyForm === 'video-comment-1' && (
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
                              onClick={() => handleReply('video-comment-1')}
                              className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                              Reply
                            </button>
                          </div>
                        </div>
                      )}
                      
                      {/* Display Replies */}
                      {replies['video-comment-1'] && replies['video-comment-1'].length > 0 && (
                        <div className="mt-3 space-y-2">
                          {replies['video-comment-1'].map((reply) => (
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
            {/* Video Chapters */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Video Chapters</h3>
              <div className="space-y-2">
                {video.chapters.map((chapter, index) => (
                  <button
                    key={index}
                    onClick={() => jumpToChapter(chapter.time)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      Math.abs(currentTime - chapter.time) < 30
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{chapter.title}</p>
                        <p className="text-xs text-gray-500 mt-1">{formatTime(chapter.time)}</p>
                      </div>
                      {Math.abs(currentTime - chapter.time) < 30 && (
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Video Info */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Video Information</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Instructor</span>
                  <p className="text-sm font-medium text-gray-900">{video.instructor}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Duration</span>
                  <p className="text-sm font-medium text-gray-900">{video.duration}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Resolution</span>
                  <p className="text-sm font-medium text-gray-900">{video.resolution}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">File Size</span>
                  <p className="text-sm font-medium text-gray-900">{video.fileSize}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Category</span>
                  <p className="text-sm font-medium text-gray-900">{video.category}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Difficulty</span>
                  <p className="text-sm font-medium text-gray-900">{video.difficulty}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
