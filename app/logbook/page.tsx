'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, 
  Plane, 
  Calendar, 
  Clock, 
  MapPin, 
  User,
  Filter,
  Download,
  Search,
  TrendingUp,
  Award,
  BookOpen,
  BarChart3,
  FileText
} from 'lucide-react'

interface LogbookEntry {
  id: string
  date: string
  departure: string
  arrival: string
  aircraft: {
    tail_number: string
    model: string
    make: string
  }
  duration: {
    total: number
    dual: number
    pic: number
    night: number
    instrument: number
    simulator: number
  }
  conditions: {
    day: number
    night: number
    actual_instrument: number
    simulated_instrument: number
  }
  landings: {
    day: number
    night: number
    total: number
  }
  approaches: {
    type: string[]
    count: number
  }
  instructor: {
    name: string
    certificate: string
  }
  route: string
  remarks: string
  flight_type: string
  solo: boolean
}

interface LogbookStats {
  total_hours: number
  total_flights: number
  solo_hours: number
  dual_hours: number
  night_hours: number
  instrument_hours: number
  cross_country_hours: number
  last_flight: string
  next_milestone: string
}

export default function LogbookPage() {
  const [entries, setEntries] = useState<LogbookEntry[]>([])
  const [stats, setStats] = useState<LogbookStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    // Mock logbook data
    const mockEntries: LogbookEntry[] = [
      {
        id: '1',
        date: '2026-01-25',
        departure: 'KORL',
        arrival: 'KISM',
        aircraft: {
          tail_number: 'N12345',
          model: '172S',
          make: 'Cessna'
        },
        duration: {
          total: 1.6,
          dual: 1.6,
          pic: 0,
          night: 0,
          instrument: 0.3,
          simulator: 0
        },
        conditions: {
          day: 1.3,
          night: 0,
          actual_instrument: 0.3,
          simulated_instrument: 0
        },
        landings: {
          day: 4,
          night: 0,
          total: 4
        },
        approaches: {
          type: ['VOR-A', 'ILS'],
          count: 2
        },
        instructor: {
          name: 'Mike Johnson',
          certificate: 'CFI 1234567'
        },
        route: 'KORL -> KISM -> KORL',
        remarks: 'Cross-country navigation practice. Successfully demonstrated waypoint identification and fuel management. Excellent radio communication skills.',
        flight_type: 'Cross Country',
        solo: false
      },
      {
        id: '2',
        date: '2026-01-23',
        departure: 'KORL',
        arrival: 'KORL',
        aircraft: {
          tail_number: 'N12345',
          model: '172S',
          make: 'Cessna'
        },
        duration: {
          total: 1.2,
          dual: 0,
          pic: 1.2,
          night: 0,
          instrument: 0,
          simulator: 0
        },
        conditions: {
          day: 1.2,
          night: 0,
          actual_instrument: 0,
          simulated_instrument: 0
        },
        landings: {
          day: 6,
          night: 0,
          total: 6
        },
        approaches: {
          type: [],
          count: 0
        },
        instructor: {
          name: 'Mike Johnson',
          certificate: 'CFI 1234567'
        },
        route: 'Local practice area',
        remarks: 'First solo flight! Successfully completed takeoffs, landings, and emergency procedures. Showed excellent decision-making skills.',
        flight_type: 'Local Solo',
        solo: true
      },
      {
        id: '3',
        date: '2026-01-20',
        departure: 'KORL',
        arrival: 'KISM',
        aircraft: {
          tail_number: 'N67890',
          model: 'PA-28',
          make: 'Piper'
        },
        duration: {
          total: 2.1,
          dual: 2.1,
          pic: 0,
          night: 0,
          instrument: 0.5,
          simulator: 0
        },
        conditions: {
          day: 1.6,
          night: 0,
          actual_instrument: 0.5,
          simulated_instrument: 0
        },
        landings: {
          day: 2,
          night: 0,
          total: 2
        },
        approaches: {
          type: ['ILS', 'VOR-DME'],
          count: 2
        },
        instructor: {
          name: 'Sarah Davis',
          certificate: 'CFI 2345678'
        },
        route: 'KORL -> KISM -> KORL',
        remarks: 'Instrument training practice. Worked on holding patterns and procedure turns. Improved situational awareness significantly.',
        flight_type: 'Instrument Training',
        solo: false
      },
      {
        id: '4',
        date: '2026-01-18',
        departure: 'KORL',
        arrival: 'KORL',
        aircraft: {
          tail_number: 'N12345',
          model: '172S',
          make: 'Cessna'
        },
        duration: {
          total: 1.5,
          dual: 1.5,
          pic: 0,
          night: 0,
          instrument: 0,
          simulator: 0
        },
        conditions: {
          day: 1.5,
          night: 0,
          actual_instrument: 0,
          simulated_instrument: 0
        },
        landings: {
          day: 8,
          night: 0,
          total: 8
        },
        approaches: {
          type: [],
          count: 0
        },
        instructor: {
          name: 'Tom Wilson',
          certificate: 'CFI 3456789'
        },
        route: 'Local pattern work',
        remarks: 'Pattern work and emergency procedures. Practiced power-off stalls, steep turns, and emergency landings. Good progress shown.',
        flight_type: 'Pattern Work',
        solo: false
      },
      {
        id: '5',
        date: '2026-01-15',
        departure: 'KORL',
        arrival: 'KISM',
        aircraft: {
          tail_number: 'N12345',
          model: '172S',
          make: 'Cessna'
        },
        duration: {
          total: 1.8,
          dual: 1.8,
          pic: 0,
          night: 0,
          instrument: 0,
          simulator: 0
        },
        conditions: {
          day: 1.8,
          night: 0,
          actual_instrument: 0,
          simulated_instrument: 0
        },
        landings: {
          day: 2,
          night: 0,
          total: 2
        },
        approaches: {
          type: ['GPS'],
          count: 1
        },
        instructor: {
          name: 'Mike Johnson',
          certificate: 'CFI 1234567'
        },
        route: 'KORL -> KISM -> KORL',
        remarks: 'First cross-country flight. Successfully navigated using VFR charts and GPS. Good weather decision-making demonstrated.',
        flight_type: 'Cross Country',
        solo: false
      }
    ]

    // Calculate stats
    const totalHours = mockEntries.reduce((sum, entry) => sum + entry.duration.total, 0)
    const soloHours = mockEntries.reduce((sum, entry) => sum + (entry.solo ? entry.duration.total : 0), 0)
    const dualHours = mockEntries.reduce((sum, entry) => sum + entry.duration.dual, 0)
    const nightHours = mockEntries.reduce((sum, entry) => sum + entry.duration.night, 0)
    const instrumentHours = mockEntries.reduce((sum, entry) => sum + entry.duration.instrument, 0)
    const crossCountryHours = mockEntries
      .filter(entry => entry.flight_type === 'Cross Country')
      .reduce((sum, entry) => sum + entry.duration.total, 0)

    const mockStats: LogbookStats = {
      total_hours: totalHours,
      total_flights: mockEntries.length,
      solo_hours: soloHours,
      dual_hours: dualHours,
      night_hours: nightHours,
      instrument_hours: instrumentHours,
      cross_country_hours: crossCountryHours,
      last_flight: mockEntries[0]?.date || '',
      next_milestone: 'PPC (40 hours)'
    }

    setTimeout(() => {
      setEntries(mockEntries)
      setStats(mockStats)
      setLoading(false)
    }, 500)
  }, [])

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = entry.remarks.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.flight_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.aircraft.tail_number.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (filterType === 'all') return matchesSearch
    if (filterType === 'solo') return matchesSearch && entry.solo
    if (filterType === 'dual') return matchesSearch && !entry.solo
    if (filterType === 'cross-country') return matchesSearch && entry.flight_type === 'Cross Country'
    if (filterType === 'instrument') return matchesSearch && entry.duration.instrument > 0
    
    return matchesSearch
  })

  const exportLogbook = () => {
    // Create CSV content
    const headers = ['Date', 'Aircraft', 'Route', 'Duration', 'Landings', 'Instructor', 'Type', 'Solo']
    const csvContent = [
      headers.join(','),
      ...filteredEntries.map(entry => [
        entry.date,
        `${entry.aircraft.make} ${entry.aircraft.model} (${entry.aircraft.tail_number})`,
        entry.route,
        entry.duration.total.toFixed(1),
        entry.landings.total.toString(),
        entry.instructor.name,
        entry.flight_type,
        entry.solo ? 'Yes' : 'No'
      ].join(','))
    ].join('\n')

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `logbook_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading logbook...</p>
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
            <h1 className="text-xl font-semibold text-gray-900">Pilot Logbook</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={exportLogbook}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Statistics Overview */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-8">
            <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.total_hours.toFixed(1)}</div>
              <div className="text-xs text-gray-600">Total Hours</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
              <div className="text-2xl font-bold text-green-600">{stats.total_flights}</div>
              <div className="text-xs text-gray-600">Total Flights</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
              <div className="text-2xl font-bold text-purple-600">{stats.solo_hours.toFixed(1)}</div>
              <div className="text-xs text-gray-600">Solo Hours</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
              <div className="text-2xl font-bold text-orange-600">{stats.dual_hours.toFixed(1)}</div>
              <div className="text-xs text-gray-600">Dual Hours</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
              <div className="text-2xl font-bold text-indigo-600">{stats.night_hours.toFixed(1)}</div>
              <div className="text-xs text-gray-600">Night Hours</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
              <div className="text-2xl font-bold text-pink-600">{stats.instrument_hours.toFixed(1)}</div>
              <div className="text-xs text-gray-600">Instrument</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
              <div className="text-2xl font-bold text-teal-600">{stats.cross_country_hours.toFixed(1)}</div>
              <div className="text-xs text-gray-600">Cross Country</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-600">PPC</div>
                <div className="text-sm font-medium text-gray-500">40h</div>
              </div>
              <div className="text-xs text-gray-600">Next Goal</div>
            </div>
          </div>
        )}

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search logbook entries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                <Filter className="h-4 w-4" />
                <span>Filters</span>
              </button>
              
              {showFilters && (
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Flights</option>
                  <option value="solo">Solo Only</option>
                  <option value="dual">Dual Only</option>
                  <option value="cross-country">Cross Country</option>
                  <option value="instrument">Instrument</option>
                </select>
              )}
            </div>
          </div>
        </div>

        {/* Flight Entries Logbook */}
        <section className="bg-white rounded-lg shadow-sm border">
          <header className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Flight Entries</h2>
            <p className="text-sm text-gray-600 mt-1">
              {filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'} found
            </p>
          </header>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aircraft</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Route</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Landings</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Instructor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Solo</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEntries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-gray-50 cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{entry.date}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {entry.aircraft.make} {entry.aircraft.model}
                      </div>
                      <div className="text-sm text-gray-500">{entry.aircraft.tail_number}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{entry.route}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{entry.duration.total.toFixed(1)} hrs</div>
                      <div className="text-xs text-gray-500">
                        Dual: {entry.duration.dual.toFixed(1)} | PIC: {entry.duration.pic.toFixed(1)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{entry.landings.total}</div>
                      <div className="text-xs text-gray-500">
                        Day: {entry.landings.day} | Night: {entry.landings.night}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{entry.instructor.name}</div>
                      <div className="text-xs text-gray-500">{entry.instructor.certificate}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{entry.flight_type}</div>
                      {entry.approaches.count > 0 && (
                        <div className="text-xs text-blue-600">
                          {entry.approaches.count} approaches
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {entry.solo ? (
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                          Solo
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                          Dual
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredEntries.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No entries found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          )}
        </section>

        {/* Recent Flight Details */}
        {filteredEntries.length > 0 && (
          <section className="mt-6 bg-white rounded-lg shadow-sm border">
            <header className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Recent Flight Details</h2>
            </header>
            
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {filteredEntries.slice(0, 2).map((entry) => (
                  <article key={entry.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <Plane className="h-5 w-5 text-blue-600" />
                        <span className="font-semibold text-gray-900">{entry.flight_type}</span>
                      </div>
                      {entry.solo && (
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                          Solo
                        </span>
                      )}
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Date:</span>
                        <span className="text-gray-900">{entry.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Aircraft:</span>
                        <span className="text-gray-900">{entry.aircraft.tail_number}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Route:</span>
                        <span className="text-gray-900">{entry.route}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Duration:</span>
                        <span className="text-gray-900">{entry.duration.total.toFixed(1)} hrs</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Instructor:</span>
                        <span className="text-gray-900">{entry.instructor.name}</span>
                      </div>
                    </div>
                    
                    {entry.remarks && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="text-sm text-gray-500 mb-1">Remarks:</div>
                        <div className="text-sm text-gray-700">{entry.remarks}</div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
