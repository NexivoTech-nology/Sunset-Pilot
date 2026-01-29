'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, 
  Target, 
  CheckCircle, 
  Play, 
  RotateCcw,
  Bookmark,
  Share2,
  Star,
  Clock,
  Award,
  Zap,
  Settings,
  Eye,
  Lightbulb,
  AlertTriangle,
  ThumbsUp,
  MessageCircle
} from 'lucide-react'

export default function InteractiveCourse() {
  const [currentModule, setCurrentModule] = useState(0)
  const [completedModules, setCompletedModules] = useState<number[]>([])
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [isBookmarked, setIsBookmarked] = useState(false)

  const course = {
    id: '3',
    title: 'Aircraft Systems Overview',
    description: 'Interactive guide to Cessna 172S systems including engine, electrical, and fuel systems',
    category: 'Pre-Flight',
    difficulty: 'Beginner',
    estimatedTime: '2 hours',
    modules: [
      {
        id: 1,
        title: 'Engine Systems',
        description: 'Learn about the Lycoming O-320 engine and its components',
        type: 'lesson',
        content: {
          sections: [
            {
              title: 'Engine Components',
              content: 'The Cessna 172S is equipped with a Lycoming O-320-H2AD engine, a four-cylinder, horizontally opposed, air-cooled engine.',
              interactive: true
            },
            {
              title: 'Engine Operation',
              content: 'Understanding engine operation is crucial for safe flight. The engine converts fuel into mechanical energy through combustion.',
              interactive: false
            }
          ]
        }
      },
      {
        id: 2,
        title: 'Electrical System',
        description: 'Explore the aircraft\'s electrical components and circuits',
        type: 'interactive',
        content: {
          interactive: true,
          components: [
            { name: 'Alternator', function: 'Generates electrical power' },
            { name: 'Battery', function: 'Stores electrical energy' },
            { name: 'Circuit Breakers', function: 'Protects electrical circuits' }
          ]
        }
      },
      {
        id: 3,
        title: 'Fuel System',
        description: 'Understand fuel flow and management',
        type: 'lesson',
        content: {
          sections: [
            {
              title: 'Fuel Tanks',
              content: 'The Cessna 172S has two fuel tanks, one in each wing, with a total capacity of 56 gallons.',
              interactive: false
            }
          ]
        }
      },
      {
        id: 4,
        title: 'Knowledge Check',
        description: 'Test your understanding of aircraft systems',
        type: 'quiz',
        content: {
          questions: [
            {
              question: 'What type of engine is in the Cessna 172S?',
              options: ['Lycoming O-320-H2AD', 'Continental O-200', 'Rotax 912', 'Franklin 6A-350'],
              correct: 0
            },
            {
              question: 'What is the total fuel capacity of a Cessna 172S?',
              options: ['40 gallons', '48 gallons', '56 gallons', '64 gallons'],
              correct: 2
            }
          ]
        }
      }
    ]
  }

  const handleModuleComplete = (moduleId: number) => {
    if (!completedModules.includes(moduleId)) {
      setCompletedModules([...completedModules, moduleId])
    }
  }

  const handleQuizAnswer = (answerIndex: number, questionIndex: number) => {
    setSelectedAnswer(`q${questionIndex}_a${answerIndex}`)
    
    const questions = course.modules[currentModule]?.content.questions
    const question = questions?.[questionIndex]
    if (question?.correct === answerIndex) {
      setScore(score + 1)
    }
    
    setShowResult(true)
    setTimeout(() => {
      setShowResult(false)
      setSelectedAnswer(null)
    }, 2000)
  }

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
  }

  const progress = (completedModules.length / course.modules.length) * 100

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
                <Target className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-600">Interactive Course</span>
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
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Course Header */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h1>
              <p className="text-gray-600 mb-4">{course.description}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.estimatedTime}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Target className="h-4 w-4" />
                  <span>{course.modules.length} modules</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span>4.7 rating</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Course Progress</span>
                  <span className="text-sm text-gray-500">{Math.round(progress)}% Complete</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Module Content */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              {course.modules[currentModule] && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        Module {currentModule + 1}: {course.modules[currentModule].title}
                      </h2>
                      <p className="text-gray-600 mt-1">{course.modules[currentModule].description}</p>
                    </div>
                    {completedModules.includes(currentModule) && (
                      <div className="flex items-center space-x-1 text-green-600">
                        <CheckCircle className="h-5 w-5" />
                        <span className="text-sm font-medium">Completed</span>
                      </div>
                    )}
                  </div>

                  {/* Lesson Content */}
                  {course.modules[currentModule].type === 'lesson' && (
                    <div className="space-y-6">
                      {course.modules[currentModule]?.content.sections?.map((section, index) => (
                        <div key={index} className="border-l-4 border-blue-500 pl-4">
                          <h3 className="font-semibold text-gray-900 mb-2">{section.title}</h3>
                          <p className="text-gray-700 leading-relaxed">{section.content}</p>
                          
                          {section.interactive && (
                            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                              <div className="flex items-center space-x-2 mb-2">
                                <Lightbulb className="h-4 w-4 text-blue-600" />
                                <span className="text-sm font-medium text-blue-900">Interactive Element</span>
                              </div>
                              <div className="bg-white rounded-lg p-4 border border-blue-200">
                                <p className="text-sm text-gray-700 mb-3">Click on the engine components to learn more:</p>
                                <div className="grid grid-cols-2 gap-2">
                                  {['Pistons', 'Cylinders', 'Crankshaft', 'Valves'].map((component) => (
                                    <button
                                      key={component}
                                      className="p-2 bg-blue-100 text-blue-800 rounded hover:bg-blue-200 transition text-sm"
                                    >
                                      {component}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Interactive Content */}
                  {course.modules[currentModule].type === 'interactive' && (
                    <div className="space-y-6">
                      <div className="bg-green-50 rounded-lg p-6">
                        <h3 className="font-semibold text-gray-900 mb-4">Electrical System Components</h3>
                        <p className="text-gray-700 mb-4">Click on each component to learn its function:</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {course.modules[currentModule]?.content.components?.map((component, index) => (
                            <div
                              key={index}
                              className="bg-white rounded-lg p-4 border border-green-200 cursor-pointer hover:shadow-md transition"
                            >
                              <div className="flex items-center space-x-2 mb-2">
                                <Zap className="h-4 w-4 text-green-600" />
                                <span className="font-medium text-gray-900">{component.name}</span>
                              </div>
                              <p className="text-sm text-gray-600">{component.function}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Quiz Content */}
                  {course.modules[currentModule].type === 'quiz' && (
                    <div className="space-y-6">
                      <div className="bg-purple-50 rounded-lg p-6">
                        <h3 className="font-semibold text-gray-900 mb-4">Knowledge Check</h3>
                        <p className="text-gray-700 mb-6">Test your understanding of aircraft systems:</p>
                        
                        {course.modules[currentModule]?.content.questions?.map((question, qIndex) => (
                          <div key={qIndex} className="mb-6">
                            <h4 className="font-medium text-gray-900 mb-3">
                              {qIndex + 1}. {question.question}
                            </h4>
                            <div className="space-y-2">
                              {question.options.map((option, oIndex) => (
                                <button
                                  key={oIndex}
                                  onClick={() => handleQuizAnswer(oIndex, qIndex)}
                                  disabled={showResult}
                                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                                    showResult && oIndex === question.correct
                                      ? 'bg-green-100 border-green-300 text-green-800'
                                      : showResult && selectedAnswer === `q${qIndex}_a${oIndex}` && oIndex !== question.correct
                                      ? 'bg-red-100 border-red-300 text-red-800'
                                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <span>{option}</span>
                                    {showResult && oIndex === question.correct && (
                                      <CheckCircle className="h-4 w-4 text-green-600" />
                                    )}
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                        
                        {showResult && (
                          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                            <p className="text-sm text-blue-800">
                              <strong>Score:</strong> {score} / {course.modules[currentModule]?.content.questions?.length || 0}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Module Navigation */}
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                    <button
                      onClick={() => setCurrentModule(Math.max(0, currentModule - 1))}
                      disabled={currentModule === 0}
                      className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Previous</span>
                    </button>

                    <div className="flex items-center space-x-3">
                      {course.modules.map((_, index) => (
                        <div
                          key={index}
                          className={`w-2 h-2 rounded-full ${
                            index === currentModule
                              ? 'bg-blue-600'
                              : completedModules.includes(index)
                              ? 'bg-green-600'
                              : 'bg-gray-300'
                          }`}
                        />
                      ))}
                    </div>

                    {currentModule < course.modules.length - 1 ? (
                      <button
                        onClick={() => {
                          handleModuleComplete(currentModule)
                          setCurrentModule(currentModule + 1)
                        }}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                      >
                        <span>Next</span>
                        <Play className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          handleModuleComplete(currentModule)
                          // Course completion logic
                        }}
                        className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                      >
                        <Award className="h-4 w-4" />
                        <span>Complete Course</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Course Modules */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Course Modules</h3>
              <div className="space-y-2">
                {course.modules.map((module, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentModule(index)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      index === currentModule
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : completedModules.includes(index)
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium">Module {index + 1}: {module.title}</p>
                        <p className="text-xs text-gray-500 mt-1">{module.description}</p>
                      </div>
                      {completedModules.includes(index) && (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Course Info */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Course Information</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Category</span>
                  <p className="text-sm font-medium text-gray-900">{course.category}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Difficulty</span>
                  <p className="text-sm font-medium text-gray-900">{course.difficulty}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Estimated Time</span>
                  <p className="text-sm font-medium text-gray-900">{course.estimatedTime}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Total Modules</span>
                  <p className="text-sm font-medium text-gray-900">{course.modules.length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
