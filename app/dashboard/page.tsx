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
  RefreshCw
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import DashboardChatWidget from '@/components/DashboardChatWidget'
import { getWeatherUpdates, getFlightConditionColor, getAlertSeverityColor, type WeatherData } from '@/lib/weather'

interface Student {
  id: string
  user_id: string
  student_number: string
  program_id: string
  total_hours_flown: number
  status: string
  user: {
    first_name: string
    last_name: string
    email: string
  }
  program: {
    name: string
    required_hours: number
  }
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
  instructor: {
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

export default function Dashboard() {
  const [student, setStudent] = useState<Student | null>(null)
  const [flights, setFlights] = useState<Flight[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState('')
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [weatherLoading, setWeatherLoading] = useState(true)

  useEffect(() => {
    fetchStudentData()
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

  // Listen for real-time flight updates
  useEffect(() => {
    const handleFlightScheduled = (event: CustomEvent) => {
      const newFlight = event.detail
      // Update the flights array with the new flight
      setFlights(prev => [newFlight, ...(prev || [])])
      
      // Show notification
      const flightDate = new Date(newFlight.scheduled_time)
      const formattedDate = flightDate.toLocaleDateString('en-US', { 
        weekday: 'long', 
        month: 'long', 
        day: 'numeric' 
      })
      const formattedTime = flightDate.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit' 
      })
      
      setNotificationMessage(`Flight scheduled for ${formattedDate} at ${formattedTime}`)
      setShowNotification(true)
      
      // Hide notification after 5 seconds
      setTimeout(() => {
        setShowNotification(false)
      }, 5000)
    }

    // Check for stored flight data on component mount
    const storedFlight = localStorage.getItem('nextScheduledFlight')
    if (storedFlight) {
      try {
        const newFlight = JSON.parse(storedFlight)
        setFlights(prev => [newFlight, ...(prev || [])])
        // Clear the stored flight after loading
        localStorage.removeItem('nextScheduledFlight')
      } catch (error) {
        console.error('Error parsing stored flight data:', error)
      }
    }

    // Add event listener for real-time updates
    window.addEventListener('flightScheduled', handleFlightScheduled as EventListener)
    
    return () => {
      window.removeEventListener('flightScheduled', handleFlightScheduled as EventListener)
    }
  }, [])

  const fetchStudentData = async () => {
    // If Supabase is not configured, show demo mode
    if (!isSupabaseConfigured) {
      setLoading(false)
      return
    }

    try {
      // Get current user
      const { data: { user } } = await supabase!.auth.getUser()
      
      if (!user) {
        setError('Please log in to view your dashboard')
        setLoading(false)
        return
      }

      // Fetch student data with user and program info
      const { data: studentData, error: studentError } = await supabase!
        .from('students')
        .select(`
          *,
          user:users!students_user_id_fkey (
            first_name,
            last_name,
            email
          ),
          program:programs (
            name,
            required_hours
          )
        `)
        .eq('user_id', user.id)
        .maybeSingle() // Use maybeSingle() instead of single() to handle no results

      if (studentError) throw studentError

      // If no student record, show an error
      if (!studentData) {
        setError('No student record found. Please contact an administrator.')
        setLoading(false)
        return
      }

      // Fetch flights for this student
      const { data: flightData, error: flightError } = await supabase!
        .from('flights')
        .select(`
          *,
          instructor:instructors!flights_instructor_id_fkey (
            user:users!instructors_user_id_fkey (
              first_name,
              last_name
            )
          ),
          aircraft:aircraft (
            tail_number,
            model
          )
        `)
        .eq('student_id', studentData.id)
        .order('scheduled_time', { ascending: false })
        .limit(10)

      if (flightError) throw flightError

      setStudent(studentData)
      setFlights(flightData || [])
    } catch (error: any) {
      console.error('Error fetching student data:', error)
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
          <p className="text-gray-600">Loading dashboard...</p>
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

  if (!isSupabaseConfigured) {
    // Show demo mode
    const demoStudent = {
      id: 'demo-student',
      user_id: 'demo-user',
      student_number: 'SS-2024-001',
      program_id: 'demo-program',
      total_hours_flown: 87.5,
      status: 'active',
      user: {
        first_name: 'John',
        last_name: 'Doe',
        email: 'student@sunstate.demo'
      },
      program: {
        name: 'Commercial Pilot',
        required_hours: 250
      }
    }
    
    const demoFlights = [
      {
        id: 'demo-flight-1',
        student_id: 'demo-student',
        instructor_id: 'demo-instructor',
        aircraft_id: 'demo-aircraft',
        scheduled_time: '2026-01-30T10:00:00Z',
        duration_minutes: 90,
        flight_type: 'Cross Country',
        status: 'scheduled',
        instructor: {
          user: {
            first_name: 'Mike',
            last_name: 'Johnson'
          }
        },
        aircraft: {
          tail_number: 'N12345',
          model: 'Cessna 172S'
        }
      },
      {
        id: 'demo-flight-2',
        student_id: 'demo-student',
        instructor_id: 'demo-instructor',
        aircraft_id: 'demo-aircraft',
        scheduled_time: '2026-01-25T14:00:00Z',
        duration_minutes: 90,
        flight_type: 'Cross Country',
        status: 'completed',
        instructor: {
          user: {
            first_name: 'Mike',
            last_name: 'Johnson'
          }
        },
        aircraft: {
          tail_number: 'N12345',
          model: 'Cessna 172S'
        }
      }
    ]

    setStudent(demoStudent)
    setFlights(demoFlights)
    setLoading(false)
    return
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Student data not found</p>
          <Link href="/login" className="text-blue-600 hover:text-blue-700 underline">
            Go to login
          </Link>
        </div>
      </div>
    )
  }

  // Calculate next flight
  const nextFlight = flights?.find(f => f.status === 'scheduled' && new Date(f.scheduled_time) > new Date())
  const recentFlights = flights?.filter(f => f.status === 'completed').slice(0, 3)
  
  // Mock achievements for now (will be implemented later)
  const achievements = [
    { name: 'First Solo', date: student.total_hours_flown > 20 ? '2025-12-15' : null, completed: student.total_hours_flown > 20 },
    { name: 'Cross Country Solo', date: student.total_hours_flown > 50 ? '2026-01-10' : null, completed: student.total_hours_flown > 50 },
    { name: 'Night Flight', date: student.total_hours_flown > 40 ? '2026-01-05' : null, completed: student.total_hours_flown > 40 },
  ]

  const progressPercentage = Math.min((student.total_hours_flown / student.program.required_hours) * 100, 100)
  const studentName = `${student.user.first_name} ${student.user.last_name}`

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
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white group-hover:bg-blue-700 transition-colors">
                {studentName.charAt(0)}
              </div>
              <span className="text-sm font-medium group-hover:text-gray-900">{studentName}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Success Notification */}
      {showNotification && (
        <div className="fixed top-20 right-4 z-50 max-w-sm">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 shadow-lg">
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-green-900">Flight Scheduled Successfully!</div>
                <div className="text-sm text-green-800 mt-1">{notificationMessage}</div>
              </div>
              <button
                onClick={() => setShowNotification(false)}
                className="text-green-600 hover:text-green-800"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {studentName}!
            </h1>
            {!isSupabaseConfigured && (
              <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded">
                Demo Mode
              </span>
            )}
          </div>
          <p className="text-gray-600">
            {student.program.name} • Student #{student.student_number}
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
                <RefreshCw className={`h-5 w-5 ${weatherLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
            
            {weatherLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : weather ? (
              <div className="space-y-6">
                {/* Current Conditions Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-blue-900">Location</span>
                      <Cloud className="h-5 w-5 text-blue-600" />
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

                {/* Weather Details Grid */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">{weather.temperature}°F</div>
                      <div className="text-sm text-gray-600 mt-1">Temperature</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <Wind className="h-5 w-5 text-gray-400" />
                        <span className="text-3xl font-bold text-gray-900">{weather.windSpeed}</span>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">Wind (kt)</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <Eye className="h-5 w-5 text-gray-400" />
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

                {/* Weather Alerts */}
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

                {/* Additional Weather Info */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-3 bg-blue-50 p-3 rounded-lg">
                    <Droplets className="h-5 w-5 text-blue-600" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{weather.humidity}%</div>
                      <div className="text-xs text-gray-600">Humidity</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 bg-purple-50 p-3 rounded-lg">
                    <Gauge className="h-5 w-5 text-purple-600" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{weather.pressure} mb</div>
                      <div className="text-xs text-gray-600">Pressure</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 bg-green-50 p-3 rounded-lg">
                    <Wind className="h-5 w-5 text-green-600" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{weather.windGust} kt</div>
                      <div className="text-xs text-gray-600">Wind Gust</div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-600">
                <CloudRain className="h-16 w-16 text-gray-300 mx-auto mb-4" />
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
              <span className="text-gray-600 text-sm">Total Hours</span>
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{student.total_hours_flown}</div>
            <div className="text-sm text-gray-500 mt-1">of {student.program.required_hours} required</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Progress</span>
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{progressPercentage.toFixed(1)}%</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2 overflow-hidden">
              <div 
                className="bg-green-600 h-2 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressPercentage}%`, maxWidth: '100%' }}
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Account Balance</span>
              <DollarSign className="h-5 w-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">$2,450.00</div>
            <Link href="/make-payment?from=student-dashboard" className="text-sm text-blue-600 hover:underline mt-1 inline-block">
              Make Payment
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Achievements</span>
              <Trophy className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {achievements.filter(a => a.completed).length}
            </div>
            <div className="text-sm text-gray-500 mt-1">
              of {achievements.length} milestones
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="space-y-6">
          {/* AI Chat Widget - Full Width */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <DashboardChatWidget />
          </div>
          
          <div className="grid lg:grid-cols-1 gap-6">
            {/* Next Flight - Full Width */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Next Scheduled Flight</h2>
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              {nextFlight ? (
                <div className="bg-blue-50 p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">
                        {new Date(nextFlight.scheduled_time).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </div>
                      <div className="text-lg text-gray-600">
                        {new Date(nextFlight.scheduled_time).toLocaleTimeString('en-US', { 
                          hour: 'numeric', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </div>
                    <Link href={`/flight-details/${nextFlight.id}`} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                      View Details
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-blue-100">
                    <div>
                      <div className="text-sm text-gray-600">Instructor</div>
                      <div className="font-medium">
                        {nextFlight.instructor?.user?.first_name || 'Instructor'} {nextFlight.instructor?.user?.last_name || ''}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Aircraft</div>
                      <div className="font-medium">{nextFlight.aircraft?.tail_number || 'Aircraft'} - {nextFlight.aircraft?.model || ''}</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <p className="text-gray-600 mb-4">No flights scheduled</p>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    Schedule Flight
                  </button>
                </div>
              )}
            </div>

            {/* Recent Flights - Full Width */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-xl font-semibold mb-4">Recent Flights</h2>
              {recentFlights && recentFlights.length > 0 ? (
                <div className="space-y-4">
                  {recentFlights.map((flight) => (
                    <Link key={flight.id} href={`/flight-details/${flight.id}`} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Plane className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium">{flight.flight_type}</div>
                          <div className="text-sm text-gray-600">
                            {new Date(flight.scheduled_time).toLocaleDateString()} • {flight.instructor?.user?.first_name || 'Instructor'} {flight.instructor?.user?.last_name || ''}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{(flight.duration_minutes / 60).toFixed(1)}h</div>
                        <div className="text-sm text-gray-600">Logged</div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-600">
                  No completed flights yet
                </div>
              )}
            </div>

            {/* Achievements & Quick Actions Grid */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Achievements */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h2 className="text-xl font-semibold mb-4">Achievements</h2>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                        achievement.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {achievement.completed ? '✓' : '○'}
                      </div>
                      <div className="flex-1">
                        <div className={`font-medium ${
                          achievement.completed ? 'text-gray-900' : 'text-gray-500'
                        }`}>
                          {achievement.name}
                        </div>
                        {achievement.date && (
                          <div className="text-sm text-gray-500">
                            {new Date(achievement.date).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                    <span className="text-sm text-gray-600">
                      {achievements.filter(a => a.completed).length} of {achievements.length}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-500 ease-out"
                      style={{ 
                        width: `${(achievements.filter(a => a.completed).length / achievements.length) * 100}%`,
                        maxWidth: '100%'
                      }}
                    />
                  </div>
                  <div className="mt-2 text-center">
                    <span className="text-sm font-semibold text-green-600">
                      {Math.round((achievements.filter(a => a.completed).length / achievements.length) * 100)}%
                    </span>
                    <span className="text-sm text-gray-500 ml-1">Complete</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                <div className="space-y-2">
                  <Link href="/reschedule" className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-left block">
                    Schedule New Flight
                  </Link>
                  <Link href="/logbook" className="w-full py-3 px-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition text-left block">
                    View Logbook
                  </Link>
                  <Link href="/make-payment?from=student-dashboard" className="w-full py-3 px-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition text-left block">
                    Make Payment
                  </Link>
                  <Link href="/contact-instructor" className="w-full py-3 px-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition text-left block">
                    Contact Instructor
                  </Link>
                  <Link href="/settings" className="w-full py-3 px-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition text-left block">
                    Account Settings
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
