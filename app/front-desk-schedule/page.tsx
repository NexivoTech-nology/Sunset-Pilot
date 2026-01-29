'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Calendar, Clock, Users, Plane, Wrench, AlertCircle, CheckCircle, 
  Filter, Search, Plus, Phone, Mail, Home, ChevronLeft, ChevronRight,
  XCircle, DollarSign, User, FileText
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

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
    user: { first_name: string; last_name: string; email: string; phone: string }
    student_number: string
    program: string
  }
  instructor: {
    user: { first_name: string; last_name: string; email: string; phone: string }
    employee_number: string
    specializations: string[]
  }
  aircraft: {
    tail_number: string
    model: string
    category: string
    hourly_rate: number
    maintenance_status: 'available' | 'in_maintenance' | 'scheduled_maintenance' | 'unavailable'
    last_maintenance?: string
    next_maintenance?: string
    total_flight_hours: number
  }
}

export default function FrontDeskSchedule() {
  const [flights, setFlights] = useState<Flight[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [aircraftFilter, setAircraftFilter] = useState('all')
  const [showAddFlightModal, setShowAddFlightModal] = useState(false)
  const [showInstructorAvailability, setShowInstructorAvailability] = useState(false)
  const [showAircraftAvailability, setShowAircraftAvailability] = useState(false)
  const [newFlight, setNewFlight] = useState({
    student_name: '',
    student_id: '',
    instructor_id: '',
    aircraft_id: '',
    scheduled_date: selectedDate,
    scheduled_time: '',
    duration_minutes: '60',
    flight_type: 'Dual Instruction',
    notes: ''
  })

  useEffect(() => {
    fetchScheduleData()
  }, [selectedDate])

  const fetchScheduleData = async () => {
    // Mock data for demo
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
          user: { first_name: 'John', last_name: 'Doe', email: 'john.doe@sunstate.demo', phone: '(555) 123-4567' },
          student_number: 'SS-2024-001',
          program: 'Private Pilot'
        },
        instructor: {
          user: { first_name: 'Michael', last_name: 'Johnson', email: 'm.johnson@sunstate.demo', phone: '(555) 987-6543' },
          employee_number: 'INS-001',
          specializations: ['Private Pilot', 'Instrument Rating']
        },
        aircraft: {
          tail_number: 'N12345',
          model: 'Cessna 172S',
          category: 'Single Engine',
          hourly_rate: 180,
          maintenance_status: 'available',
          last_maintenance: '2026-01-15',
          next_maintenance: '2026-02-15',
          total_flight_hours: 1250.5
        }
      },
      {
        id: 'flight-2',
        student_id: 'student-2',
        instructor_id: 'instructor-2',
        aircraft_id: 'aircraft-2',
        scheduled_time: '2026-01-28T14:00:00Z',
        duration_minutes: 120,
        flight_type: 'Instrument Practice',
        status: 'scheduled',
        aircraft: {
          tail_number: 'N67890',
          model: 'Piper PA-28',
          category: 'Single Engine',
          hourly_rate: 165,
          maintenance_status: 'scheduled_maintenance',
          last_maintenance: '2026-01-10',
          next_maintenance: '2026-01-30',
          total_flight_hours: 980.2
        },
        student: {
          user: { first_name: 'Jane', last_name: 'Smith', email: 'jane.smith@sunstate.demo', phone: '(555) 234-5678' },
          student_number: 'SS-2024-002',
          program: 'Instrument Rating'
        },
        instructor: {
          user: { first_name: 'Sarah', last_name: 'Williams', email: 's.williams@sunstate.demo', phone: '(555) 345-6789' },
          employee_number: 'INS-002',
          specializations: ['Instrument Rating', 'Commercial Pilot']
        }
      }
    ]

    setFlights(mockFlights)
    setLoading(false)
  }

  const filteredFlights = flights.filter(flight => {
    const flightDate = new Date(flight.scheduled_time).toISOString().split('T')[0]
    const matchesDate = flightDate === selectedDate
    const matchesSearch = searchTerm === '' || 
      flight.student.user.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flight.aircraft.tail_number.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || flight.status === statusFilter
    const matchesAircraft = aircraftFilter === 'all' || flight.aircraft_id === aircraftFilter
    return matchesDate && matchesSearch && matchesStatus && matchesAircraft
  })

  const getMaintenanceColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800'
      case 'scheduled_maintenance': return 'bg-yellow-100 text-yellow-800'
      case 'in_maintenance': return 'bg-red-100 text-red-800'
      case 'unavailable': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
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

  const handleAddFlight = () => {
    setShowAddFlightModal(true)
  }

  const handleCreateFlight = () => {
    // Validate form
    if (!newFlight.student_name || !newFlight.scheduled_time || !newFlight.instructor_id || !newFlight.aircraft_id) {
      alert('Please fill in all required fields')
      return
    }

    // Create new flight
    const flightDateTime = new Date(`${newFlight.scheduled_date}T${newFlight.scheduled_time}`)
    const newFlightData: Flight = {
      id: `flight-${Date.now()}`,
      student_id: newFlight.student_id || `student-${Date.now()}`,
      instructor_id: newFlight.instructor_id,
      aircraft_id: newFlight.aircraft_id,
      scheduled_time: flightDateTime.toISOString(),
      duration_minutes: parseInt(newFlight.duration_minutes),
      flight_type: newFlight.flight_type,
      status: 'scheduled',
      check_in_status: 'not_checked_in',
      notes: newFlight.notes,
      student: {
        user: { 
          first_name: newFlight.student_name.split(' ')[0] || 'New', 
          last_name: newFlight.student_name.split(' ')[1] || 'Student',
          email: 'new.student@sunstate.demo',
          phone: '(555) 000-0000'
        },
        student_number: `SS-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
        program: 'Private Pilot'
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
        tail_number: newFlight.aircraft_id,
        model: newFlight.aircraft_id === 'N12345' ? 'Cessna 172S' : 'Piper PA-28',
        category: 'Single Engine',
        hourly_rate: newFlight.aircraft_id === 'N12345' ? 180 : 165,
        maintenance_status: 'available',
        total_flight_hours: 1000
      }
    }

    // Add to flights list
    setFlights(prev => [...prev, newFlightData])
    
    // Reset form and close modal
    setNewFlight({
      student_name: '',
      student_id: '',
      instructor_id: '',
      aircraft_id: '',
      scheduled_date: selectedDate,
      scheduled_time: '',
      duration_minutes: '60',
      flight_type: 'Dual Instruction',
      notes: ''
    })
    setShowAddFlightModal(false)
  }

  // Mock data for availability
  const instructorAvailability = [
    {
      id: 'instructor-1',
      name: 'Michael Johnson',
      employee_number: 'INS-001',
      specializations: ['Private Pilot', 'Instrument Rating'],
      status: 'available',
      currentSchedule: [
        { time: '08:00', duration: 90, student: 'John Doe', status: 'completed' },
        { time: '10:00', duration: 60, student: 'Jane Smith', status: 'in_progress' },
        { time: '14:00', duration: 120, student: 'Bob Wilson', status: 'scheduled' }
      ],
      availableSlots: ['12:00', '15:30', '17:00', '18:30']
    },
    {
      id: 'instructor-2',
      name: 'Sarah Williams',
      employee_number: 'INS-002',
      specializations: ['Instrument Rating', 'Commercial Pilot'],
      status: 'busy',
      currentSchedule: [
        { time: '09:00', duration: 90, student: 'Tom Brown', status: 'completed' },
        { time: '11:00', duration: 120, student: 'Alice Davis', status: 'scheduled' },
        { time: '15:00', duration: 60, student: 'Charlie Miller', status: 'scheduled' }
      ],
      availableSlots: ['13:00', '16:00', '17:30']
    },
    {
      id: 'instructor-3',
      name: 'David Chen',
      employee_number: 'INS-003',
      specializations: ['Multi-Engine', 'CFI'],
      status: 'available',
      currentSchedule: [
        { time: '08:30', duration: 60, student: 'Emma Wilson', status: 'completed' },
        { time: '13:00', duration: 90, student: 'Frank Garcia', status: 'scheduled' }
      ],
      availableSlots: ['10:00', '14:30', '16:00', '17:00', '18:00']
    }
  ]

  const aircraftAvailability = [
    {
      id: 'N12345',
      tail_number: 'N12345',
      model: 'Cessna 172S',
      category: 'Single Engine',
      hourly_rate: 180,
      status: 'available',
      maintenance_status: 'available',
      total_flight_hours: 1250.5,
      last_maintenance: '2026-01-15',
      next_maintenance: '2026-02-15',
      currentSchedule: [
        { time: '09:00', duration: 90, student: 'John Doe', instructor: 'Michael Johnson', status: 'completed' },
        { time: '14:00', duration: 120, student: 'Bob Wilson', instructor: 'Michael Johnson', status: 'scheduled' }
      ],
      availableSlots: ['11:00', '16:30', '18:00']
    },
    {
      id: 'N67890',
      tail_number: 'N67890',
      model: 'Piper PA-28',
      category: 'Single Engine',
      hourly_rate: 165,
      status: 'maintenance',
      maintenance_status: 'in_maintenance',
      total_flight_hours: 980.2,
      last_maintenance: '2026-01-10',
      next_maintenance: '2026-01-30',
      currentSchedule: [],
      availableSlots: []
    },
    {
      id: 'N11111',
      tail_number: 'N11111',
      model: 'Cessna 172',
      category: 'Single Engine',
      hourly_rate: 175,
      status: 'available',
      maintenance_status: 'available',
      total_flight_hours: 890.8,
      last_maintenance: '2026-01-20',
      next_maintenance: '2026-02-20',
      currentSchedule: [
        { time: '10:00', duration: 60, student: 'Jane Smith', instructor: 'Sarah Williams', status: 'in_progress' },
        { time: '15:00', duration: 60, student: 'Charlie Miller', instructor: 'Sarah Williams', status: 'scheduled' }
      ],
      availableSlots: ['11:30', '16:00', '17:00', '18:30']
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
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
            <Link href="/front-desk-dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
              <ChevronLeft className="h-5 w-5 mr-1" />
              Back to Dashboard
            </Link>
            <div className="h-6 w-px bg-gray-300"></div>
            <h1 className="text-xl font-semibold">Flight Schedule</h1>
          </div>
          <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
            <Home className="h-5 w-5 mr-1" />
            Home
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Filters and Search */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <div className="relative">
                <Search className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Student, aircraft..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Aircraft</label>
              <select
                value={aircraftFilter}
                onChange={(e) => setAircraftFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Aircraft</option>
                <option value="aircraft-1">N12345</option>
                <option value="aircraft-2">N67890</option>
              </select>
            </div>
          </div>
        </div>

        {/* Schedule Summary */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 text-sm">Total Flights</span>
              <Calendar className="h-5 w-5 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{filteredFlights.length}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 text-sm">Available Aircraft</span>
              <Plane className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {flights.filter(f => f.aircraft.maintenance_status === 'available').length}
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 text-sm">In Maintenance</span>
              <Wrench className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {flights.filter(f => f.aircraft.maintenance_status !== 'available').length}
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 text-sm">Total Hours</span>
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {filteredFlights.reduce((sum, f) => sum + f.duration_minutes, 0) / 60}h
            </div>
          </div>
        </div>

        {/* Flight Schedule */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Flight Schedule</h2>
              <button 
                onClick={handleAddFlight}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Flight</span>
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Instructor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aircraft</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredFlights.map((flight) => (
                  <tr key={flight.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {new Date(flight.scheduled_time).toLocaleTimeString('en-US', { 
                          hour: 'numeric', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {flight.student.user.first_name} {flight.student.user.last_name}
                      </div>
                      <div className="text-xs text-gray-500">{flight.student.student_number}</div>
                      <div className="text-xs text-gray-500">{flight.student.program}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {flight.instructor.user.first_name} {flight.instructor.user.last_name}
                      </div>
                      <div className="text-xs text-gray-500">{flight.instructor.employee_number}</div>
                      <div className="flex space-x-1 mt-1">
                        {flight.instructor.specializations.slice(0, 2).map((spec, idx) => (
                          <span key={idx} className="text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{flight.aircraft.tail_number}</div>
                      <div className="text-xs text-gray-500">{flight.aircraft.model}</div>
                      <div className="text-xs text-gray-500">{formatCurrency(flight.aircraft.hourly_rate)}/hr</div>
                      <span className={`inline-block mt-1 px-2 py-1 text-xs font-medium rounded-full ${getMaintenanceColor(flight.aircraft.maintenance_status)}`}>
                        {flight.aircraft.maintenance_status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{flight.duration_minutes} min</div>
                      <div className="text-xs text-gray-500">{flight.aircraft.total_flight_hours}h total</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{flight.flight_type}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(flight.status)}`}>
                        {flight.status.replace('_', ' ')}
                      </span>
                      {flight.check_in_status && (
                        <div className="mt-1">
                          <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                            flight.check_in_status === 'checked_in' ? 'bg-green-100 text-green-800' :
                            flight.check_in_status === 'missing' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {flight.check_in_status === 'checked_in' ? 'Checked In' :
                             flight.check_in_status === 'missing' ? 'Missing' : 'Not Checked In'}
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-purple-600 hover:text-purple-900">
                          <Phone className="h-4 w-4" />
                        </button>
                        <button className="text-purple-600 hover:text-purple-900">
                          <Mail className="h-4 w-4" />
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">
                          <Calendar className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredFlights.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">No flights scheduled for this date</p>
              <p className="text-sm text-gray-500 mt-1">Try adjusting your filters or select a different date</p>
            </div>
          )}
        </div>

        {/* Aircraft Status Summary */}
        <div className="mt-6 bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Aircraft Status</h2>
          </div>
          <div className="p-6">
            <div className="grid md:grid-cols-3 gap-4">
              {flights.map((flight, index) => {
                const aircraft = flight.aircraft
                const isUnique = flights.findIndex(f => f.aircraft.tail_number === aircraft.tail_number) === index
                if (!isUnique) return null
                
                return (
                  <div key={aircraft.tail_number} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="font-semibold text-gray-900">{aircraft.tail_number}</div>
                        <div className="text-sm text-gray-600">{aircraft.model}</div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getMaintenanceColor(aircraft.maintenance_status)}`}>
                        {aircraft.maintenance_status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Hourly Rate:</span>
                        <span className="font-medium">{formatCurrency(aircraft.hourly_rate)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Hours:</span>
                        <span className="font-medium">{aircraft.total_flight_hours}h</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Maintenance:</span>
                        <span className="font-medium">{aircraft.last_maintenance || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Next Maintenance:</span>
                        <span className="font-medium">{aircraft.next_maintenance || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Add Flight Modal */}
        {showAddFlightModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Add New Flight</h3>
                <button
                  onClick={() => setShowAddFlightModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Student Name *</label>
                    <input
                      type="text"
                      value={newFlight.student_name}
                      onChange={(e) => setNewFlight(prev => ({ ...prev, student_name: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter student name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
                    <input
                      type="text"
                      value={newFlight.student_id}
                      onChange={(e) => setNewFlight(prev => ({ ...prev, student_id: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Optional student ID"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Instructor *</label>
                    <div className="flex space-x-2">
                      <select
                        value={newFlight.instructor_id}
                        onChange={(e) => setNewFlight(prev => ({ ...prev, instructor_id: e.target.value }))}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="">Select Instructor</option>
                        <option value="instructor-1">Michael Johnson (INS-001)</option>
                        <option value="instructor-2">Sarah Williams (INS-002)</option>
                        <option value="instructor-3">David Chen (INS-003)</option>
                      </select>
                      <button
                        onClick={() => setShowInstructorAvailability(true)}
                        className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        title="Check Availability"
                      >
                        <Search className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Aircraft *</label>
                    <div className="flex space-x-2">
                      <select
                        value={newFlight.aircraft_id}
                        onChange={(e) => setNewFlight(prev => ({ ...prev, aircraft_id: e.target.value }))}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="">Select Aircraft</option>
                        <option value="N12345">N12345 - Cessna 172S</option>
                        <option value="N67890">N67890 - Piper PA-28</option>
                        <option value="N11111">N11111 - Cessna 172</option>
                      </select>
                      <button
                        onClick={() => setShowAircraftAvailability(true)}
                        className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        title="Check Availability"
                      >
                        <Search className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                    <input
                      type="date"
                      value={newFlight.scheduled_date}
                      onChange={(e) => setNewFlight(prev => ({ ...prev, scheduled_date: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                    <input
                      type="time"
                      value={newFlight.scheduled_time}
                      onChange={(e) => setNewFlight(prev => ({ ...prev, scheduled_time: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
                    <select
                      value={newFlight.duration_minutes}
                      onChange={(e) => setNewFlight(prev => ({ ...prev, duration_minutes: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="30">30 minutes</option>
                      <option value="60">60 minutes</option>
                      <option value="90">90 minutes</option>
                      <option value="120">120 minutes</option>
                      <option value="180">180 minutes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Flight Type</label>
                  <select
                    value={newFlight.flight_type}
                    onChange={(e) => setNewFlight(prev => ({ ...prev, flight_type: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="Dual Instruction">Dual Instruction</option>
                    <option value="Solo Flight">Solo Flight</option>
                    <option value="Instrument Practice">Instrument Practice</option>
                    <option value="Cross Country">Cross Country</option>
                    <option value="Night Flight">Night Flight</option>
                    <option value="Checkride">Checkride</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                  <textarea
                    value={newFlight.notes}
                    onChange={(e) => setNewFlight(prev => ({ ...prev, notes: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    rows={3}
                    placeholder="Additional notes about the flight..."
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <strong>Scheduling Guidelines:</strong> Please ensure instructor and aircraft availability before scheduling. Student information will be automatically generated if not provided.
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={handleCreateFlight}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                  >
                    Add Flight
                  </button>
                  <button
                    onClick={() => setShowAddFlightModal(false)}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Instructor Availability Modal */}
        {showInstructorAvailability && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Instructor Availability</h3>
                <button
                  onClick={() => setShowInstructorAvailability(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                {instructorAvailability.map((instructor) => (
                  <div key={instructor.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="font-semibold text-gray-900">{instructor.name}</div>
                        <div className="text-sm text-gray-600">{instructor.employee_number}</div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {instructor.specializations.map((spec, idx) => (
                            <span key={idx} className="text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          instructor.status === 'available' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {instructor.status === 'available' ? 'Available' : 'Busy'}
                        </span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Today's Schedule</h4>
                        <div className="space-y-2">
                          {instructor.currentSchedule.map((slot, idx) => (
                            <div key={idx} className="flex items-center justify-between text-sm p-2 bg-gray-50 rounded">
                              <div>
                                <div className="font-medium">{slot.time} - {slot.duration}min</div>
                                <div className="text-gray-600">{slot.student}</div>
                              </div>
                              <span className={`px-2 py-1 text-xs rounded-full ${
                                slot.status === 'completed' ? 'bg-green-100 text-green-800' :
                                slot.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-blue-100 text-blue-800'
                              }`}>
                                {slot.status}
                              </span>
                            </div>
                          ))}
                          {instructor.currentSchedule.length === 0 && (
                            <div className="text-sm text-gray-500 italic">No flights scheduled today</div>
                          )}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Available Time Slots</h4>
                        <div className="space-y-1">
                          {instructor.availableSlots.map((slot, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setNewFlight(prev => ({ ...prev, instructor_id: instructor.id, scheduled_time: slot }))
                                setShowInstructorAvailability(false)
                              }}
                              className="w-full text-left px-3 py-2 bg-green-50 text-green-800 rounded hover:bg-green-100 transition text-sm"
                            >
                              {slot} - Available
                            </button>
                          ))}
                          {instructor.availableSlots.length === 0 && (
                            <div className="text-sm text-gray-500 italic p-2 bg-gray-50 rounded">No available slots today</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Aircraft Availability Modal */}
        {showAircraftAvailability && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Aircraft Availability</h3>
                <button
                  onClick={() => setShowAircraftAvailability(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                {aircraftAvailability.map((aircraft) => (
                  <div key={aircraft.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="font-semibold text-gray-900">{aircraft.tail_number}</div>
                        <div className="text-sm text-gray-600">{aircraft.model} • {aircraft.category}</div>
                        <div className="text-sm text-gray-600">{formatCurrency(aircraft.hourly_rate)}/hour</div>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          aircraft.status === 'available' 
                            ? 'bg-green-100 text-green-800' 
                            : aircraft.status === 'maintenance'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {aircraft.status === 'available' ? 'Available' : 
                           aircraft.status === 'maintenance' ? 'In Maintenance' : 'Unavailable'}
                        </span>
                        <div className="text-xs text-gray-500 mt-1">
                          {aircraft.maintenance_status.replace('_', ' ')}
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Total Hours:</span>
                        <span className="ml-2 font-medium">{aircraft.total_flight_hours}h</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Last Maintenance:</span>
                        <span className="ml-2 font-medium">{aircraft.last_maintenance}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Next Maintenance:</span>
                        <span className="ml-2 font-medium">{aircraft.next_maintenance}</span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Today's Schedule</h4>
                        <div className="space-y-2">
                          {aircraft.currentSchedule.map((slot, idx) => (
                            <div key={idx} className="flex items-center justify-between text-sm p-2 bg-gray-50 rounded">
                              <div>
                                <div className="font-medium">{slot.time} - {slot.duration}min</div>
                                <div className="text-gray-600">{slot.student} with {slot.instructor}</div>
                              </div>
                              <span className={`px-2 py-1 text-xs rounded-full ${
                                slot.status === 'completed' ? 'bg-green-100 text-green-800' :
                                slot.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-blue-100 text-blue-800'
                              }`}>
                                {slot.status}
                              </span>
                            </div>
                          ))}
                          {aircraft.currentSchedule.length === 0 && (
                            <div className="text-sm text-gray-500 italic">No flights scheduled today</div>
                          )}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Available Time Slots</h4>
                        <div className="space-y-1">
                          {aircraft.availableSlots.map((slot, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setNewFlight(prev => ({ ...prev, aircraft_id: aircraft.id, scheduled_time: slot }))
                                setShowAircraftAvailability(false)
                              }}
                              className="w-full text-left px-3 py-2 bg-green-50 text-green-800 rounded hover:bg-green-100 transition text-sm"
                            >
                              {slot} - Available
                            </button>
                          ))}
                          {aircraft.availableSlots.length === 0 && (
                            <div className="text-sm text-gray-500 italic p-2 bg-gray-50 rounded">
                              {aircraft.status === 'maintenance' ? 'Aircraft in maintenance' : 'No available slots today'}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
