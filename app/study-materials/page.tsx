'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, 
  BookOpen, 
  Download, 
  Play, 
  FileText, 
  Video, 
  Headphones,
  CheckCircle,
  Clock,
  Star,
  TrendingUp,
  Award,
  Plane,
  MapPin,
  Radio,
  Navigation,
  AlertTriangle,
  Users,
  Target,
  Calendar,
  Search,
  Filter,
  ChevronRight,
  ExternalLink,
  Bookmark,
  Share2,
  MessageCircle,
  Cloud,
  XCircle,
  Mail,
  Twitter,
  Facebook
} from 'lucide-react'

interface StudyMaterial {
  id: string
  title: string
  description: string
  type: 'document' | 'video' | 'audio' | 'interactive' | 'quiz'
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration?: string
  size?: string
  rating: number
  downloads: number
  featured: boolean
  url: string
  thumbnail?: string
  tags: string[]
  lastUpdated: string
}

export default function StudyMaterials() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>([])
  const [showSharePopup, setShowSharePopup] = useState<string | null>(null)

  const categories = [
    { id: 'all', name: 'All Materials', icon: BookOpen },
    { id: 'preflight', name: 'Pre-Flight', icon: Plane },
    { id: 'navigation', name: 'Navigation', icon: Navigation },
    { id: 'weather', name: 'Weather', icon: Cloud },
    { id: 'regulations', name: 'Regulations', icon: FileText },
    { id: 'communications', name: 'Communications', icon: Radio },
    { id: 'emergency', name: 'Emergency Procedures', icon: AlertTriangle }
  ]

  const studyMaterials: StudyMaterial[] = [
    {
      id: '1',
      title: 'Private Pilot Oral Exam Guide',
      description: 'Comprehensive guide covering all topics for the private pilot oral examination with sample questions and answers.',
      type: 'document',
      category: 'regulations',
      difficulty: 'intermediate',
      size: '15.2 MB',
      rating: 4.8,
      downloads: 1247,
      featured: true,
      url: '#',
      tags: ['oral exam', 'checkride', 'faa'],
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      title: 'VFR Cross-Country Planning',
      description: 'Step-by-step video tutorial on planning VFR cross-country flights including weather briefings and route planning.',
      type: 'video',
      category: 'navigation',
      difficulty: 'beginner',
      duration: '45 min',
      rating: 4.9,
      downloads: 892,
      featured: true,
      url: '#',
      tags: ['cross-country', 'VFR', 'planning'],
      lastUpdated: '2024-01-20'
    },
    {
      id: '3',
      title: 'Aircraft Systems Overview',
      description: 'Interactive guide to Cessna 172S systems including engine, electrical, and fuel systems.',
      type: 'interactive',
      category: 'preflight',
      difficulty: 'beginner',
      rating: 4.7,
      downloads: 756,
      featured: false,
      url: '#',
      tags: ['systems', 'C172', 'technical'],
      lastUpdated: '2024-01-18'
    },
    {
      id: '4',
      title: 'Weather Decision Making',
      description: 'Audio podcast discussing weather interpretation and decision-making for pilots.',
      type: 'audio',
      category: 'weather',
      difficulty: 'intermediate',
      duration: '30 min',
      rating: 4.6,
      downloads: 543,
      featured: false,
      url: '#',
      tags: ['weather', 'decision making', 'safety'],
      lastUpdated: '2024-01-12'
    },
    {
      id: '5',
      title: 'Emergency Procedures Quiz',
      description: 'Test your knowledge of emergency procedures with this comprehensive quiz.',
      type: 'quiz',
      category: 'emergency',
      difficulty: 'advanced',
      rating: 4.8,
      downloads: 423,
      featured: false,
      url: '#',
      tags: ['emergency', 'quiz', 'safety'],
      lastUpdated: '2024-01-22'
    },
    {
      id: '6',
      title: 'Radio Communication Procedures',
      description: 'Complete guide to aviation radio communication including phraseology and best practices.',
      type: 'document',
      category: 'communications',
      difficulty: 'beginner',
      size: '8.7 MB',
      rating: 4.9,
      downloads: 1102,
      featured: true,
      url: '#',
      tags: ['radio', 'communication', 'ATC'],
      lastUpdated: '2024-01-25'
    }
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'document': return FileText
      case 'video': return Video
      case 'audio': return Headphones
      case 'interactive': return Target
      case 'quiz': return CheckCircle
      default: return BookOpen
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'document': return 'text-blue-600 bg-blue-100'
      case 'video': return 'text-red-600 bg-red-100'
      case 'audio': return 'text-purple-600 bg-purple-100'
      case 'interactive': return 'text-green-600 bg-green-100'
      case 'quiz': return 'text-orange-600 bg-orange-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-600 bg-green-100'
      case 'intermediate': return 'text-yellow-600 bg-yellow-100'
      case 'advanced': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const filteredMaterials = studyMaterials.filter(material => {
    const matchesSearch = material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || material.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'all' || material.difficulty === selectedDifficulty
    
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const handleBookmark = (materialId: string) => {
    setBookmarkedItems(prev => 
      prev.includes(materialId) 
        ? prev.filter(id => id !== materialId)
        : [...prev, materialId]
    )
  }

  const handleShare = (materialId: string, platform: string) => {
    const material = studyMaterials.find(m => m.id === materialId)
    if (!material) return
    
    const shareUrl = typeof window !== 'undefined' ? window.location.origin + `/study-materials/${material.type}/${materialId}` : ''
    const shareText = `Check out this ${material.type}: ${material.title}`
    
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
    setShowSharePopup(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-4">
            <Link href="/contact-instructor" className="inline-flex items-center text-blue-100 hover:text-white mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Contact Instructor
            </Link>
          </div>
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="h-8 w-8" />
            <h1 className="text-3xl font-bold">Study Materials</h1>
          </div>
          <p className="text-blue-100 text-lg">Comprehensive resources for flight training and pilot certification</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search materials..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Categories</option>
                {categories.slice(1).map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </div>
            <div>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>
        </div>

        {/* Featured Materials */}
        {filteredMaterials.filter(m => m.featured).length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Star className="h-6 w-6 text-yellow-500 mr-2" />
              Featured Materials
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {filteredMaterials.filter(m => m.featured).map(material => (
                <div key={material.id} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2 rounded-lg ${getTypeColor(material.type)}`}>
                      {React.createElement(getTypeIcon(material.type), { className: 'h-5 w-5' })}
                    </div>
                    <span className="text-xs font-medium text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">
                      Featured
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{material.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{material.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span>{material.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Download className="h-4 w-4" />
                      <span>{material.downloads}</span>
                    </div>
                  </div>
                  <Link
                    href={material.type === 'document' ? `/study-materials/document/${material.id}` : 
                          material.type === 'video' ? `/study-materials/video/${material.id}` :
                          material.type === 'interactive' ? `/study-materials/interactive/${material.id}` :
                          material.url}
                    className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center block"
                  >
                    Access Material
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Materials Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">All Materials</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMaterials.map(material => (
              <div key={material.id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2 rounded-lg ${getTypeColor(material.type)}`}>
                      {React.createElement(getTypeIcon(material.type), { className: 'h-5 w-5' })}
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${getDifficultyColor(material.difficulty)}`}>
                        {material.difficulty}
                      </span>
                      <button 
                        onClick={() => handleBookmark(material.id)}
                        className={`p-2 rounded-lg border ${bookmarkedItems.includes(material.id) ? 'bg-yellow-50 border-yellow-300 text-yellow-600' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                      >
                        <Bookmark className="h-4 w-4" fill={bookmarkedItems.includes(material.id) ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-2">{material.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{material.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {material.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span>{material.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Download className="h-4 w-4" />
                      <span>{material.downloads}</span>
                    </div>
                    {material.duration && (
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{material.duration}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex space-x-2">
                    <Link
                      href={material.type === 'document' ? `/study-materials/document/${material.id}` : 
                            material.type === 'video' ? `/study-materials/video/${material.id}` :
                            material.type === 'interactive' ? `/study-materials/interactive/${material.id}` :
                            material.url}
                      className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center flex items-center justify-center space-x-1"
                    >
                      {material.type === 'video' ? (
                        <>
                          <Play className="h-4 w-4" />
                          <span>Play</span>
                        </>
                      ) : (
                        <>
                          <ExternalLink className="h-4 w-4" />
                          <span>Open</span>
                        </>
                      )}
                    </Link>
                    <button 
                      onClick={() => setShowSharePopup(showSharePopup === material.id ? null : material.id)}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition relative"
                    >
                      <Share2 className="h-4 w-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Study Tips Section */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Study Tips & Resources</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Target className="h-6 w-6 text-blue-600" />
                <h3 className="font-semibold text-gray-900">Set Goals</h3>
              </div>
              <p className="text-sm text-gray-600">Create a study schedule and set specific goals for each session to track your progress effectively.</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Users className="h-6 w-6 text-purple-600" />
                <h3 className="font-semibold text-gray-900">Study Groups</h3>
              </div>
              <p className="text-sm text-gray-600">Join study groups to discuss concepts and learn from other students' perspectives.</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Award className="h-6 w-6 text-green-600" />
                <h3 className="font-semibold text-gray-900">Practice Tests</h3>
              </div>
              <p className="text-sm text-gray-600">Take regular practice tests to identify areas that need more focus and build confidence.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Share Popup */}
      {showSharePopup && (
        <div className="fixed inset-0 bg-transparent flex items-center justify-center z-50">
          <div className="fixed inset-0 bg-black bg-opacity-10 backdrop-blur-sm"></div>
          <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-lg shadow-xl p-4 max-w-xs w-full mx-4 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Share Material</h3>
              <button
                onClick={() => setShowSharePopup(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="h-4 w-4" />
              </button>
            </div>
            
            <div className="space-y-2">
              <button
                onClick={() => handleShare(showSharePopup, 'copy')}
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
                onClick={() => handleShare(showSharePopup, 'email')}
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
                onClick={() => handleShare(showSharePopup, 'twitter')}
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
                onClick={() => handleShare(showSharePopup, 'facebook')}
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
