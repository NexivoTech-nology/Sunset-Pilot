'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  FileText, 
  Download, 
  Calendar, 
  TrendingUp, 
  Users, 
  Plane,
  DollarSign,
  Clock,
  ChevronRight,
  ArrowLeft,
  Home,
  Filter,
  Search
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface ReportData {
  period: string
  totalFlights: number
  totalStudents: number
  totalHours: number
  totalRevenue: number
  averageFlightDuration: number
  popularAircraft: string
  completionRate: number
}

interface DailyReport extends ReportData {
  date: string
  weatherConditions: string
  cancellations: number
  noShows: number
}

interface WeeklyReport extends ReportData {
  weekStart: string
  weekEnd: string
  dayBreakdown: {
    monday: number
    tuesday: number
    wednesday: number
    thursday: number
    friday: number
    saturday: number
    sunday: number
  }
}

interface MonthlyReport extends ReportData {
  month: string
  year: number
  growthRate: number
  topInstructors: Array<{
    name: string
    flights: number
    hours: number
  }>
  aircraftUtilization: Array<{
    aircraft: string
    hours: number
    utilizationRate: number
  }>
}

export default function FrontDeskReports() {
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [loading, setLoading] = useState(false)
  const [reportData, setReportData] = useState<DailyReport | WeeklyReport | MonthlyReport | null>(null)

  useEffect(() => {
    fetchReportData()
  }, [selectedPeriod, selectedDate])

  const fetchReportData = async () => {
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      if (selectedPeriod === 'daily') {
        setReportData({
          period: 'daily',
          date: selectedDate,
          totalFlights: 12,
          totalStudents: 8,
          totalHours: 18.5,
          totalRevenue: 3330,
          averageFlightDuration: 92.5,
          popularAircraft: 'N12345',
          completionRate: 91.7,
          weatherConditions: 'VFR',
          cancellations: 1,
          noShows: 0
        } as DailyReport)
      } else if (selectedPeriod === 'weekly') {
        setReportData({
          period: 'weekly',
          weekStart: '2026-01-26',
          weekEnd: '2026-02-01',
          totalFlights: 68,
          totalStudents: 42,
          totalHours: 115.5,
          totalRevenue: 20790,
          averageFlightDuration: 102,
          popularAircraft: 'N12345',
          completionRate: 89.7,
          dayBreakdown: {
            monday: 8,
            tuesday: 12,
            wednesday: 15,
            thursday: 14,
            friday: 13,
            saturday: 4,
            sunday: 2
          }
        } as WeeklyReport)
      } else {
        setReportData({
          period: 'monthly',
          month: 'January 2026',
          year: 2026,
          totalFlights: 287,
          totalStudents: 156,
          totalHours: 485.5,
          totalRevenue: 87390,
          averageFlightDuration: 101.3,
          popularAircraft: 'N12345',
          completionRate: 90.2,
          growthRate: 12.5,
          topInstructors: [
            { name: 'Michael Johnson', flights: 89, hours: 156.5 },
            { name: 'Sarah Williams', flights: 76, hours: 128.0 },
            { name: 'David Chen', flights: 67, hours: 114.5 }
          ],
          aircraftUtilization: [
            { aircraft: 'N12345', hours: 189.5, utilizationRate: 78.5 },
            { aircraft: 'N67890', hours: 167.0, utilizationRate: 72.3 },
            { aircraft: 'N11111', hours: 129.0, utilizationRate: 65.8 }
          ]
        } as MonthlyReport)
      }
      
      setLoading(false)
    }, 1000)
  }

  const downloadReport = (format: 'pdf' | 'excel' | 'csv') => {
    // Simulate download
    const fileName = `front-desk-report-${selectedPeriod}-${selectedDate}.${format}`
    console.log(`Downloading ${fileName}`)
    
    // In a real implementation, this would generate and download the file
    alert(`Report would be downloaded as ${fileName}`)
  }

  const getPeriodLabel = () => {
    switch (selectedPeriod) {
      case 'daily': return 'Daily Report'
      case 'weekly': return 'Weekly Report'
      case 'monthly': return 'Monthly Report'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Generating report...</p>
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
              <ArrowLeft className="h-5 w-5 mr-1" />
              Back to Dashboard
            </Link>
            <div className="h-6 w-px bg-gray-300"></div>
            <h1 className="text-xl font-semibold">Front Desk Reports</h1>
          </div>
          <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
            <Home className="h-5 w-5 mr-1" />
            Home
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Report Controls */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedPeriod('daily')}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    selectedPeriod === 'daily' 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Daily
                </button>
                <button
                  onClick={() => setSelectedPeriod('weekly')}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    selectedPeriod === 'weekly' 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Weekly
                </button>
                <button
                  onClick={() => setSelectedPeriod('monthly')}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    selectedPeriod === 'monthly' 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Monthly
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {selectedPeriod === 'daily' && (
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              )}
              
              <div className="flex space-x-2">
                <button
                  onClick={() => downloadReport('pdf')}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center space-x-2"
                >
                  <Download className="h-4 w-4" />
                  <span>PDF</span>
                </button>
                <button
                  onClick={() => downloadReport('excel')}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center space-x-2"
                >
                  <Download className="h-4 w-4" />
                  <span>Excel</span>
                </button>
                <button
                  onClick={() => downloadReport('csv')}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
                >
                  <Download className="h-4 w-4" />
                  <span>CSV</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {reportData && (
          <>
            {/* Report Header */}
            <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{getPeriodLabel()}</h2>
                  <p className="text-gray-600 mt-1">
                    {selectedPeriod === 'daily' && `Report for ${new Date((reportData as DailyReport).date).toLocaleDateString()}`}
                    {selectedPeriod === 'weekly' && `Week of ${(reportData as WeeklyReport).weekStart} to ${(reportData as WeeklyReport).weekEnd}`}
                    {selectedPeriod === 'monthly' && `${(reportData as MonthlyReport).month}`}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">Generated on</div>
                  <div className="font-medium">{new Date().toLocaleDateString()}</div>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid md:grid-cols-4 gap-6 mb-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 text-sm">Total Flights</span>
                  <Plane className="h-5 w-5 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{reportData.totalFlights}</div>
                <div className="text-sm text-gray-500 mt-1">Completed flights</div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 text-sm">Total Hours</span>
                  <Clock className="h-5 w-5 text-purple-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{reportData.totalHours}</div>
                <div className="text-sm text-gray-500 mt-1">Flight hours</div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 text-sm">Revenue</span>
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{formatCurrency(reportData.totalRevenue)}</div>
                <div className="text-sm text-gray-500 mt-1">Total revenue</div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 text-sm">Completion Rate</span>
                  <TrendingUp className="h-5 w-5 text-orange-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{reportData.completionRate}%</div>
                <div className="text-sm text-gray-500 mt-1">Flight completion</div>
              </div>
            </div>

            {/* Detailed Report Content */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Flight Statistics */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Flight Statistics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-600">Total Students</span>
                    <span className="font-medium">{reportData.totalStudents}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-600">Average Duration</span>
                    <span className="font-medium">{reportData.averageFlightDuration.toFixed(1)} min</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-600">Popular Aircraft</span>
                    <span className="font-medium">{reportData.popularAircraft}</span>
                  </div>
                  
                  {(reportData as DailyReport).weatherConditions && (
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-600">Weather Conditions</span>
                      <span className="font-medium">{(reportData as DailyReport).weatherConditions}</span>
                    </div>
                  )}
                  
                  {(reportData as DailyReport).cancellations !== undefined && (
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-600">Cancellations</span>
                      <span className="font-medium">{(reportData as DailyReport).cancellations}</span>
                    </div>
                  )}
                  
                  {(reportData as DailyReport).noShows !== undefined && (
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-600">No Shows</span>
                      <span className="font-medium">{(reportData as DailyReport).noShows}</span>
                    </div>
                  )}
                  
                  {(reportData as MonthlyReport).growthRate && (
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-600">Growth Rate</span>
                      <span className="font-medium text-green-600">+{(reportData as MonthlyReport).growthRate}%</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Additional Details */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Details</h3>
                
                {(reportData as WeeklyReport).dayBreakdown && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-700">Daily Breakdown</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {Object.entries((reportData as WeeklyReport).dayBreakdown).map(([day, flights]) => (
                        <div key={day} className="flex justify-between">
                          <span className="text-gray-600 capitalize">{day}</span>
                          <span className="font-medium">{flights} flights</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {(reportData as MonthlyReport).topInstructors && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-700">Top Instructors</h4>
                    <div className="space-y-2">
                      {(reportData as MonthlyReport).topInstructors.map((instructor, index) => (
                        <div key={index} className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">{instructor.name}</span>
                          <div className="text-right">
                            <div className="font-medium">{instructor.flights} flights</div>
                            <div className="text-gray-500">{instructor.hours}h</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {(reportData as MonthlyReport).aircraftUtilization && (
                  <div className="space-y-3 mt-4">
                    <h4 className="font-medium text-gray-700">Aircraft Utilization</h4>
                    <div className="space-y-2">
                      {(reportData as MonthlyReport).aircraftUtilization.map((aircraft, index) => (
                        <div key={index} className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">{aircraft.aircraft}</span>
                          <div className="text-right">
                            <div className="font-medium">{aircraft.hours}h</div>
                            <div className="text-gray-500">{aircraft.utilizationRate}% utilized</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Notes Section */}
            <div className="bg-white p-6 rounded-lg shadow-sm border mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Report Notes</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• This report includes all scheduled and completed flights for the selected period.</p>
                <p>• Revenue calculations are based on standard hourly rates and aircraft fees.</p>
                <p>• Completion rate excludes weather-related cancellations and maintenance issues.</p>
                <p>• Data is refreshed in real-time from the flight scheduling system.</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
