'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Plane, 
  Calendar, 
  Clock, 
  Users, 
  UserCheck,
  FileText,
  Clipboard,
  Bell,
  Settings,
  Home,
  Phone,
  Mail,
  MessageSquare,
  AlertCircle,
  CheckCircle,
  XCircle,
  TrendingUp,
  DollarSign,
  CreditCard,
  UserPlus,
  BookOpen,
  Target,
  Award,
  Activity,
  Star
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { getWeatherUpdates, getFlightConditionColor, getAlertSeverityColor, type WeatherData } from '@/lib/weather'

interface FrontDeskTask {
  id: string
  type: 'check_in' | 'check_out' | 'phone_call' | 'message' | 'document' | 'payment' | 'inquiry' | 'scheduling'
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
  status: 'pending' | 'in_progress' | 'completed'
  timestamp: string
  student_name?: string
  due_time?: string
  assigned_to?: string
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
  instructor: {
    user: {
      first_name: string
      last_name: string
      email: string
      phone: string
    }
    employee_number: string
    specializations: string[]
  }
  aircraft: {
    tail_number: string
    model: string
  }
}

interface Staff {
  id: string
  name: string
  role: string
  status: 'available' | 'busy' | 'offline'
  current_task?: string
}

export default function FrontDeskDashboard() {
  const [tasks, setTasks] = useState<FrontDeskTask[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [flights, setFlights] = useState<Flight[]>([])
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [staff, setStaff] = useState<Staff[]>([])
  const [loading, setLoading] = useState(true)
  const [weatherLoading, setWeatherLoading] = useState(true)
  const [error, setError] = useState('')
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState('')
  const [staffName] = useState('Sarah Johnson')
  const [showCheckInModal, setShowCheckInModal] = useState(false)
  const [selectedFlightForCheckIn, setSelectedFlightForCheckIn] = useState<Flight | null>(null)
  const [showContactInstructorModal, setShowContactInstructorModal] = useState(false)
  const [selectedInstructorForContact, setSelectedInstructorForContact] = useState<any>(null)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showScheduleForm, setShowScheduleForm] = useState(false)
  const [newAppointment, setNewAppointment] = useState({
    student_name: '',
    appointment_type: 'flight_lesson',
    date: '',
    time: '',
    duration: '60',
    instructor: '',
    aircraft: '',
    notes: ''
  })

  const handleTaskAction = (taskId: string, action: 'handle' | 'complete') => {
    if (action === 'handle') {
      // Move task to in_progress
      setTasks(prev => prev.map(task => 
        task.id === taskId 
          ? { ...task, status: 'in_progress' as const }
          : task
      ))
      setNotificationMessage('Task is now being handled')
    } else if (action === 'complete') {
      // Remove task from list (mark as completed)
      setTasks(prev => prev.filter(task => task.id !== taskId))
      setNotificationMessage('Task marked as complete')
    }
    
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const handleCheckInStudent = (flight: Flight) => {
    setSelectedFlightForCheckIn(flight)
    setShowCheckInModal(true)
  }

  const handleConfirmCheckIn = () => {
    if (!selectedFlightForCheckIn) return
    
    // Update flight check-in status
    setFlights(prev => prev.map(flight => 
      flight.id === selectedFlightForCheckIn.id 
        ? { ...flight, check_in_status: 'checked_in' as const }
        : flight
    ))
    
    // Show notification
    const studentName = `${selectedFlightForCheckIn.student.user.first_name} ${selectedFlightForCheckIn.student.user.last_name}`
    setNotificationMessage(`${studentName} has been checked in successfully!`)
    setShowNotification(true)
    setShowCheckInModal(false)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const handleContactInstructor = (flight: Flight) => {
    setSelectedInstructorForContact(flight.instructor)
    setShowContactInstructorModal(true)
  }

  const handleScheduleAppointment = () => {
    setShowScheduleModal(true)
  }

  const handleCreateAppointment = () => {
    // Validate form
    if (!newAppointment.student_name || !newAppointment.date || !newAppointment.time) {
      setNotificationMessage('Please fill in all required fields')
      setShowNotification(true)
      setTimeout(() => setShowNotification(false), 3000)
      return
    }

    // Create new appointment (in real app, this would save to database)
    const appointmentData = {
      ...newAppointment,
      id: `appointment-${Date.now()}`,
      status: 'scheduled',
      created_at: new Date().toISOString()
    }

    // Show success message
    setNotificationMessage(`Appointment scheduled for ${newAppointment.student_name} on ${newAppointment.date} at ${newAppointment.time}`)
    setShowNotification(true)
    
    // Reset form and close
    setNewAppointment({
      student_name: '',
      appointment_type: 'flight_lesson',
      date: '',
      time: '',
      duration: '60',
      instructor: '',
      aircraft: '',
      notes: ''
    })
    setShowScheduleForm(false)
    setShowScheduleModal(false)
    
    setTimeout(() => setShowNotification(false), 3000)
  }

  // Check if we're in demo mode
  const isDemoMode = typeof window !== 'undefined' && 
    (window.location.pathname === '/front-desk-dashboard' && 
     !localStorage.getItem('userSession'))

  useEffect(() => {
    fetchFrontDeskData()
    fetchWeatherData()
  }, [])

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

  const fetchFrontDeskData = async () => {
    if (isDemoMode || !isSupabaseConfigured) {
      // Mock data for demo
      const mockTasks: FrontDeskTask[] = [
        {
          id: 'task-1',
          type: 'check_in',
          title: 'Student Check-in Required',
          description: 'John Doe arriving for 10:00 AM flight lesson',
          priority: 'high',
          status: 'pending',
          timestamp: '2026-01-28T09:45:00Z',
          student_name: 'John Doe',
          due_time: '10:00 AM'
        },
        {
          id: 'task-2',
          type: 'phone_call',
          title: 'Return Student Call',
          description: 'Jane Smith called about rescheduling tomorrow\'s flight',
          priority: 'medium',
          status: 'pending',
          timestamp: '2026-01-28T08:30:00Z',
          student_name: 'Jane Smith'
        },
        {
          id: 'task-3',
          type: 'payment',
          title: 'Process Payment',
          description: 'Robert Brown needs to pay for flight package',
          priority: 'high',
          status: 'in_progress',
          timestamp: '2026-01-28T07:15:00Z',
          student_name: 'Robert Brown'
        },
        {
          id: 'task-4',
          type: 'inquiry',
          title: 'New Student Inquiry',
          description: 'Prospective student asking about Private Pilot program',
          priority: 'medium',
          status: 'pending',
          timestamp: '2026-01-28T06:45:00Z'
        },
        {
          id: 'task-5',
          type: 'document',
          title: 'Process Student Application',
          description: 'Complete paperwork for new student enrollment',
          priority: 'low',
          status: 'pending',
          timestamp: '2026-01-27T16:20:00Z'
        },
        {
          id: 'task-6',
          type: 'scheduling',
          title: 'Schedule Aircraft Maintenance',
          description: 'Coordinate maintenance for N12345',
          priority: 'medium',
          status: 'pending',
          timestamp: '2026-01-27T14:30:00Z'
        }
      ]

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
          next_flight: '2026-01-28T10:00:00Z',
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
          next_flight: '2026-01-28T14:00:00Z',
          progress_percentage: 60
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
          instructor: {
            user: {
              first_name: 'Michael',
              last_name: 'Johnson',
              email: 'm.johnson@sunstate.demo',
              phone: '(555) 987-6543'
            },
            employee_number: 'INS-001',
            specializations: ['Private Pilot', 'Instrument Rating']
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
          instructor: {
            user: {
              first_name: 'Michael',
              last_name: 'Johnson',
              email: 'm.johnson@sunstate.demo',
              phone: '(555) 987-6543'
            },
            employee_number: 'INS-001',
            specializations: ['Private Pilot', 'Instrument Rating']
          },
          aircraft: {
            tail_number: 'N67890',
            model: 'Piper PA-28'
          }
        }
      ]

      const mockStaff: Staff[] = [
        {
          id: 'staff-1',
          name: 'Michael Johnson',
          role: 'Flight Instructor',
          status: 'available',
          current_task: 'Available for lessons'
        },
        {
          id: 'staff-2',
          name: 'Sarah Williams',
          role: 'Front Desk',
          status: 'busy',
          current_task: 'Processing payments'
        },
        {
          id: 'staff-3',
          name: 'David Chen',
          role: 'Maintenance',
          status: 'available',
          current_task: 'Available for inspections'
        }
      ]

      setTasks(mockTasks)
      setStudents(mockStudents)
      setFlights(mockFlights)
      setStaff(mockStaff)
      setLoading(false)
      return
    }

    try {
      setLoading(false)
    } catch (error: any) {
      console.error('Error fetching front desk data:', error)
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
          <p className="text-gray-600">Loading front desk dashboard...</p>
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

  const todayFlights = flights.filter(f => {
    const flightDate = new Date(f.scheduled_time)
    const today = new Date()
    return flightDate.toDateString() === today.toDateString()
  })

  const pendingTasks = tasks.filter(t => t.status === 'pending')
  const highPriorityTasks = pendingTasks.filter(t => t.priority === 'high')
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress')
  const availableStaff = staff.filter(s => s.status === 'available')

  const getTaskIcon = (type: FrontDeskTask['type']) => {
    switch (type) {
      case 'check_in':
        return <UserCheck className="h-5 w-5" />
      case 'check_out':
        return <Clipboard className="h-5 w-5" />
      case 'phone_call':
        return <Phone className="h-5 w-5" />
      case 'message':
        return <MessageSquare className="h-5 w-5" />
      case 'document':
        return <FileText className="h-5 w-5" />
      case 'payment':
        return <CreditCard className="h-5 w-5" />
      case 'inquiry':
        return <Mail className="h-5 w-5" />
      case 'scheduling':
        return <Calendar className="h-5 w-5" />
      default:
        return <Bell className="h-5 w-5" />
    }
  }

  const getPriorityColor = (priority: FrontDeskTask['priority']) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200'
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getStaffStatusColor = (status: Staff['status']) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800'
      case 'busy':
        return 'bg-yellow-100 text-yellow-800'
      case 'offline':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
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
            <div className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors group">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white group-hover:bg-purple-700 transition-colors">
                {staffName.charAt(0)}
              </div>
              <span className="text-sm font-medium group-hover:text-gray-900">{staffName}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {staffName}!
            </h1>
            <div className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded">
              Front Desk
            </div>
          </div>
          <p className="text-gray-600">
            Managing daily operations • {pendingTasks.length} pending tasks • {availableStaff.length} staff available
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
        <div className="grid md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Pending Tasks</span>
              <Clipboard className="h-5 w-5 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{pendingTasks.length}</div>
            <div className="text-sm text-gray-500 mt-1">{highPriorityTasks.length} high priority</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Today's Flights</span>
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{todayFlights.length}</div>
            <div className="text-sm text-gray-500 mt-1">Scheduled today</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Active Students</span>
              <Users className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{students.length}</div>
            <div className="text-sm text-gray-500 mt-1">Currently enrolled</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Available Staff</span>
              <UserCheck className="h-5 w-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{availableStaff.length}</div>
            <div className="text-sm text-gray-500 mt-1">Ready to assist</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">In Progress</span>
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{inProgressTasks.length}</div>
            <div className="text-sm text-gray-500 mt-1">Tasks being handled</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="space-y-6">
          {/* Front Desk Tasks - Priority */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Front Desk Tasks</h2>
              <Clipboard className="h-5 w-5 text-gray-400" />
            </div>
            {pendingTasks.length > 0 ? (
              <div className="space-y-3">
                {pendingTasks.slice(0, 6).map((task) => (
                  <div key={task.id} className={`border rounded-lg p-4 ${getPriorityColor(task.priority)}`}>
                    <div className="flex items-start space-x-3">
                      <div className="mt-1">
                        {getTaskIcon(task.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <div className="font-semibold text-gray-900">{task.title}</div>
                          <div className="text-xs text-gray-500">
                            {task.due_time || 'No deadline'}
                          </div>
                        </div>
                        <div className="text-sm text-gray-700 mb-2">{task.description}</div>
                        {task.student_name && (
                          <div className="text-xs text-gray-600">Student: {task.student_name}</div>
                        )}
                        <div className="flex space-x-2 mt-3">
                          <button 
                            onClick={() => handleTaskAction(task.id, 'complete')}
                            className="px-3 py-1 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 transition"
                          >
                            Mark Complete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-600">
                <Clipboard className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p>No pending tasks</p>
                <p className="text-sm text-gray-500 mt-1">All caught up!</p>
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Today's Schedule */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Today's Flight Schedule</h2>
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
                          <button 
                            onClick={() => handleCheckInStudent(flight)}
                            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                          >
                            Check-in Student
                          </button>
                          <button 
                            onClick={() => handleContactInstructor(flight)}
                            className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
                          >
                            Contact Instructor
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 p-6 rounded-lg text-center">
                    <p className="text-gray-600 mb-4">No flights scheduled for today</p>
                    <Link href="/front-desk-schedule" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition inline-block">
                      View Schedule
                    </Link>
                  </div>
                )}
              </div>

              {/* Staff Status */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Staff Status</h2>
                  <Users className="h-5 w-5 text-gray-400" />
                </div>
                <div className="space-y-3">
                  {staff.map((person) => (
                    <div key={person.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{person.name}</div>
                        <div className="text-sm text-gray-600">{person.role}</div>
                        {person.current_task && (
                          <div className="text-xs text-gray-500 mt-1">{person.current_task}</div>
                        )}
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStaffStatusColor(person.status)}`}>
                          {person.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar - Quick Actions & Tools */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                <div className="space-y-2">
                  <Link href="/new-student-signin" className="w-full py-3 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-left flex items-center space-x-3">
                    <UserPlus className="h-5 w-5" />
                    <span>New Student Check-in</span>
                  </Link>
                  <Link href="/make-payment" className="w-full py-3 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-left flex items-center space-x-3">
                    <CreditCard className="h-5 w-5" />
                    <span>Process Payment</span>
                  </Link>
                  <button 
                    onClick={handleScheduleAppointment}
                    className="w-full py-3 px-4 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition text-left flex items-center space-x-3"
                  >
                    <Calendar className="h-5 w-5" />
                    <span>Schedule Appointment</span>
                  </button>
                  <Link href="/front-desk-reports" className="w-full py-3 px-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition text-left flex items-center space-x-3">
                    <FileText className="h-5 w-5" />
                    <span>View Reports</span>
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
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Student check-in/out</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Payment processing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Scheduling management</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Phone & email support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Document processing</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-purple-900">Front Desk Access</div>
                    <div className="text-xs text-purple-700 mt-1">Full operational permissions</div>
                  </div>
                </div>
              </div>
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

        {/* Check-in Student Modal */}
        {showCheckInModal && selectedFlightForCheckIn && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Check-in Student</h3>
                <button
                  onClick={() => setShowCheckInModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Flight Information */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Flight Details</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-600">Student:</span>
                      <div className="font-medium">{selectedFlightForCheckIn.student.user.first_name} {selectedFlightForCheckIn.student.user.last_name}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Flight Type:</span>
                      <div className="font-medium">{selectedFlightForCheckIn.flight_type}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Aircraft:</span>
                      <div className="font-medium">{selectedFlightForCheckIn.aircraft.tail_number}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Scheduled Time:</span>
                      <div className="font-medium">
                        {new Date(selectedFlightForCheckIn.scheduled_time).toLocaleString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600">Duration:</span>
                      <div className="font-medium">{selectedFlightForCheckIn.duration_minutes} minutes</div>
                    </div>
                  </div>
                </div>

                {/* Check-in Confirmation */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <strong>Confirm Check-in:</strong> Please verify that the student is present and ready for their flight lesson.
                    </div>
                  </div>
                </div>

                {/* Student Status */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Student Status</label>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="radio" name="status" defaultChecked className="text-blue-600" />
                      <span className="text-sm">Present and Ready</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="radio" name="status" className="text-blue-600" />
                      <span className="text-sm">Present but Not Ready</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="radio" name="status" className="text-blue-600" />
                      <span className="text-sm">Late</span>
                    </label>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    placeholder="Add any notes about the check-in..."
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={handleConfirmCheckIn}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Confirm Check-in
                </button>
                <button
                  onClick={() => setShowCheckInModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Contact Instructor Modal */}
        {showContactInstructorModal && selectedInstructorForContact && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Instructor Information</h3>
                <button
                  onClick={() => setShowContactInstructorModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column - Basic Info & Contact */}
                <div className="space-y-6">
                  {/* Instructor Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Instructor Details</h4>
                    <div className="space-y-3">
                      <div>
                        <span className="text-gray-600 text-sm">Name:</span>
                        <div className="font-medium">{selectedInstructorForContact.user.first_name} {selectedInstructorForContact.user.last_name}</div>
                      </div>
                      <div>
                        <span className="text-gray-600 text-sm">Employee ID:</span>
                        <div className="font-medium">{selectedInstructorForContact.employee_number}</div>
                      </div>
                      <div>
                        <span className="text-gray-600 text-sm">Specializations:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedInstructorForContact.specializations.map((spec: string, idx: number) => (
                            <span key={idx} className="text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Today's Attendance */}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Today's Attendance</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Check-in Time:</span>
                        <span className="font-medium text-green-600">8:15 AM</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Expected Departure:</span>
                        <span className="font-medium text-gray-900">5:00 PM</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Current Status:</span>
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                          On Duty
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Hours Today:</span>
                        <span className="font-medium">3.5 hours</span>
                      </div>
                    </div>
                  </div>

                  {/* Contact Options */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Contact Methods</h4>
                    
                    <a
                      href={`tel:${selectedInstructorForContact.user.phone}`}
                      className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call Instructor</span>
                    </a>

                    <a
                      href={`mailto:${selectedInstructorForContact.user.email}`}
                      className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send Email</span>
                    </a>
                  </div>
                </div>

                {/* Middle Column - Today's Schedule */}
                <div className="space-y-6">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Today's Schedule</h4>
                    <div className="space-y-3">
                      {/* Flight 1 */}
                      <div className="bg-white p-3 rounded-lg border border-green-200">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <div className="font-medium text-gray-900">10:00 AM - 11:30 AM</div>
                            <div className="text-sm text-gray-600">Dual Instruction</div>
                          </div>
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                            Completed
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          Student: John Doe<br />
                          Aircraft: N12345 (Cessna 172S)
                        </div>
                      </div>

                      {/* Flight 2 */}
                      <div className="bg-white p-3 rounded-lg border border-blue-200">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <div className="font-medium text-gray-900">2:00 PM - 4:00 PM</div>
                            <div className="text-sm text-gray-600">Instrument Practice</div>
                          </div>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                            Scheduled
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          Student: Jane Smith<br />
                          Aircraft: N67890 (Piper PA-28)
                        </div>
                      </div>

                      {/* Break */}
                      <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-gray-900">12:00 PM - 1:00 PM</div>
                            <div className="text-sm text-gray-600">Lunch Break</div>
                          </div>
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                            Break
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Work Hours Summary */}
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Work Hours This Week</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Monday:</span>
                        <span className="font-medium">8.5 hours</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Tuesday:</span>
                        <span className="font-medium">7.5 hours</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Wednesday:</span>
                        <span className="font-medium">8.0 hours</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Thursday:</span>
                        <span className="font-medium">3.5 hours (so far)</span>
                      </div>
                      <div className="flex justify-between text-sm font-semibold pt-2 border-t border-purple-200">
                        <span>Weekly Total:</span>
                        <span>27.5 hours</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Performance & Notes */}
                <div className="space-y-6">
                  {/* Performance Metrics */}
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Performance This Month</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Flights:</span>
                        <span className="font-medium">47 flights</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Flight Hours:</span>
                        <span className="font-medium">89.5 hours</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Student Pass Rate:</span>
                        <span className="font-medium text-green-600">94%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">On-time Performance:</span>
                        <span className="font-medium text-green-600">96%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Student Satisfaction:</span>
                        <span className="font-medium text-green-600">4.8/5.0</span>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Recent Activity</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-green-600 rounded-full mt-1.5"></div>
                        <div>
                          <div className="font-medium text-gray-900">11:45 AM</div>
                          <div className="text-gray-600">Completed flight with John Doe</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                        <div>
                          <div className="font-medium text-gray-900">9:30 AM</div>
                          <div className="text-gray-600">Pre-flight briefing with John Doe</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-purple-600 rounded-full mt-1.5"></div>
                        <div>
                          <div className="font-medium text-gray-900">8:15 AM</div>
                          <div className="text-gray-600">Checked in for duty</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Message */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Quick Message</h4>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      rows={3}
                      placeholder="Type a message to send to the instructor..."
                    />
                    <button className="w-full mt-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                      Send Message
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 mt-6 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setShowContactInstructorModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Schedule Appointment Modal */}
        {showScheduleModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Schedule Overview</h3>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Header with Toggle */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setShowScheduleForm(false)}
                      className={`px-4 py-2 rounded-lg font-medium transition ${
                        !showScheduleForm 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      Schedule Overview
                    </button>
                    <button
                      onClick={() => setShowScheduleForm(true)}
                      className={`px-4 py-2 rounded-lg font-medium transition ${
                        showScheduleForm 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      Schedule Appointment
                    </button>
                  </div>
                </div>

                {!showScheduleForm ? (
                  <>
                    {/* Today's Schedule Summary */}
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-3">Today's Flights</h4>
                      <div className="space-y-3">
                        {todayFlights.map((flight) => (
                          <div key={flight.id} className="bg-white p-3 rounded-lg border border-blue-200">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <div className="font-medium text-gray-900">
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
                                <div className="font-medium">{(flight.duration_minutes / 60).toFixed(1)}h</div>
                                <div className="text-sm text-gray-600">{flight.flight_type}</div>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Aircraft:</span>
                                <span className="ml-2 font-medium">{flight.aircraft.tail_number}</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Instructor:</span>
                                <span className="ml-2 font-medium">{flight.instructor.user.first_name}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                        {todayFlights.length === 0 && (
                          <div className="text-center py-4 text-gray-600">
                            <Calendar className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                            <p>No flights scheduled for today</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-white p-4 rounded-lg border">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600 text-sm">Total Today</span>
                          <Calendar className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{todayFlights.length}</div>
                      </div>
                      <div className="bg-white p-4 rounded-lg border">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600 text-sm">Available Aircraft</span>
                          <Plane className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">
                          {flights.length}
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-lg border">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600 text-sm">Total Hours</span>
                          <Clock className="h-5 w-5 text-purple-600" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">
                          {todayFlights.reduce((sum, f) => sum + f.duration_minutes, 0) / 60}h
                        </div>
                      </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-3">Recent Schedule Activity</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-green-600 rounded-full mt-1.5"></div>
                          <div>
                            <div className="font-medium text-gray-900">10:00 AM - Flight Completed</div>
                            <div className="text-gray-600">John Doe completed dual instruction lesson</div>
                          </div>
                        </div>
                        <div className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                          <div>
                            <div className="font-medium text-gray-900">2:00 PM - Flight Scheduled</div>
                            <div className="text-gray-600">Jane Smith scheduled for instrument practice</div>
                          </div>
                        </div>
                        <div className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-yellow-600 rounded-full mt-1.5"></div>
                          <div>
                            <div className="font-medium text-gray-900">4:30 PM - Maintenance Scheduled</div>
                            <div className="text-gray-600">Aircraft N12345 scheduled for routine maintenance</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Schedule Appointment Form */
                  <div className="bg-white p-6 rounded-lg border">
                    <h4 className="font-semibold text-gray-900 mb-4">Schedule New Appointment</h4>
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Student Name *</label>
                          <input
                            type="text"
                            value={newAppointment.student_name}
                            onChange={(e) => setNewAppointment(prev => ({ ...prev, student_name: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Enter student name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Appointment Type</label>
                          <select
                            value={newAppointment.appointment_type}
                            onChange={(e) => setNewAppointment(prev => ({ ...prev, appointment_type: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="flight_lesson">Flight Lesson</option>
                            <option value="simulator">Simulator Session</option>
                            <option value="ground_school">Ground School</option>
                            <option value="checkride">Checkride</option>
                            <option value="consultation">Consultation</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                          <input
                            type="date"
                            value={newAppointment.date}
                            onChange={(e) => setNewAppointment(prev => ({ ...prev, date: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                          <input
                            type="time"
                            value={newAppointment.time}
                            onChange={(e) => setNewAppointment(prev => ({ ...prev, time: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
                          <select
                            value={newAppointment.duration}
                            onChange={(e) => setNewAppointment(prev => ({ ...prev, duration: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="30">30 minutes</option>
                            <option value="60">60 minutes</option>
                            <option value="90">90 minutes</option>
                            <option value="120">120 minutes</option>
                            <option value="180">180 minutes</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Instructor</label>
                          <select
                            value={newAppointment.instructor}
                            onChange={(e) => setNewAppointment(prev => ({ ...prev, instructor: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Select Instructor</option>
                            <option value="Michael Johnson">Michael Johnson</option>
                            <option value="Sarah Williams">Sarah Williams</option>
                            <option value="David Chen">David Chen</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Aircraft</label>
                        <select
                          value={newAppointment.aircraft}
                          onChange={(e) => setNewAppointment(prev => ({ ...prev, aircraft: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select Aircraft</option>
                          <option value="N12345">N12345 - Cessna 172S</option>
                          <option value="N67890">N67890 - Piper PA-28</option>
                          <option value="N11111">N11111 - Cessna 172</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                        <textarea
                          value={newAppointment.notes}
                          onChange={(e) => setNewAppointment(prev => ({ ...prev, notes: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          rows={3}
                          placeholder="Additional notes about the appointment..."
                        />
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="flex items-start space-x-2">
                          <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                          <div className="text-sm text-blue-800">
                            <strong>Scheduling Guidelines:</strong> Please ensure aircraft and instructor availability before confirming appointments. Flight lessons require both instructor and aircraft assignment.
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <button
                          onClick={handleCreateAppointment}
                          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        >
                          Schedule Appointment
                        </button>
                        <button
                          onClick={() => setShowScheduleForm(false)}
                          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex space-x-3 mt-6 pt-4 border-t border-gray-200">
                <Link
                  href="/front-desk-schedule"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center"
                >
                  View Full Schedule
                </Link>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
