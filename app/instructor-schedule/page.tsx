'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Plane, 
  Calendar, 
  Clock, 
  Users, 
  UserCheck, 
  UserX,
  FileText,
  Clipboard,
  Search,
  Filter,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle,
  MessageSquare,
  Home,
  Settings
} from 'lucide-react'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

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
  progress_percentage: number
  next_flight?: string
}

interface Flight {
  id: string
  student_id: string
  instructor_id: string
  aircraft_id: string
  scheduled_time: string
  duration_minutes: number
  flight_type: string
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
  check_in_status?: 'not_checked_in' | 'checked_in' | 'missing'
  notes?: string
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

interface FlightLog {
  id: string
  flight_id: string
  departure_time: string
  arrival_time: string
  duration_minutes: number
  maneuvers_practiced: string[]
  student_performance: string
  instructor_notes: string
  weather_conditions: string
  aircraft_issues?: string
}

export default function InstructorSchedulePage() {
  const [flights, setFlights] = useState<Flight[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [showCheckInModal, setShowCheckInModal] = useState(false)
  const [showFlightLogModal, setShowFlightLogModal] = useState(false)
  const [showReportModal, setShowReportModal] = useState(false)
  const [showNotesModal, setShowNotesModal] = useState(false)
  const [flightNotes, setFlightNotes] = useState('')
  const [loading, setLoading] = useState(true)
  const [instructorName, setInstructorName] = useState('Michael Johnson')

  // Mock data for demo
  useEffect(() => {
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
        notes: 'Student needs practice on landings',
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
        check_in_status: 'checked_in',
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
        scheduled_time: '2026-01-28T16:00:00Z',
        duration_minutes: 60,
        flight_type: 'Solo Practice',
        status: 'completed',
        check_in_status: 'checked_in',
        notes: 'Excellent progress on navigation',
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
        progress_percentage: 80
      }
    ]

    setFlights(mockFlights)
    setStudents(mockStudents)
    setLoading(false)
  }, [])

  const filteredFlights = flights.filter(flight => {
    const matchesSearch = flight.student.user.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         flight.student.user.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         flight.aircraft.tail_number.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterStatus === 'all' || flight.status === filterStatus
    
    return matchesSearch && matchesFilter
  })

  const getStudentById = (studentId: string) => {
    return students.find(s => s.id === studentId)
  }

  const handleCheckIn = (flightId: string, status: 'checked_in' | 'missing') => {
    setFlights(prev => prev.map(flight => 
      flight.id === flightId 
        ? { ...flight, check_in_status: status }
        : flight
    ))
    setShowCheckInModal(false)
  }

  const handleUpdateNotes = (flightId: string, notes: string) => {
    setFlights(prev => prev.map(flight => 
      flight.id === flightId 
        ? { ...flight, notes }
        : flight
    ))
    setShowNotesModal(false)
    setFlightNotes('')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800'
      case 'in_progress': return 'bg-yellow-100 text-yellow-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getCheckInColor = (status?: string) => {
    switch (status) {
      case 'checked_in': return 'bg-green-100 text-green-800'
      case 'missing': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading schedule...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/team-dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
              <Home className="h-5 w-5 mr-1" />
              Dashboard
            </Link>
            <div className="flex items-center space-x-2">
              <Calendar className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-semibold">Flight Schedule</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Instructor: {instructorName}</span>
            <Link href="/settings" className="text-gray-600 hover:text-gray-900">
              <Settings className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by student name or aircraft..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        {/* Flights List */}
        <div className="space-y-4">
          {filteredFlights.map((flight) => {
            const student = getStudentById(flight.student_id)
            return (
              <div key={flight.id} className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-lg">
                          {flight.student.user.first_name} {flight.student.user.last_name}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(flight.status)}`}>
                          {flight.status.replace('_', ' ')}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCheckInColor(flight.check_in_status)}`}>
                          {flight.check_in_status === 'checked_in' ? 'Checked In' : 
                           flight.check_in_status === 'missing' ? 'Missing' : 'Not Checked In'}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {new Date(flight.scheduled_time).toLocaleString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })} • {flight.duration_minutes} min • {flight.flight_type}
                      </div>
                      <div className="text-sm text-gray-600">
                        Aircraft: {flight.aircraft.tail_number} ({flight.aircraft.model})
                      </div>
                    </div>
                  </div>
                  
                  {student && (
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">Student Progress</div>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-20">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${student.progress_percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-600">{student.progress_percentage}%</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {student.total_hours_flown} hours • {student.program}
                      </div>
                    </div>
                  )}
                </div>

                {flight.notes && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                    <div className="flex items-start space-x-2">
                      <MessageSquare className="h-4 w-4 text-blue-600 mt-0.5" />
                      <div className="text-sm text-blue-800">{flight.notes}</div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {flight.check_in_status === 'not_checked_in' && flight.status === 'scheduled' && (
                    <>
                      <button
                        onClick={() => {
                          setSelectedFlight(flight)
                          setShowCheckInModal(true)
                        }}
                        className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center space-x-2"
                      >
                        <UserCheck className="h-4 w-4" />
                        <span>Check In Student</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedFlight(flight)
                          setShowCheckInModal(true)
                        }}
                        className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center space-x-2"
                      >
                        <UserX className="h-4 w-4" />
                        <span>Mark Missing</span>
                      </button>
                    </>
                  )}
                  
                  <button
                    onClick={() => {
                      setSelectedFlight(flight)
                      setShowFlightLogModal(true)
                    }}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
                  >
                    <Clipboard className="h-4 w-4" />
                    <span>Log Flight</span>
                  </button>
                  
                  <button
                    onClick={() => {
                      setSelectedFlight(flight)
                      setShowReportModal(true)
                    }}
                    className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition flex items-center space-x-2"
                  >
                    <FileText className="h-4 w-4" />
                    <span>File Report</span>
                  </button>
                  
                  <button
                    onClick={() => {
                      setSelectedFlight(flight)
                      setFlightNotes(flight.notes || '')
                      setShowNotesModal(true)
                    }}
                    className="px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition flex items-center space-x-2"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Notes</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {filteredFlights.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
            <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No flights found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Check In Modal */}
      {showCheckInModal && selectedFlight && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Student Check-In</h3>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Student: {selectedFlight.student.user.first_name} {selectedFlight.student.user.last_name}</p>
              <p className="text-sm text-gray-600">Flight: {selectedFlight.flight_type} at {new Date(selectedFlight.scheduled_time).toLocaleTimeString()}</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => handleCheckIn(selectedFlight.id, 'checked_in')}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center space-x-2"
              >
                <UserCheck className="h-4 w-4" />
                <span>Check In</span>
              </button>
              <button
                onClick={() => handleCheckIn(selectedFlight.id, 'missing')}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center space-x-2"
              >
                <UserX className="h-4 w-4" />
                <span>Mark Missing</span>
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

      {/* Flight Log Modal */}
      {showFlightLogModal && selectedFlight && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Log Flight</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Flight Details</label>
                <div className="bg-gray-50 p-3 rounded-lg text-sm">
                  {selectedFlight.student.user.first_name} {selectedFlight.student.user.last_name} • {selectedFlight.flight_type}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Actual Duration (minutes)</label>
                <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg" defaultValue={selectedFlight.duration_minutes} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Maneuvers Practiced</label>
                <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg" rows={3} placeholder="List maneuvers practiced..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student Performance</label>
                <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg" rows={3} placeholder="Assess student performance..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Instructor Notes</label>
                <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg" rows={3} placeholder="Additional notes..."></textarea>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Save Log
              </button>
              <button
                onClick={() => setShowFlightLogModal(false)}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && selectedFlight && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Flight Report</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                  <option>Training Progress Report</option>
                  <option>Incident Report</option>
                  <option>Aircraft Issue Report</option>
                  <option>Weather Deviation Report</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg" rows={4} placeholder="Describe the incident or issue..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Recommendations</label>
                <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg" rows={3} placeholder="Any recommendations..."></textarea>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                Submit Report
              </button>
              <button
                onClick={() => setShowReportModal(false)}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notes Modal */}
      {showNotesModal && selectedFlight && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Flight Notes</h3>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">
                {selectedFlight.student.user.first_name} {selectedFlight.student.user.last_name} • {selectedFlight.flight_type}
              </p>
            </div>
            <textarea
              value={flightNotes}
              onChange={(e) => setFlightNotes(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              rows={4}
              placeholder="Add notes about this flight..."
            />
            <div className="flex space-x-3 mt-4">
              <button
                onClick={() => handleUpdateNotes(selectedFlight.id, flightNotes)}
                className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
              >
                Save Notes
              </button>
              <button
                onClick={() => setShowNotesModal(false)}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
