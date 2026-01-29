'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  ArrowLeft, 
  Plane, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  AlertCircle,
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
  Download
} from 'lucide-react'

interface FlightDetails {
  id: string
  student_id: string
  instructor_id: string
  aircraft_id: string
  scheduled_time: string
  duration_minutes: number
  flight_type: string
  status: 'scheduled' | 'completed' | 'cancelled' | 'in_progress'
  instructor: {
    user: {
      first_name: string
      last_name: string
      email: string
      phone?: string
      certificates?: string[]
      total_hours?: number
    }
  }
  aircraft: {
    tail_number: string
    model: string
    year: number
    hobbs_hours: number
    last_100_hour?: string
    ifr_equipped?: boolean
  }
  departure_airport: string
  arrival_airport: string
  route: string
  weather_conditions: string
  notes?: string
  completion_time?: string
  actual_duration?: number
  // Additional fields for completed flights
  departure_time?: string
  arrival_time?: string
  fuel_used?: number
  landings?: number
  approaches?: string[]
  maneuvers?: string[]
  instructor_notes?: string
  next_lesson?: string
  areas_for_improvement?: string
}

export default function FlightDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [flight, setFlight] = useState<FlightDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    // Mock flight data for demo - differentiate between scheduled and completed flights
    const isCompleted = params.id?.includes('completed') || Math.random() > 0.5
    
    const mockFlight: FlightDetails = {
      id: params.id as string,
      student_id: 'demo-student',
      instructor_id: 'demo-instructor',
      aircraft_id: 'demo-aircraft',
      scheduled_time: isCompleted ? '2026-01-25T14:00:00Z' : '2026-01-30T10:00:00Z',
      duration_minutes: 90,
      flight_type: isCompleted ? 'Cross Country' : 'Cross Country',
      status: isCompleted ? 'completed' : 'scheduled',
      instructor: {
        user: {
          first_name: 'Mike',
          last_name: 'Johnson',
          email: 'mike.johnson@sunstateaviation.com',
          phone: '(407) 555-0123',
          certificates: ['CFI', 'CFII', 'MEI'],
          total_hours: 3250
        }
      },
      aircraft: {
        tail_number: 'N12345',
        model: 'Cessna 172S',
        year: 2020,
        hobbs_hours: 1245.8,
        last_100_hour: '2025-12-15',
        ifr_equipped: true
      },
      departure_airport: 'KORL',
      arrival_airport: 'KISM',
      route: 'KORL -> KISM -> KORL',
      weather_conditions: 'VFR, Clear skies, 10SM visibility',
      notes: isCompleted 
        ? 'Completed cross-country navigation practice. Successfully demonstrated waypoint identification, fuel management calculations, and radio communication procedures. Student showed excellent situational awareness and decision-making skills.'
        : 'Practice cross-country navigation and radio procedures. Focus on waypoint identification and fuel management calculations.',
      completion_time: isCompleted ? '2026-01-25T15:35:00Z' : undefined,
      actual_duration: isCompleted ? 95 : undefined,
      // Additional fields for completed flights
      departure_time: isCompleted ? '2026-01-25T14:00:00Z' : undefined,
      arrival_time: isCompleted ? '2026-01-25T15:35:00Z' : undefined,
      fuel_used: isCompleted ? 12.5 : undefined,
      landings: isCompleted ? 4 : undefined,
      approaches: isCompleted ? ['VOR-A', 'ILS'] : undefined,
      maneuvers: isCompleted ? ['Steep turns', 'Slow flight', 'Stalls', 'Emergency descent'] : undefined,
      instructor_notes: isCompleted 
        ? 'Excellent performance on cross-country navigation. Student maintained precise heading and altitude. Radio communication was professional and clear. Ready for solo cross-country flights.'
        : undefined,
      next_lesson: isCompleted 
        ? 'Review cross-country planning and prepare for solo cross-country endorsement.'
        : 'Continue practicing navigation and emergency procedures.',
      areas_for_improvement: isCompleted 
        ? 'Work on faster decision-making during unexpected situations.'
        : undefined
    }

    // Simulate API call
    setTimeout(() => {
      setFlight(mockFlight)
      setLoading(false)
    }, 500)
  }, [params.id])

  const handleDownloadDocuments = () => {
    if (!flight) return

    // Create a comprehensive flight document
    const documentContent = `
FLIGHT DETAILS REPORT
=====================

Flight Information:
- Flight ID: ${flight.id}
- Date: ${new Date(flight.scheduled_time).toLocaleDateString()}
- Time: ${new Date(flight.scheduled_time).toLocaleTimeString()}
- Duration: ${flight.duration_minutes} minutes ${flight.actual_duration ? `(Actual: ${flight.actual_duration} minutes)` : ''}
- Flight Type: ${flight.flight_type}
- Status: ${flight.status.toUpperCase()}

Route:
- Departure: ${flight.departure_airport}
- Arrival: ${flight.arrival_airport}
- Route: ${flight.route}

Aircraft:
- Tail Number: ${flight.aircraft.tail_number}
- Model: ${flight.aircraft.model}
- Year: ${flight.aircraft.year}
- Hobbs Hours: ${flight.aircraft.hobbs_hours}

Instructor:
- Name: ${flight.instructor.user.first_name} ${flight.instructor.user.last_name}
- Email: ${flight.instructor.user.email}
- Phone: ${flight.instructor.user.phone || 'N/A'}
- Certificates: ${flight.instructor.user.certificates?.join(', ') || 'N/A'}

${flight.completion_time ? `
Completion Details:
- Departure Time: ${new Date(flight.completion_time).toLocaleTimeString()}
- Arrival Time: ${new Date(flight.arrival_time || '').toLocaleTimeString()}
- Fuel Used: ${flight.fuel_used || 0} gallons
- Landings: ${flight.landings || 0}
- Approaches: ${flight.approaches?.join(', ') || 'N/A'}
- Maneuvers: ${flight.maneuvers?.join(', ') || 'N/A'}
` : ''}

${flight.instructor_notes ? `
Instructor Notes:
${flight.instructor_notes}
` : ''}

${flight.areas_for_improvement ? `
Areas for Improvement:
${flight.areas_for_improvement}
` : ''}

${flight.next_lesson ? `
Next Lesson:
${flight.next_lesson}
` : ''}

Weather Conditions:
${flight.weather_conditions}

Notes:
${flight.notes}

Generated on: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
SunState Flight School - Flight Training Management System
`

    // Create a blob and download the file
    const blob = new Blob([documentContent], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `flight-details-${flight.id}-${new Date().toISOString().split('T')[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Calendar className="h-4 w-4" />
      case 'completed':
        return <CheckCircle className="h-4 w-4" />
      case 'cancelled':
        return <XCircle className="h-4 w-4" />
      case 'in_progress':
        return <AlertCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading flight details...</p>
        </div>
      </div>
    )
  }

  if (error || !flight) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-4">
            <h2 className="text-red-800 font-semibold mb-2">Error Loading Flight</h2>
            <p className="text-red-600">{error || 'Flight not found'}</p>
          </div>
          <Link href="/dashboard" className="text-blue-600 hover:text-blue-700 underline">
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  const scheduledDate = new Date(flight.scheduled_time)
  const completionDate = flight.completion_time ? new Date(flight.completion_time) : null

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>
            <div className="h-6 w-px bg-gray-300"></div>
            <h1 className="text-xl font-semibold text-gray-900">Flight Details</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition">
              <Edit className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
              <Trash2 className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition">
              <Download className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Flight Overview */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <Plane className="h-6 w-6 text-blue-600" />
                    <div>
                      <h2 className="text-lg font-bold text-gray-900">{flight.flight_type}</h2>
                      <p className="text-xs text-gray-600">Flight #{flight.id}</p>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(flight.status)}`}>
                    {getStatusIcon(flight.status)}
                    <span className="capitalize">{flight.status.replace('_', ' ')}</span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xs font-medium text-gray-500 mb-1">
                      {flight.status === 'completed' ? 'Departure Date & Time' : 'Scheduled Date & Time'}
                    </h3>
                    <div className="text-sm font-semibold text-gray-900">
                      {scheduledDate.toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric'
                      })}
                    </div>
                    <div className="text-xs text-gray-600">
                      {scheduledDate.toLocaleTimeString('en-US', { 
                        hour: 'numeric', 
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xs font-medium text-gray-500 mb-1">
                      {flight.status === 'completed' ? 'Actual Duration' : 'Planned Duration'}
                    </h3>
                    <div className="text-sm font-semibold text-gray-900">
                      {flight.actual_duration || flight.duration_minutes} minutes
                    </div>
                    <div className="text-xs text-gray-600">
                      {((flight.actual_duration || flight.duration_minutes) / 60).toFixed(1)} hours
                    </div>
                  </div>
                </div>

                {flight.status === 'completed' && (
                  <div className="grid md:grid-cols-2 gap-6 mt-4 pt-4 border-t border-gray-200">
                    <div>
                      <h3 className="text-xs font-medium text-gray-500 mb-1">Arrival Time</h3>
                      <div className="text-sm font-semibold text-gray-900">
                        {completionDate?.toLocaleTimeString('en-US', { 
                          hour: 'numeric', 
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-xs font-medium text-gray-500 mb-1">Fuel Used</h3>
                      <div className="text-sm font-semibold text-gray-900">
                        {flight.fuel_used} gallons
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Route Information */}
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Route Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="font-medium">Departure</div>
                      <div className="text-gray-600">{flight.departure_airport}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="h-px bg-gray-300 flex-1"></div>
                    <div className="text-sm text-gray-500">Route</div>
                    <div className="h-px bg-gray-300 flex-1"></div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="font-medium">Arrival</div>
                      <div className="text-gray-600">{flight.arrival_airport}</div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-gray-700">Planned Route</div>
                    <div className="text-gray-600">{flight.route}</div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {flight.notes && (
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {flight.status === 'completed' ? 'Flight Summary' : 'Flight Notes'}
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700">{flight.notes}</p>
                  </div>
                </div>
              )}

              {/* Completed Flight Specific Sections */}
              {flight.status === 'completed' && (
                <>
                  {/* Flight Statistics */}
                  <div className="p-6 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Flight Statistics</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{flight.landings}</div>
                        <div className="text-sm text-gray-600">Landings</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{flight.approaches?.length || 0}</div>
                        <div className="text-sm text-gray-600">Approaches</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">{flight.fuel_used}</div>
                        <div className="text-sm text-gray-600">Fuel Used (gal)</div>
                      </div>
                    </div>
                  </div>

                  {/* Maneuvers Performed */}
                  {flight.maneuvers && flight.maneuvers.length > 0 && (
                    <div className="p-6 border-b border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Maneuvers Performed</h3>
                      <div className="flex flex-wrap gap-2">
                        {flight.maneuvers.map((maneuver, index) => (
                          <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                            {maneuver}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Approaches */}
                  {flight.approaches && flight.approaches.length > 0 && (
                    <div className="p-6 border-b border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Approaches</h3>
                      <div className="space-y-2">
                        {flight.approaches.map((approach, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-gray-700">{approach}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Instructor Notes */}
                  {flight.instructor_notes && (
                    <div className="p-6 border-b border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Instructor Notes</h3>
                      <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                          <div>
                            <div className="font-medium text-green-900">Performance Assessment</div>
                            <div className="text-green-800 mt-1">{flight.instructor_notes}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Areas for Improvement */}
                  {flight.areas_for_improvement && (
                    <div className="p-6 border-b border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Areas for Improvement</h3>
                      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                          <div>
                            <div className="font-medium text-yellow-900">Focus Areas</div>
                            <div className="text-yellow-800 mt-1">{flight.areas_for_improvement}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Next Lesson */}
                  {flight.next_lesson && (
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Lesson</h3>
                      <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <Calendar className="h-5 w-5 text-blue-600 mt-0.5" />
                          <div>
                            <div className="font-medium text-blue-900">Recommended Next Steps</div>
                            <div className="text-blue-800 mt-1">{flight.next_lesson}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Weather Conditions */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Weather Conditions</h3>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-blue-900">Forecast</div>
                    <div className="text-blue-800 mt-1">{flight.weather_conditions}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Instructor Information */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Instructor</h3>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">
                    {flight.instructor.user.first_name} {flight.instructor.user.last_name}
                  </div>
                  <div className="text-sm text-gray-600">Certified Flight Instructor</div>
                  {flight.instructor.user.total_hours && (
                    <div className="text-sm text-gray-500">{flight.instructor.user.total_hours.toLocaleString()} Total Hours</div>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-1 text-sm">
                  <span className="text-gray-500">Email:</span>
                  <span className="text-gray-700">{flight.instructor.user.email}</span>
                </div>
                {flight.instructor.user.phone && (
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="text-gray-500">Phone:</span>
                    <span className="text-gray-700">{flight.instructor.user.phone}</span>
                  </div>
                )}
                {flight.instructor.user.certificates && flight.instructor.user.certificates.length > 0 && (
                  <div className="mt-3">
                    <div className="text-sm text-gray-500 mb-2">Certificates:</div>
                    <div className="flex flex-wrap gap-1">
                      {flight.instructor.user.certificates.map((cert, index) => (
                        <span key={index} className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Aircraft Information */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Aircraft</h3>
              <div className="space-y-4">
                <div>
                  <div className="font-medium text-gray-900">{flight.aircraft.tail_number}</div>
                  <div className="text-sm text-gray-600">{flight.aircraft.model}</div>
                  {flight.aircraft.ifr_equipped && (
                    <div className="text-xs text-blue-600 mt-1">IFR Equipped</div>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500">Year</div>
                    <div className="font-medium">{flight.aircraft.year}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Hobbs Hours</div>
                    <div className="font-medium">{flight.aircraft.hobbs_hours}</div>
                  </div>
                </div>

                {flight.aircraft.last_100_hour && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-500">Last 100-Hour Inspection</div>
                    <div className="font-medium text-gray-900">
                      {new Date(flight.aircraft.last_100_hour).toLocaleDateString()}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-2">
                {flight.status === 'scheduled' && (
                  <>
                    <button className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                      Start Flight
                    </button>
                    <button className="w-full py-2 px-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition">
                      Reschedule
                    </button>
                  </>
                )}
                {flight.status === 'in_progress' && (
                  <button className="w-full py-2 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                    Complete Flight
                  </button>
                )}
                <Link href="/logbook" className="w-full py-2 px-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition text-center block">
                  View Logbook Entry
                </Link>
                <button 
                  onClick={handleDownloadDocuments}
                  className="w-full py-2 px-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition flex items-center justify-center space-x-2"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Documents</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
