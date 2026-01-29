'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Plane, 
  Calendar, 
  Clock, 
  DollarSign, 
  Trophy, 
  AlertCircle,
  TrendingUp,
  Home,
  CheckCircle,
  Cloud,
  Wind,
  Eye,
  Droplets,
  Gauge,
  CloudRain,
  RefreshCw,
  Users,
  BookOpen,
  Target,
  Award,
  Activity,
  Star,
  Phone,
  Mail,
  MessageSquare,
  UserCheck,
  UserX,
  FileText,
  Clipboard,
  Bell,
  Settings,
  XCircle
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import InstructorChatWidget from '@/components/InstructorChatWidget'
import { getWeatherUpdates, getFlightConditionColor, getAlertSeverityColor, type WeatherData } from '@/lib/weather'

interface Instructor {
  id: string
  user_id: string
  instructor_id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  specializations: string[]
  total_students: number
  total_hours_flown: number
  rating: number
  status: string
  permissions: string[]
}

interface Student {
  id: string
  user_id: string
  student_number: string
  first_name: string
  last_name: string
  email: string
  phone: string
  program: string
  total_hours_flown: number
  status: string
  next_flight?: string
  progress_percentage: number
}

interface Flight {
  id: string
  student_id: string
  instructor_id: string
  aircraft_id: string
  scheduled_time: string
  duration_minutes: number
  flight_type: string
  status: string
  check_in_status?: 'not_checked_in' | 'checked_in' | 'missing'
  student: {
    user: {
      first_name: string
      last_name: string
    }
  }
  aircraft: {
    tail_number: string
    model: string
  }
}

export default function TeamDashboard() {
  const [instructor, setInstructor] = useState<Instructor | null>(null)
  const [students, setStudents] = useState<Student[]>([])
  const [flights, setFlights] = useState<Flight[]>([])
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [weatherLoading, setWeatherLoading] = useState(true)
  const [error, setError] = useState('')
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState('')
  const [showQuickCheckInModal, setShowQuickCheckInModal] = useState(false)
  const [todayFlightsForCheckIn, setTodayFlightsForCheckIn] = useState<Flight[]>([])
  const [showQuickFlightLogModal, setShowQuickFlightLogModal] = useState(false)
  const [selectedFlightForLog, setSelectedFlightForLog] = useState<Flight | null>(null)
  const [flightLogData, setFlightLogData] = useState({
    actual_duration: '',
    maneuvers_practiced: '',
    student_performance: '',
    instructor_notes: '',
    weather_conditions: ''
  })
  const [showContactStudentModal, setShowContactStudentModal] = useState(false)
  const [selectedStudentForContact, setSelectedStudentForContact] = useState<Student | null>(null)
  const [showStartFlightModal, setShowStartFlightModal] = useState(false)
  const [selectedFlightForStart, setSelectedFlightForStart] = useState<Flight | null>(null)
  const [flightStartTime, setFlightStartTime] = useState('')
  const [flightEndTime, setFlightEndTime] = useState('')

  // Check if we're in demo mode (accessed directly without authentication)
  const isDemoMode = typeof window !== 'undefined' && 
    (window.location.pathname === '/team-dashboard' && 
     !localStorage.getItem('userSession'))

  useEffect(() => {
    fetchInstructorData()
    fetchWeatherData()
  }, [])

  // Fetch weather data
  const fetchWeatherData = async () => {
    try {
      setWeatherLoading(true)
      const weatherData = await getWeatherUpdates()
      setWeather(weatherData)
    } catch (error) {
      console.error('Error fetching weather data:', error)
    } finally {
      setWeatherLoading(false)
    }
  }

  // Refresh weather every 10 minutes
  useEffect(() => {
    const interval = setInterval(fetchWeatherData, 10 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const fetchInstructorData = async () => {
    // Check if we're in demo mode (accessed directly without authentication)
    const isDemoMode = typeof window !== 'undefined' && 
      (window.location.pathname === '/team-dashboard' && 
       !localStorage.getItem('userSession'))

    console.log('Demo mode check:', {
      isWindowDefined: typeof window !== 'undefined',
      pathname: typeof window !== 'undefined' ? window.location.pathname : 'N/A',
      hasUserSession: typeof window !== 'undefined' ? localStorage.getItem('userSession') : 'N/A',
      isDemoMode,
      isSupabaseConfigured
    })

    if (isDemoMode || !isSupabaseConfigured) {
      console.log('Loading mock instructor data...')
      // Mock data for demo
      const mockInstructor: Instructor = {
        id: 'instructor-1',
        user_id: 'instructor-user',
        instructor_id: 'INST001',
        first_name: 'Michael',
        last_name: 'Johnson',
        email: 'instructor@sunstate.demo',
        phone: '(555) 987-6543',
        specializations: ['Private Pilot', 'Instrument Rating', 'Commercial Pilot'],
        total_students: 12,
        total_hours_flown: 2500,
        rating: 4.8,
        status: 'active',
        permissions: ['view_own_students', 'schedule_own_flights', 'basic_front_desk', 'view_weather', 'log_flights']
      }

      const mockStudents: Student[] = [
        {
          id: 'student-1',
          user_id: 'student-1',
          student_number: 'SS-2024-001',
          first_name: 'John',
          last_name: 'Doe',
          email: 'student@sunstate.demo',
          phone: '(555) 123-4567',
          program: 'Private Pilot',
          total_hours_flown: 87.5,
          status: 'active',
          next_flight: '2026-01-30T10:00:00Z',
          progress_percentage: 35
        },
        {
          id: 'student-2',
          user_id: 'student-2',
          student_number: 'SS-2024-002',
          first_name: 'Jane',
          last_name: 'Smith',
          email: 'jane.smith@sunstate.demo',
          phone: '(555) 234-5678',
          program: 'Instrument Rating',
          total_hours_flown: 150.0,
          status: 'active',
          next_flight: '2026-01-29T14:00:00Z',
          progress_percentage: 60
        },
        {
          id: 'student-3',
          user_id: 'student-3',
          student_number: 'SS-2024-003',
          first_name: 'Robert',
          last_name: 'Brown',
          email: 'robert.brown@sunstate.demo',
          phone: '(555) 345-6789',
          program: 'Commercial Pilot',
          total_hours_flown: 200.0,
          status: 'active',
          next_flight: '2026-01-31T09:00:00Z',
          progress_percentage: 80
        }
      ]

      const mockFlights: Flight[] = [
        {
          id: 'flight-1',
          student_id: 'student-1',
          instructor_id: 'instructor-1',
          aircraft_id: 'aircraft-1',
          scheduled_time: '2026-01-28T10:00:00Z',
          duration_minutes: 90,
          flight_type: 'Dual Instruction',
          status: 'scheduled',
          check_in_status: 'not_checked_in',
          student: {
            user: {
              first_name: 'John',
              last_name: 'Doe'
            }
          },
          aircraft: {
            tail_number: 'N12345',
            model: 'Cessna 172S'
          }
        },
        {
          id: 'flight-2',
          student_id: 'student-2',
          instructor_id: 'instructor-1',
          aircraft_id: 'aircraft-2',
          scheduled_time: '2026-01-28T14:00:00Z',
          duration_minutes: 120,
          flight_type: 'Instrument Practice',
          status: 'scheduled',
          check_in_status: 'not_checked_in',
          student: {
            user: {
              first_name: 'Jane',
              last_name: 'Smith'
            }
          },
          aircraft: {
            tail_number: 'N67890',
            model: 'Piper PA-28'
          }
        },
        {
          id: 'flight-3',
          student_id: 'student-3',
          instructor_id: 'instructor-1',
          aircraft_id: 'aircraft-1',
          scheduled_time: '2026-01-29T09:00:00Z',
          duration_minutes: 60,
          flight_type: 'Solo Practice',
          status: 'scheduled',
          check_in_status: 'not_checked_in',
          student: {
            user: {
              first_name: 'Robert',
              last_name: 'Brown'
            }
          },
          aircraft: {
            tail_number: 'N12345',
            model: 'Cessna 172S'
          }
        }
      ]

      console.log('Setting mock data...')
      setInstructor(mockInstructor)
      setStudents(mockStudents)
      setFlights(mockFlights)
      
      // Set today's flights for quick check-in
      const today = new Date()
      const todayFlights = mockFlights.filter(f => {
        const flightDate = new Date(f.scheduled_time)
        return flightDate.toDateString() === today.toDateString()
      })
      setTodayFlightsForCheckIn(todayFlights)
      
      setLoading(false)
      console.log('Mock data set successfully')
      return
    }

    try {
      // In production, fetch from database
      setLoading(false)
    } catch (error: any) {
      console.error('Error fetching instructor data:', error)
      setError(error.message || 'Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading instructor dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-4">
            <h2 className="text-red-800 font-semibold mb-2">Error Loading Dashboard</h2>
            <p className="text-red-600">{error}</p>
          </div>
          <Link href="/login" className="text-blue-600 hover:text-blue-700 underline">
            Go to login
          </Link>
        </div>
      </div>
    )
  }

  if (!instructor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Instructor data not found</p>
          <Link href="/login" className="text-blue-600 hover:text-blue-700 underline">
            Go to login
          </Link>
        </div>
      </div>
    )
  }

  const instructorName = `${instructor.first_name} ${instructor.last_name}`
  const todayFlights = flights.filter(f => {
    const flightDate = new Date(f.scheduled_time)
    const today = new Date()
    return flightDate.toDateString() === today.toDateString()
  })

  const upcomingFlights = flights.filter(f => 
    f.status === 'scheduled' && new Date(f.scheduled_time) > new Date()
  ).slice(0, 5)

  const activeStudents = students.filter(s => s.status === 'active')

  const handleQuickCheckIn = (flightId: string, status: 'checked_in' | 'missing') => {
    // Update local state
    setFlights(prev => prev.map(flight => 
      flight.id === flightId 
        ? { ...flight, check_in_status: status }
        : flight
    ))
    
    // Update today's flights for check-in
    setTodayFlightsForCheckIn(prev => prev.map(flight => 
      flight.id === flightId 
        ? { ...flight, check_in_status: status }
        : flight
    ))
    
    // Show notification
    const flight = todayFlightsForCheckIn.find(f => f.id === flightId)
    const studentName = flight ? `${flight.student.user.first_name} ${flight.student.user.last_name}` : 'Student'
    const action = status === 'checked_in' ? 'checked in' : 'marked as missing'
    
    setNotificationMessage(`${studentName} has been ${action} successfully!`)
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const handleQuickFlightLog = () => {
    // Get today's completed flights that can be logged
    const completedFlights = todayFlightsForCheckIn.filter(flight => 
      flight.check_in_status === 'checked_in' || flight.status === 'completed'
    )
    
    if (completedFlights.length === 0) {
      setNotificationMessage('No checked-in flights available to log. Please check in students first.')
      setShowNotification(true)
      setTimeout(() => setShowNotification(false), 3000)
      return
    }
    
    setSelectedFlightForLog(completedFlights[0]) // Default to first completed flight
    setShowQuickFlightLogModal(true)
  }

  const handleSaveFlightLog = () => {
    if (!selectedFlightForLog) return
    
    // Update flight status to completed
    setFlights(prev => prev.map(flight => 
      flight.id === selectedFlightForLog.id 
        ? { ...flight, status: 'completed' }
        : flight
    ))
    
    // Update today's flights
    setTodayFlightsForCheckIn(prev => prev.map(flight => 
      flight.id === selectedFlightForLog.id 
        ? { ...flight, status: 'completed' }
        : flight
    ))
    
    // Reset form
    setFlightLogData({
      actual_duration: '',
      maneuvers_practiced: '',
      student_performance: '',
      instructor_notes: '',
      weather_conditions: ''
    })
    
    // Show notification
    const studentName = `${selectedFlightForLog.student.user.first_name} ${selectedFlightForLog.student.user.last_name}`
    setNotificationMessage(`Flight log for ${studentName} has been saved successfully!`)
    setShowNotification(true)
    setShowQuickFlightLogModal(false)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const handleContactStudent = () => {
    // Get active students and select the first one by default
    if (activeStudents.length > 0) {
      setSelectedStudentForContact(activeStudents[0])
      setShowContactStudentModal(true)
    } else {
      setNotificationMessage('No active students available to contact.')
      setShowNotification(true)
      setTimeout(() => setShowNotification(false), 3000)
    }
  }

  const getStudentFlights = (studentId: string) => {
    return flights.filter(flight => flight.student_id === studentId)
  }

  const handleScheduleCheckIn = (flightId: string, status: 'checked_in' | 'missing') => {
    // Update local state
    setFlights(prev => prev.map(flight => 
      flight.id === flightId 
        ? { ...flight, check_in_status: status }
        : flight
    ))
    
    // Update today's flights for check-in
    setTodayFlightsForCheckIn(prev => prev.map(flight => 
      flight.id === flightId 
        ? { ...flight, check_in_status: status }
        : flight
    ))
    
    // Show notification
    const flight = flights.find(f => f.id === flightId)
    const studentName = flight ? `${flight.student.user.first_name} ${flight.student.user.last_name}` : 'Student'
    const action = status === 'checked_in' ? 'checked in' : 'marked as missing'
    
    setNotificationMessage(`${studentName} has been ${action} successfully!`)
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const handleStartFlight = (flight: Flight) => {
    setSelectedFlightForStart(flight)
    
    // Calculate default times based on scheduled time
    const scheduledTime = new Date(flight.scheduled_time)
    const scheduledEndTime = new Date(scheduledTime.getTime() + flight.duration_minutes * 60000)
    const bufferedEndTime = new Date(scheduledEndTime.getTime() + 30 * 60000) // Add 30 minutes buffer
    
    // Format times for input fields
    const formatTimeForInput = (date: Date) => {
      return date.toISOString().slice(0, 16)
    }
    
    setFlightStartTime(formatTimeForInput(scheduledTime))
    setFlightEndTime(formatTimeForInput(bufferedEndTime))
    setShowStartFlightModal(true)
  }

  const handleConfirmStartFlight = () => {
    if (!selectedFlightForStart) return
    
    // Update flight status to in_progress
    setFlights(prev => prev.map(flight => 
      flight.id === selectedFlightForStart.id 
        ? { ...flight, status: 'in_progress' }
        : flight
    ))
    
    // Update today's flights
    setTodayFlightsForCheckIn(prev => prev.map(flight => 
      flight.id === selectedFlightForStart.id 
        ? { ...flight, status: 'in_progress' }
        : flight
    ))
    
    // Show notification
    const studentName = `${selectedFlightForStart.student.user.first_name} ${selectedFlightForStart.student.user.last_name}`
    setNotificationMessage(`Flight with ${studentName} has started successfully!`)
    setShowNotification(true)
    setShowStartFlightModal(false)
    setTimeout(() => setShowNotification(false), 3000)
  }


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link href="/" className="flex items-center space-x-2">
              <Plane className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-bold">SunState Aviation</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
              <Home className="h-5 w-5 mr-1" />
              Home
            </Link>
            <Link href="/settings" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors group">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white group-hover:bg-green-700 transition-colors">
                {instructorName.charAt(0)}
              </div>
              <span className="text-sm font-medium group-hover:text-gray-900">{instructorName}</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {instructorName}!
            </h1>
            <div className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
              Instructor
            </div>
          </div>
          <p className="text-gray-600">
            Instructor ID: {instructor.instructor_id} • {instructor.total_students} Students • {instructor.total_hours_flown} Total Hours
          </p>
        </div>

        {/* Weather Notice */}
        <div className="bg-white rounded-lg shadow-sm border mb-8">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Weather Notice</h2>
              <button
                onClick={fetchWeatherData}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded hover:bg-gray-100"
                disabled={weatherLoading}
              >
                <div className={`h-5 w-5 ${weatherLoading ? 'animate-spin' : ''} border-2 border-gray-400 border-t-blue-600 rounded-full`}></div>
              </button>
            </div>
            
            {weatherLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : weather ? (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-blue-900">Location</span>
                      <Plane className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="font-bold text-gray-900 text-lg">{weather.location}</div>
                    <div className="text-sm text-blue-700 mt-1">{weather.condition}</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-green-900">Flight Conditions</span>
                      <Plane className="h-5 w-5 text-green-600" />
                    </div>
                    <div className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${getFlightConditionColor(weather.flightConditions)}`}>
                      {weather.flightConditions}
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">{weather.temperature}°F</div>
                      <div className="text-sm text-gray-600 mt-1">Temperature</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="h-5 w-5 text-gray-400">💨</div>
                        <span className="text-3xl font-bold text-gray-900">{weather.windSpeed}</span>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">Wind (kt)</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="h-5 w-5 text-gray-400">👁️</div>
                        <span className="text-3xl font-bold text-gray-900">{weather.visibility}</span>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">Visibility (mi)</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">{weather.ceiling/1000}k</div>
                      <div className="text-sm text-gray-600 mt-1">Ceiling (ft)</div>
                    </div>
                  </div>
                </div>

                {weather.alerts && weather.alerts.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-5 w-5 text-amber-600" />
                      <span className="font-semibold text-gray-900">Active Weather Alerts</span>
                    </div>
                    {weather.alerts.map((alert, index) => (
                      <div key={index} className={`border-l-4 rounded-lg p-4 ${getAlertSeverityColor(alert.severity)}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="font-semibold text-gray-900">{alert.title}</div>
                            <div className="text-sm text-gray-700 mt-1">{alert.description}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-600">
                <div className="h-16 w-16 text-gray-300 mx-auto mb-4">☁️</div>
                <p className="text-lg font-medium">Unable to load weather data</p>
                <p className="text-sm text-gray-500 mt-1">Please try refreshing</p>
              </div>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Students</span>
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{instructor.total_students}</div>
            <div className="text-sm text-gray-500 mt-1">Active students</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Today's Flights</span>
              <Calendar className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{todayFlights.length}</div>
            <div className="text-sm text-gray-500 mt-1">Scheduled today</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Hours</span>
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{instructor.total_hours_flown}</div>
            <div className="text-sm text-gray-500 mt-1">Flight hours</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Rating</span>
              <Star className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{instructor.rating}</div>
            <div className="text-sm text-gray-500 mt-1">Student rating</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="space-y-6">
          {/* AI Chat Widget - Full Width */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <InstructorChatWidget />
          </div>
          
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Today's Schedule - Full Width */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Today's Schedule</h2>
                  <Calendar className="h-5 w-5 text-gray-400" />
                </div>
                {todayFlights.length > 0 ? (
                  <div className="space-y-4">
                    {todayFlights.map((flight) => (
                      <div key={flight.id} className="bg-green-50 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <div className="font-semibold text-gray-900">
                              {new Date(flight.scheduled_time).toLocaleTimeString('en-US', { 
                                hour: 'numeric', 
                                minute: '2-digit' 
                              })}
                            </div>
                            <div className="text-sm text-gray-600">
                              {flight.student.user.first_name} {flight.student.user.last_name}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">{(flight.duration_minutes / 60).toFixed(1)}h</div>
                            <div className="text-sm text-gray-600">{flight.flight_type}</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Aircraft:</span>
                            <span className="ml-2 font-medium">{flight.aircraft.tail_number}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Status:</span>
                            <span className="ml-2 font-medium text-green-600">{flight.status}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2 mt-3">
                          {flight.check_in_status === 'not_checked_in' && (
                            <>
                              <button 
                                onClick={() => handleScheduleCheckIn(flight.id, 'checked_in')}
                                className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                              >
                                Check-in Student
                              </button>
                              <button 
                                onClick={() => handleScheduleCheckIn(flight.id, 'missing')}
                                className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition"
                              >
                                Mark Missing
                              </button>
                            </>
                          )}
                          {flight.check_in_status === 'checked_in' && flight.status === 'scheduled' && (
                            <button 
                              onClick={() => handleStartFlight(flight)}
                              className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
                            >
                              Start Flight
                            </button>
                          )}
                          {flight.status === 'in_progress' && (
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded font-medium">
                              In Progress
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 p-6 rounded-lg text-center">
                    <p className="text-gray-600 mb-4">No flights scheduled for today</p>
                    <Link href="/instructor-schedule" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition inline-block">
                      View Schedule
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar - Quick Actions & Tools */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                <div className="space-y-2">
                  <button 
                    onClick={() => setShowQuickCheckInModal(true)}
                    className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-left flex items-center space-x-3"
                  >
                    <UserCheck className="h-5 w-5" />
                    <span>Student Check-in</span>
                  </button>
                  <button 
                    onClick={handleQuickFlightLog}
                    className="w-full py-3 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-left flex items-center space-x-3"
                  >
                    <FileText className="h-5 w-5" />
                    <span>Log Flight</span>
                  </button>
                  <button 
                    onClick={handleContactStudent}
                    className="w-full py-3 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-left flex items-center space-x-3"
                  >
                    <Phone className="h-5 w-5" />
                    <span>Contact Student</span>
                  </button>
                  <Link href="/instructor-schedule" className="w-full py-3 px-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition text-left flex items-center space-x-3">
                    <Calendar className="h-5 w-5" />
                    <span>View Schedule</span>
                  </Link>
                </div>
              </div>

              {/* Your Permissions */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Your Access</h2>
                  <Settings className="h-5 w-5 text-gray-400" />
                </div>
                <div className="space-y-2">
                  {instructor.permissions.map((permission, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm text-gray-700 capitalize">
                        {permission.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-900">Team Member Access</div>
                    <div className="text-xs text-blue-700 mt-1">Limited to your students and flights</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Students Overview */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold mb-4">Your Students</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeStudents.map((student) => (
                <div key={student.id} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold text-gray-900">
                      {student.first_name} {student.last_name}
                    </div>
                    <div className="text-sm text-gray-600">{student.student_number}</div>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Program:</span>
                      <span className="font-medium">{student.program}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Hours:</span>
                      <span className="font-medium">{student.total_hours_flown}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Progress:</span>
                      <span className="font-medium">{student.progress_percentage}%</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${student.progress_percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Specializations */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold mb-4">Your Specializations</h2>
            <div className="flex flex-wrap gap-2">
              {instructor.specializations.map((spec, index) => (
                <div key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {spec}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notification */}
        {showNotification && (
          <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2">
            <CheckCircle className="h-5 w-5" />
            <span>{notificationMessage}</span>
          </div>
        )}

        {/* Quick Check-in Modal */}
        {showQuickCheckInModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Quick Student Check-in</h3>
                <button
                  onClick={() => setShowQuickCheckInModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              {todayFlightsForCheckIn.length > 0 ? (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 mb-4">
                    Today's flights - {new Date().toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  
                  {todayFlightsForCheckIn.map((flight) => (
                    <div key={flight.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="font-semibold text-gray-900">
                            {flight.student.user.first_name} {flight.student.user.last_name}
                          </div>
                          <div className="text-sm text-gray-600">
                            {new Date(flight.scheduled_time).toLocaleTimeString('en-US', { 
                              hour: 'numeric', 
                              minute: '2-digit' 
                            })} • {flight.duration_minutes} min • {flight.flight_type}
                          </div>
                          <div className="text-sm text-gray-600">
                            Aircraft: {flight.aircraft.tail_number}
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            flight.check_in_status === 'checked_in' ? 'bg-green-100 text-green-800' :
                            flight.check_in_status === 'missing' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {flight.check_in_status === 'checked_in' ? 'Checked In' :
                             flight.check_in_status === 'missing' ? 'Missing' : 'Not Checked In'}
                          </span>
                        </div>
                      </div>

                      {flight.check_in_status === 'not_checked_in' && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleQuickCheckIn(flight.id, 'checked_in')}
                            className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center space-x-2"
                          >
                            <UserCheck className="h-4 w-4" />
                            <span>Check In</span>
                          </button>
                          <button
                            onClick={() => handleQuickCheckIn(flight.id, 'missing')}
                            className="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center space-x-2"
                          >
                            <UserX className="h-4 w-4" />
                            <span>Mark Missing</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <UserCheck className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No flights scheduled for today</h3>
                  <p className="text-gray-600 mb-4">Check back tomorrow for scheduled flights</p>
                  <Link 
                    href="/instructor-schedule" 
                    className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>View Full Schedule</span>
                  </Link>
                </div>
              )}

              <div className="flex space-x-3 mt-6 pt-4 border-t border-gray-200">
                <Link 
                  href="/instructor-schedule" 
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center"
                >
                  View Full Schedule
                </Link>
                <button
                  onClick={() => setShowQuickCheckInModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Quick Flight Log Modal */}
        {showQuickFlightLogModal && selectedFlightForLog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Log Flight</h3>
                <button
                  onClick={() => setShowQuickFlightLogModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Flight Information */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Flight Details</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Student:</span>
                      <div className="font-medium">{selectedFlightForLog.student.user.first_name} {selectedFlightForLog.student.user.last_name}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Flight Type:</span>
                      <div className="font-medium">{selectedFlightForLog.flight_type}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Aircraft:</span>
                      <div className="font-medium">{selectedFlightForLog.aircraft.tail_number}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Scheduled Duration:</span>
                      <div className="font-medium">{selectedFlightForLog.duration_minutes} minutes</div>
                    </div>
                  </div>
                </div>

                {/* Flight Log Form */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Actual Duration (minutes) *
                  </label>
                  <input
                    type="number"
                    value={flightLogData.actual_duration}
                    onChange={(e) => setFlightLogData(prev => ({ ...prev, actual_duration: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter actual flight duration"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Maneuvers Practiced *
                  </label>
                  <textarea
                    value={flightLogData.maneuvers_practiced}
                    onChange={(e) => setFlightLogData(prev => ({ ...prev, maneuvers_practiced: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={3}
                    placeholder="List maneuvers practiced during the flight (e.g., Takeoffs, Landings, Stalls, Turns)"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Student Performance *
                  </label>
                  <textarea
                    value={flightLogData.student_performance}
                    onChange={(e) => setFlightLogData(prev => ({ ...prev, student_performance: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={3}
                    placeholder="Assess student performance and progress"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Weather Conditions
                  </label>
                  <textarea
                    value={flightLogData.weather_conditions}
                    onChange={(e) => setFlightLogData(prev => ({ ...prev, weather_conditions: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={2}
                    placeholder="Describe weather conditions during flight"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Instructor Notes
                  </label>
                  <textarea
                    value={flightLogData.instructor_notes}
                    onChange={(e) => setFlightLogData(prev => ({ ...prev, instructor_notes: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={3}
                    placeholder="Additional notes or recommendations for future lessons"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6 pt-4 border-t border-gray-200">
                <button
                  onClick={handleSaveFlightLog}
                  disabled={!flightLogData.actual_duration || !flightLogData.maneuvers_practiced || !flightLogData.student_performance}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Save Flight Log
                </button>
                <Link 
                  href="/instructor-schedule" 
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center"
                >
                  View Full Schedule
                </Link>
                <button
                  onClick={() => setShowQuickFlightLogModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Contact Student Modal */}
        {showContactStudentModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-3xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Contact Student</h3>
                <button
                  onClick={() => setShowContactStudentModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              {/* Student Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Student</label>
                <select
                  value={selectedStudentForContact?.id || ''}
                  onChange={(e) => {
                    const student = activeStudents.find(s => s.id === e.target.value)
                    setSelectedStudentForContact(student || null)
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  {activeStudents.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.first_name} {student.last_name} - {student.program}
                    </option>
                  ))}
                </select>
              </div>

              {selectedStudentForContact && (
                <div className="space-y-6">
                  {/* Student Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Student Information</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-sm text-gray-600">Student ID:</span>
                        <div className="font-medium">{selectedStudentForContact.student_number}</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Program:</span>
                        <div className="font-medium">{selectedStudentForContact.program}</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Email:</span>
                        <div className="font-medium">{selectedStudentForContact.email}</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Phone:</span>
                        <div className="font-medium">{selectedStudentForContact.phone}</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Total Hours:</span>
                        <div className="font-medium">{selectedStudentForContact.total_hours_flown} hours</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Progress:</span>
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 w-20">
                            <div 
                              className="bg-purple-600 h-2 rounded-full" 
                              style={{ width: `${selectedStudentForContact.progress_percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{selectedStudentForContact.progress_percentage}%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Student Schedule */}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Upcoming Schedule</h4>
                    {getStudentFlights(selectedStudentForContact.id).length > 0 ? (
                      <div className="space-y-3">
                        {getStudentFlights(selectedStudentForContact.id).map((flight) => (
                          <div key={flight.id} className="bg-white p-3 rounded-lg border border-blue-200">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="font-medium text-gray-900">
                                  {new Date(flight.scheduled_time).toLocaleString('en-US', {
                                    weekday: 'short',
                                    month: 'short',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </div>
                                <div className="text-sm text-gray-600">
                                  {flight.duration_minutes} min • {flight.flight_type}
                                </div>
                                <div className="text-sm text-gray-600">
                                  Aircraft: {flight.aircraft.tail_number}
                                </div>
                              </div>
                              <div className="text-right">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  flight.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                                  flight.status === 'completed' ? 'bg-green-100 text-green-800' :
                                  flight.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                  {flight.status.replace('_', ' ')}
                                </span>
                                {flight.check_in_status && (
                                  <div className="mt-1">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                      flight.check_in_status === 'checked_in' ? 'bg-green-100 text-green-800' :
                                      flight.check_in_status === 'missing' ? 'bg-red-100 text-red-800' :
                                      'bg-gray-100 text-gray-800'
                                    }`}>
                                      {flight.check_in_status === 'checked_in' ? 'Checked In' :
                                       flight.check_in_status === 'missing' ? 'Missing' : 'Not Checked In'}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-4">
                        <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                        <p className="text-gray-600">No scheduled flights</p>
                      </div>
                    )}
                  </div>

                  {/* Contact Actions */}
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Contact Options</h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      <a
                        href={`mailto:${selectedStudentForContact.email}`}
                        className="flex items-center justify-center space-x-2 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Send Email</span>
                      </a>
                      <a
                        href={`tel:${selectedStudentForContact.phone}`}
                        className="flex items-center justify-center space-x-2 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                      >
                        <Phone className="h-4 w-4" />
                        <span>Call Student</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex space-x-3 mt-6 pt-4 border-t border-gray-200">
                <Link 
                  href="/instructor-schedule" 
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center"
                >
                  View Full Schedule
                </Link>
                <button
                  onClick={() => setShowContactStudentModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Start Flight Modal */}
        {showStartFlightModal && selectedFlightForStart && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Start Flight</h3>
                <button
                  onClick={() => setShowStartFlightModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Flight Information */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Flight Details</h4>
                  <div className="space-y-1 text-sm">
                    <div>
                      <span className="text-gray-600">Student:</span>
                      <div className="font-medium">{selectedFlightForStart.student.user.first_name} {selectedFlightForStart.student.user.last_name}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Flight Type:</span>
                      <div className="font-medium">{selectedFlightForStart.flight_type}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Aircraft:</span>
                      <div className="font-medium">{selectedFlightForStart.aircraft.tail_number}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Scheduled Duration:</span>
                      <div className="font-medium">{selectedFlightForStart.duration_minutes} minutes</div>
                    </div>
                  </div>
                </div>

                {/* Time Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Time
                  </label>
                  <input
                    type="datetime-local"
                    value={flightStartTime}
                    onChange={(e) => setFlightStartTime(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Time (includes 30min buffer)
                  </label>
                  <input
                    type="datetime-local"
                    value={flightEndTime}
                    onChange={(e) => setFlightEndTime(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <strong>Note:</strong> A 30-minute buffer has been automatically added to the end time for flexibility.
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={handleConfirmStartFlight}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Start Flight
                </button>
                <button
                  onClick={() => setShowStartFlightModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
