'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Cloud, 
  CloudRain, 
  Sun, 
  Wind,
  AlertCircle,
  CheckCircle,
  MapPin,
  User,
  Plane
} from 'lucide-react'

interface TimeSlot {
  id: string
  time: string
  available: boolean
  instructor?: string
}

interface DateInfo {
  date: Date
  dayName: string
  dateNumber: number
  month: string
  timeSlots: TimeSlot[]
  weather: {
    condition: 'sunny' | 'cloudy' | 'rainy' | 'windy'
    temperature: number
    windSpeed: number
    visibility: number
    precipitation: number
  }
}

export default function ReschedulePage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState(false)

  // Mock data for available dates and time slots
  const [availableDates] = useState<DateInfo[]>([
    {
      date: new Date(2026, 0, 31), // January 31, 2026
      dayName: 'Friday',
      dateNumber: 31,
      month: 'Jan',
      timeSlots: [
        { id: '1', time: '08:00 AM', available: true, instructor: 'Mike Johnson' },
        { id: '2', time: '10:00 AM', available: true, instructor: 'Sarah Davis' },
        { id: '3', time: '12:00 PM', available: false },
        { id: '4', time: '02:00 PM', available: true, instructor: 'Mike Johnson' },
        { id: '5', time: '04:00 PM', available: true, instructor: 'Sarah Davis' }
      ],
      weather: {
        condition: 'sunny',
        temperature: 72,
        windSpeed: 8,
        visibility: 10,
        precipitation: 0
      }
    },
    {
      date: new Date(2026, 1, 1), // February 1, 2026
      dayName: 'Saturday',
      dateNumber: 1,
      month: 'Feb',
      timeSlots: [
        { id: '6', time: '08:00 AM', available: true, instructor: 'Tom Wilson' },
        { id: '7', time: '10:00 AM', available: true, instructor: 'Mike Johnson' },
        { id: '8', time: '12:00 PM', available: true, instructor: 'Sarah Davis' },
        { id: '9', time: '02:00 PM', available: false },
        { id: '10', time: '04:00 PM', available: true, instructor: 'Tom Wilson' }
      ],
      weather: {
        condition: 'cloudy',
        temperature: 68,
        windSpeed: 12,
        visibility: 8,
        precipitation: 10
      }
    },
    {
      date: new Date(2026, 1, 2), // February 2, 2026
      dayName: 'Sunday',
      dateNumber: 2,
      month: 'Feb',
      timeSlots: [
        { id: '11', time: '08:00 AM', available: false },
        { id: '12', time: '10:00 AM', available: true, instructor: 'Sarah Davis' },
        { id: '13', time: '12:00 PM', available: true, instructor: 'Tom Wilson' },
        { id: '14', time: '02:00 PM', available: true, instructor: 'Mike Johnson' },
        { id: '15', time: '04:00 PM', available: true, instructor: 'Sarah Davis' }
      ],
      weather: {
        condition: 'rainy',
        temperature: 65,
        windSpeed: 15,
        visibility: 5,
        precipitation: 60
      }
    },
    {
      date: new Date(2026, 1, 3), // February 3, 2026
      dayName: 'Monday',
      dateNumber: 3,
      month: 'Feb',
      timeSlots: [
        { id: '16', time: '08:00 AM', available: true, instructor: 'Mike Johnson' },
        { id: '17', time: '10:00 AM', available: true, instructor: 'Tom Wilson' },
        { id: '18', time: '12:00 PM', available: true, instructor: 'Sarah Davis' },
        { id: '19', time: '02:00 PM', available: true, instructor: 'Mike Johnson' },
        { id: '20', time: '04:00 PM', available: false }
      ],
      weather: {
        condition: 'windy',
        temperature: 70,
        windSpeed: 20,
        visibility: 7,
        precipitation: 5
      }
    },
    {
      date: new Date(2026, 1, 4), // February 4, 2026
      dayName: 'Tuesday',
      dateNumber: 4,
      month: 'Feb',
      timeSlots: [
        { id: '21', time: '08:00 AM', available: true, instructor: 'Sarah Davis' },
        { id: '22', time: '10:00 AM', available: true, instructor: 'Mike Johnson' },
        { id: '23', time: '12:00 PM', available: false },
        { id: '24', time: '02:00 PM', available: true, instructor: 'Tom Wilson' },
        { id: '25', time: '04:00 PM', available: true, instructor: 'Sarah Davis' }
      ],
      weather: {
        condition: 'sunny',
        temperature: 75,
        windSpeed: 6,
        visibility: 10,
        precipitation: 0
      }
    }
  ])

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return <Sun className="h-5 w-5 text-yellow-500" />
      case 'cloudy':
        return <Cloud className="h-5 w-5 text-gray-500" />
      case 'rainy':
        return <CloudRain className="h-5 w-5 text-blue-500" />
      case 'windy':
        return <Wind className="h-5 w-5 text-gray-600" />
      default:
        return <Sun className="h-5 w-5 text-yellow-500" />
    }
  }

  const getWeatherColor = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return 'bg-green-50 border-green-200 text-green-800'
      case 'cloudy':
        return 'bg-gray-50 border-gray-200 text-gray-800'
      case 'rainy':
        return 'bg-blue-50 border-blue-200 text-blue-800'
      case 'windy':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800'
      default:
        return 'bg-green-50 border-green-200 text-green-800'
    }
  }

  const getWeatherRecommendation = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return 'Excellent flying conditions'
      case 'cloudy':
        return 'Good conditions for training'
      case 'rainy':
        return 'Limited visibility, consider simulator'
      case 'windy':
        return 'Challenging but good for crosswind practice'
      default:
        return 'Suitable for flight training'
    }
  }

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime) return

    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      // Create new flight object
      const newFlight = {
        id: `flight-${Date.now()}`,
        student_id: 'demo-student',
        instructor_id: 'demo-instructor',
        aircraft_id: 'demo-aircraft',
        scheduled_time: selectedDate.toISOString(),
        duration_minutes: 90,
        flight_type: 'Cross Country',
        status: 'scheduled',
        instructor: {
          user: {
            first_name: availableDates
              .find(d => d.date.toDateString() === selectedDate?.toDateString())
              ?.timeSlots.find(s => s.time === selectedTime)?.instructor?.split(' ')[0] || 'Instructor',
            last_name: availableDates
              .find(d => d.date.toDateString() === selectedDate?.toDateString())
              ?.timeSlots.find(s => s.time === selectedTime)?.instructor?.split(' ')[1] || ''
          }
        },
        aircraft: {
          tail_number: 'N12345',
          model: 'Cessna 172S'
        }
      }

      // Store the new flight in localStorage for real-time dashboard update
      localStorage.setItem('nextScheduledFlight', JSON.stringify(newFlight))
      
      // Trigger a custom event to notify dashboard
      window.dispatchEvent(new CustomEvent('flightScheduled', { detail: newFlight }))
      
      setBookingSuccess(true)
      setLoading(false)
    }, 1500)
  }

  if (bookingSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Flight Rescheduled!</h2>
            
            <p className="text-gray-600 mb-6">
              Your flight has been successfully rescheduled for:
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="font-semibold text-blue-900">
                {selectedDate?.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
              <p className="text-blue-800">{selectedTime}</p>
            </div>

            <div className="space-y-3">
              <Link 
                href="/dashboard" 
                className="block w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition text-center"
              >
                Back to Dashboard
              </Link>
              
              <Link 
                href="/reschedule" 
                className="block w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 transition text-center"
              >
                Schedule Another Flight
              </Link>
            </div>
          </div>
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
            <Link href="/dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>
            <div className="h-6 w-px bg-gray-300"></div>
            <h1 className="text-xl font-semibold text-gray-900">Reschedule Flight</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content - Date Selection */}
          <div className="lg:col-span-2 space-y-6">
            {/* Available Dates */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Select Date</h2>
                <p className="text-sm text-gray-600">Choose from available dates for your flight training</p>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {availableDates.map((dateInfo) => (
                    <button
                      key={dateInfo.date.toISOString()}
                      onClick={() => setSelectedDate(dateInfo.date)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedDate?.toDateString() === dateInfo.date.toDateString()
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-xs text-gray-500 mb-1">{dateInfo.dayName}</div>
                        <div className="text-lg font-bold text-gray-900">{dateInfo.dateNumber}</div>
                        <div className="text-xs text-gray-500">{dateInfo.month}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Time Slots */}
            {selectedDate && (
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Select Time</h2>
                  <p className="text-sm text-gray-600">
                    Available time slots for {selectedDate.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {availableDates
                      .find(d => d.date.toDateString() === selectedDate?.toDateString())
                      ?.timeSlots.map((slot) => (
                        <button
                          key={slot.id}
                          onClick={() => slot.available && setSelectedTime(slot.time)}
                          disabled={!slot.available}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            !slot.available
                              ? 'border-gray-100 bg-gray-50 cursor-not-allowed opacity-50'
                              : selectedTime === slot.time
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300 bg-white cursor-pointer'
                          }`}
                        >
                          <div className="text-center">
                            <div className={`font-medium ${
                              !slot.available ? 'text-gray-400' : 'text-gray-900'
                            }`}>
                              {slot.time}
                            </div>
                            {slot.instructor && (
                              <div className={`text-xs mt-1 ${
                                !slot.available ? 'text-gray-400' : 'text-gray-500'
                              }`}>
                                {slot.instructor}
                              </div>
                            )}
                            {!slot.available && (
                              <div className="text-xs text-red-500 mt-1">Unavailable</div>
                            )}
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* Booking Summary */}
            {selectedDate && selectedTime && (
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Booking Summary</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Date</div>
                        <div className="text-gray-600">
                          {selectedDate.toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            month: 'long', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Time</div>
                        <div className="text-gray-600">{selectedTime}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <User className="h-5 w-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Instructor</div>
                        <div className="text-gray-600">
                          {availableDates
                            .find(d => d.date.toDateString() === selectedDate?.toDateString())
                            ?.timeSlots.find(s => s.time === selectedTime)?.instructor || 'TBD'}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={handleBooking}
                      disabled={loading}
                      className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Processing...' : 'Confirm Reschedule'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Weather Information */}
          <div className="space-y-6">
            {/* Weather Forecast */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Weather Forecast</h3>
                
                {selectedDate ? (
                  <div className="space-y-4">
                    {(() => {
                      const selectedDateInfo = availableDates.find(d => d.date.toDateString() === selectedDate?.toDateString())
                      return selectedDateInfo ? (
                        <>
                          <div className={`p-4 rounded-lg border ${getWeatherColor(selectedDateInfo.weather.condition)}`}>
                            <div className="flex items-center space-x-3 mb-3">
                              {getWeatherIcon(selectedDateInfo.weather.condition)}
                              <div>
                                <div className="font-medium capitalize">{selectedDateInfo.weather.condition}</div>
                                <div className="text-sm opacity-75">
                                  {getWeatherRecommendation(selectedDateInfo.weather.condition)}
                                </div>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div>
                                <div className="opacity-75">Temperature</div>
                                <div className="font-semibold">{selectedDateInfo.weather.temperature}°F</div>
                              </div>
                              <div>
                                <div className="opacity-75">Wind Speed</div>
                                <div className="font-semibold">{selectedDateInfo.weather.windSpeed} mph</div>
                              </div>
                              <div>
                                <div className="opacity-75">Visibility</div>
                                <div className="font-semibold">{selectedDateInfo.weather.visibility} mi</div>
                              </div>
                              <div>
                                <div className="opacity-75">Precipitation</div>
                                <div className="font-semibold">{selectedDateInfo.weather.precipitation}%</div>
                              </div>
                            </div>
                          </div>

                          {selectedDateInfo.weather.condition === 'rainy' && (
                            <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                              <div className="flex items-start space-x-2">
                                <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                                <div>
                                  <div className="text-sm font-medium text-yellow-900">Weather Advisory</div>
                                  <div className="text-sm text-yellow-800 mt-1">
                                    Rain expected. Consider simulator training or wait for better conditions.
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {selectedDateInfo.weather.condition === 'windy' && (
                            <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
                              <div className="flex items-start space-x-2">
                                <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5" />
                                <div>
                                  <div className="text-sm font-medium text-blue-900">Training Opportunity</div>
                                  <div className="text-sm text-blue-800 mt-1">
                                    Windy conditions are excellent for crosswind practice and emergency procedures.
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </>
                      ) : null
                    })()}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Select a date to view weather forecast</p>
                  </div>
                )}
              </div>
            </div>

            {/* Airport Information */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Airport Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <div className="font-medium">Orlando Executive (KORL)</div>
                      <div className="text-sm text-gray-600">Primary training location</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Plane className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <div className="font-medium">Aircraft Available</div>
                      <div className="text-sm text-gray-600">Cessna 172S, Piper Archer</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Rescheduling Policy */}
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <div className="flex items-start space-x-2">
                <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-blue-900">Rescheduling Policy</div>
                  <div className="text-sm text-blue-800 mt-1">
                    Free rescheduling up to 24 hours before your scheduled flight. 
                    Late cancellations may incur a fee.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
