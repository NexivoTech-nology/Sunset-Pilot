'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Shield, 
  Calendar, 
  Clock, 
  DollarSign, 
  Trophy, 
  AlertCircle,
  TrendingUp,
  Home,
  CheckCircle,
  Plane,
  Users,
  Target,
  Activity,
  BarChart3,
  Settings,
  FileText,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Award,
  TrendingDown,
  AlertTriangle,
  Star,
  UserPlus,
  UserX,
  Wrench,
  Fuel,
  ClipboardList,
  Building,
  CreditCard,
  ShieldCheck,
  Lock,
  Zap,
  Database,
  Filter,
  Search,
  Download,
  Upload,
  Edit,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { getWeatherUpdates, getFlightConditionColor, getAlertSeverityColor, type WeatherData } from '@/lib/weather'

interface FleetManagement {
  totalAircraft: number
  activeAircraft: number
  maintenanceDue: number
  groundedAircraft: number
  totalHours: number
  fuelStatus: number
  utilizationRate: number
}

interface UserManagement {
  totalUsers: number
  activeStudents: number
  activeInstructors: number
  adminStaff: number
  pendingApplications: number
  suspendedUsers: number
}

interface FinancialOverview {
  monthlyRevenue: number
  monthlyExpenses: number
  profitMargin: number
  outstandingPayments: number
  pendingInvoices: number
  totalTransactions: number
}

interface ComplianceStatus {
  overallCompliance: number
  expiringCertifications: number
  pendingAudits: number
  safetyIncidents: number
  regulatoryDeadlines: number
  trainingRequirements: number
}

interface Manager {
  id: string
  user_id: string
  manager_id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  department: string
  role: string
  permissions: string[]
  total_instructors: number
  total_students: number
  total_aircraft: number
  monthly_revenue: number
  status: string
}

interface SystemStats {
  total_flights_today: number
  total_hours_today: number
  total_revenue_month: number
  active_students: number
  active_instructors: number
  aircraft_utilization: number
  student_satisfaction: number
  instructor_performance: number
  maintenance_due: number
  pending_applications: number
  system_health: number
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
  cost: number
  revenue: number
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
    }
  }
  aircraft: {
    tail_number: string
    model: string
    maintenance_hours: number
  }
}

interface Alert {
  id: string
  type: 'maintenance' | 'weather' | 'staffing' | 'safety' | 'compliance' | 'system'
  title: string
  description: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  timestamp: string
  status: 'active' | 'resolved' | 'investigating'
  assigned_to?: string
}

interface StaffMember {
  id: string
  user_id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  role: string
  department: string
  status: string
  performance_rating: number
  total_hours: number
  certifications: string[]
}

interface StaffMember {
  id: string
  user_id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  role: string
  department: string
  status: string
  performance_rating: number
  total_hours: number
  certifications: string[]
}

interface Aircraft {
  id: string
  tail_number: string
  model: string
  status: string
  total_hours: number
  maintenance_due: number
  next_inspection: string
  location: string
  utilization: number
}

export default function ManagerDashboard() {
  const [managerDataFallback, setManager] = useState<Manager | null>(null)
  const [systemStatsData, setSystemStats] = useState<SystemStats | null>(null)
  const [flights, setFlights] = useState<Flight[]>([])
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [fleetManagement, setFleetManagement] = useState<FleetManagement | null>(null)
  const [userManagement, setUserManagement] = useState<UserManagement | null>(null)
  const [financialOverview, setFinancialOverview] = useState<FinancialOverview | null>(null)
  const [complianceStatus, setComplianceStatus] = useState<ComplianceStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const [weatherLoading, setWeatherLoading] = useState(true)
  const [error, setError] = useState('')
  const [showAssignPopup, setShowAssignPopup] = useState(false)
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null)
  const [resolvingAlerts, setResolvingAlerts] = useState<Set<string>>(new Set())
  const [showEditPopup, setShowEditPopup] = useState(false)
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null)
  const [showRescheduleForm, setShowRescheduleForm] = useState(false)
  const [rescheduleData, setRescheduleData] = useState({
    date: '',
    time: '',
    instructor: '',
    aircraft: '',
    reason: ''
  })

  // Check if we're in demo mode (accessed directly without authentication)
  const isDemoMode = typeof window !== 'undefined' && 
    (window.location.pathname === '/manager-dashboard' && 
     !localStorage.getItem('userSession')) ||
    !isSupabaseConfigured

  useEffect(() => {
    fetchManagerData()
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

  const handleAssignAlert = (alert: Alert) => {
    setSelectedAlert(alert)
    setShowAssignPopup(true)
  }

  const handleResolveAlert = (alertId: string) => {
    setResolvingAlerts(prev => new Set(prev).add(alertId))
    
    // Simulate resolution process
    setTimeout(() => {
      setAlerts(prev => prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, status: 'resolved' as const }
          : alert
      ))
      setResolvingAlerts(prev => {
        const newSet = new Set(prev)
        newSet.delete(alertId)
        return newSet
      })
    }, 2000)
  }

  const handleAssignToStaff = (staffId: string) => {
    if (selectedAlert) {
      setAlerts(prev => prev.map(alert => 
        alert.id === selectedAlert.id 
          ? { ...alert, assigned_to: staffId, status: 'investigating' as const }
          : alert
      ))
      setShowAssignPopup(false)
      setSelectedAlert(null)
    }
  }

  const handleEditFlight = (flight: Flight) => {
    setSelectedFlight(flight)
    setShowEditPopup(true)
  }

  const handleRescheduleFlight = () => {
    if (selectedFlight) {
      // Initialize reschedule data with current flight values
      const currentDate = new Date(selectedFlight.scheduled_time)
      setRescheduleData({
        date: currentDate.toISOString().split('T')[0],
        time: currentDate.toTimeString().slice(0, 5),
        instructor: `${selectedFlight.instructor.user.first_name} ${selectedFlight.instructor.user.last_name}`,
        aircraft: selectedFlight.aircraft.tail_number,
        reason: ''
      })
      setShowRescheduleForm(true)
    }
  }

  const handleConfirmReschedule = () => {
    if (selectedFlight) {
      // Update the flight with new schedule data
      const newScheduledTime = new Date(`${rescheduleData.date}T${rescheduleData.time}:00`)
      setFlights(prev => prev.map(flight => 
        flight.id === selectedFlight.id 
          ? { 
              ...flight, 
              scheduled_time: newScheduledTime.toISOString(),
              // Update instructor and aircraft if changed
              instructor: flight.instructor, // In real app, would update based on selection
              aircraft: flight.aircraft // In real app, would update based on selection
            }
          : flight
      ))
      
      // Close all popups
      setShowRescheduleForm(false)
      setShowEditPopup(false)
      setSelectedFlight(null)
      
      // Reset form data
      setRescheduleData({
        date: '',
        time: '',
        instructor: '',
        aircraft: '',
        reason: ''
      })
    }
  }

  const handleCancelFlight = () => {
    if (selectedFlight) {
      // Update flight status to cancelled
      setFlights(prev => prev.map(flight => 
        flight.id === selectedFlight.id 
          ? { ...flight, status: 'cancelled' as const }
          : flight
      ))
      setShowEditPopup(false)
      setSelectedFlight(null)
    }
  }

  const fetchManagerData = async () => {
    if (isDemoMode || !isSupabaseConfigured) {
      // Mock data for demo
      const mockManager: Manager = {
        id: 'manager-1',
        user_id: 'manager-user',
        manager_id: 'MGR001',
        first_name: 'Sarah',
        last_name: 'Williams',
        email: 'manager@sunstate.demo',
        phone: '(555) 555-0123',
        department: 'Flight Operations',
        role: 'Operations Manager',
        permissions: ['full_access', 'user_management', 'fleet_management', 'financial_reports', 'system_admin', 'compliance'],
        total_instructors: 8,
        total_students: 45,
        total_aircraft: 6,
        monthly_revenue: 125000,
        status: 'active'
      }

      const mockSystemStats: SystemStats = {
        total_flights_today: 12,
        total_hours_today: 18.5,
        total_revenue_month: 125000,
        active_students: 45,
        active_instructors: 8,
        aircraft_utilization: 78,
        student_satisfaction: 4.7,
        instructor_performance: 4.6,
        maintenance_due: 2,
        pending_applications: 3,
        system_health: 95
      }

      const mockFlights: Flight[] = [
        {
          id: 'flight-1',
          student_id: 'student-1',
          instructor_id: 'instructor-1',
          aircraft_id: 'aircraft-1',
          scheduled_time: new Date().toISOString(),
          duration_minutes: 90,
          flight_type: 'Dual Instruction',
          status: 'scheduled',
          cost: 150,
          revenue: 280,
          student: {
            user: {
              first_name: 'John',
              last_name: 'Doe'
            }
          },
          instructor: {
            user: {
              first_name: 'Michael',
              last_name: 'Johnson'
            }
          },
          aircraft: {
            tail_number: 'N12345',
            model: 'Cessna 172S',
            maintenance_hours: 1250
          }
        },
        {
          id: 'flight-2',
          student_id: 'student-2',
          instructor_id: 'instructor-2',
          aircraft_id: 'aircraft-2',
          scheduled_time: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
          duration_minutes: 120,
          flight_type: 'Solo Flight',
          status: 'scheduled',
          cost: 100,
          revenue: 200,
          student: {
            user: {
              first_name: 'Jane',
              last_name: 'Smith'
            }
          },
          instructor: {
            user: {
              first_name: 'Robert',
              last_name: 'Brown'
            }
          },
          aircraft: {
            tail_number: 'N67890',
            model: 'Piper PA-28',
            maintenance_hours: 890
          }
        },
        {
          id: 'flight-3',
          student_id: 'student-3',
          instructor_id: 'instructor-1',
          aircraft_id: 'aircraft-3',
          scheduled_time: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
          duration_minutes: 90,
          flight_type: 'Cross Country',
          status: 'scheduled',
          cost: 180,
          revenue: 320,
          student: {
            user: {
              first_name: 'Mike',
              last_name: 'Wilson'
            }
          },
          instructor: {
            user: {
              first_name: 'Michael',
              last_name: 'Johnson'
            }
          },
          aircraft: {
            tail_number: 'N11111',
            model: 'Cessna 172S',
            maintenance_hours: 980
          }
        },
        {
          id: 'flight-4',
          student_id: 'student-4',
          instructor_id: 'instructor-3',
          aircraft_id: 'aircraft-4',
          scheduled_time: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          duration_minutes: 75,
          flight_type: 'Pattern Work',
          status: 'completed',
          cost: 120,
          revenue: 240,
          student: {
            user: {
              first_name: 'Sarah',
              last_name: 'Davis'
            }
          },
          instructor: {
            user: {
              first_name: 'Tom',
              last_name: 'Wilson'
            }
          },
          aircraft: {
            tail_number: 'N22222',
            model: 'Piper PA-28',
            maintenance_hours: 1100
          }
        }
      ]

      const mockAlerts: Alert[] = [
        {
          id: 'alert-1',
          type: 'maintenance',
          title: 'Aircraft Maintenance Due',
          description: 'N12345 requires scheduled maintenance within 50 flight hours',
          severity: 'critical',
          timestamp: '2026-01-28T09:00:00Z',
          status: 'active',
          assigned_to: 'maintenance-team'
        },
        {
          id: 'alert-2',
          type: 'staffing',
          title: 'Instructor Availability',
          description: 'Instructor Michael Johnson has limited availability next week',
          severity: 'low',
          timestamp: '2026-01-28T08:30:00Z',
          status: 'active'
        },
        {
          id: 'alert-3',
          type: 'weather',
          title: 'Weather Advisory',
          description: 'Thunderstorms expected tomorrow afternoon',
          severity: 'high',
          timestamp: '2026-01-28T07:45:00Z',
          status: 'active'
        },
        {
          id: 'alert-4',
          type: 'compliance',
          title: 'FAA Audit Scheduled',
          description: 'Annual FAA compliance audit scheduled for next month',
          severity: 'medium',
          timestamp: '2026-01-28T06:00:00Z',
          status: 'active'
        },
        {
          id: 'alert-5',
          type: 'system',
          title: 'System Backup Required',
          description: 'Monthly system backup is scheduled for tonight',
          severity: 'low',
          timestamp: '2026-01-28T05:00:00Z',
          status: 'active'
        },
        {
          id: 'alert-6',
          type: 'safety',
          title: 'Safety Training Due',
          description: 'Quarterly safety training for instructors due next week',
          severity: 'medium',
          timestamp: '2026-01-28T04:00:00Z',
          status: 'active'
        }
      ]

      const mockStaffMembers: StaffMember[] = [
        {
          id: 'staff-1',
          user_id: 'user-1',
          first_name: 'Michael',
          last_name: 'Johnson',
          email: 'michael.johnson@sunstate.demo',
          phone: '(555) 123-4567',
          role: 'Senior Instructor',
          department: 'Flight Operations',
          status: 'active',
          performance_rating: 4.8,
          total_hours: 3250,
          certifications: ['CFI', 'CFII', 'MEI']
        },
        {
          id: 'staff-2',
          user_id: 'user-2',
          first_name: 'Sarah',
          last_name: 'Williams',
          email: 'sarah.williams@sunstate.demo',
          phone: '(555) 234-5678',
          role: 'Maintenance Lead',
          department: 'Maintenance',
          status: 'active',
          performance_rating: 4.9,
          total_hours: 2890,
          certifications: ['A&P', 'IA']
        },
        {
          id: 'staff-3',
          user_id: 'user-3',
          first_name: 'Robert',
          last_name: 'Brown',
          email: 'robert.brown@sunstate.demo',
          phone: '(555) 345-6789',
          role: 'Safety Officer',
          department: 'Safety',
          status: 'active',
          performance_rating: 4.7,
          total_hours: 2100,
          certifications: ['Safety Management', 'Auditor']
        },
        {
          id: 'staff-4',
          user_id: 'user-4',
          first_name: 'Emily',
          last_name: 'Davis',
          email: 'emily.davis@sunstate.demo',
          phone: '(555) 456-7890',
          role: 'Compliance Manager',
          department: 'Compliance',
          status: 'active',
          performance_rating: 4.6,
          total_hours: 1980,
          certifications: ['FAA Compliance', 'Quality Management']
        }
      ]

      const mockFleetManagement: FleetManagement = {
        totalAircraft: 6,
        activeAircraft: 5,
        maintenanceDue: 2,
        groundedAircraft: 1,
        totalHours: 15420,
        fuelStatus: 85,
        utilizationRate: 78
      }

      const mockUserManagement: UserManagement = {
        totalUsers: 54,
        activeStudents: 45,
        activeInstructors: 8,
        adminStaff: 3,
        pendingApplications: 3,
        suspendedUsers: 1
      }

      const mockFinancialOverview: FinancialOverview = {
        monthlyRevenue: 125000,
        monthlyExpenses: 89000,
        profitMargin: 28.8,
        outstandingPayments: 15000,
        pendingInvoices: 8,
        totalTransactions: 234
      }

      const mockComplianceStatus: ComplianceStatus = {
        overallCompliance: 94,
        expiringCertifications: 4,
        pendingAudits: 1,
        safetyIncidents: 0,
        regulatoryDeadlines: 2,
        trainingRequirements: 6
      }

      setManager(mockManager)
      setSystemStats(mockSystemStats)
      setFlights(mockFlights)
      setAlerts(mockAlerts)
      setFleetManagement(mockFleetManagement)
      setUserManagement(mockUserManagement)
      setFinancialOverview(mockFinancialOverview)
      setComplianceStatus(mockComplianceStatus)
      setLoading(false)
      return
    }

    try {
      // In production, fetch from database
      setLoading(false)
    } catch (error: any) {
      console.error('Error fetching managerDataFallback data:', error)
      setError(error.message || 'Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading managerDataFallback dashboard...</p>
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

  // For demo mode, ensure we have minimal data to display
  const hasRequiredData = isDemoMode ? true : (managerDataFallback && systemStatsData)
  const hasAdditionalData = fleetManagement && userManagement && financialOverview && complianceStatus
  
  // Provide fallback values for demo mode
  const managerData = managerDataFallback || {
    id: 'manager-1',
    user_id: 'manager-user',
    manager_id: 'MGR001',
    first_name: 'Sarah',
    last_name: 'Williams',
    email: 'manager@sunstate.demo',
    phone: '(555) 555-0123',
    department: 'Flight Operations',
    role: 'Operations Manager',
    permissions: ['full_access', 'user_management', 'fleet_management', 'financial_reports', 'system_admin', 'compliance'],
    total_instructors: 8,
    total_students: 45,
    total_aircraft: 6,
    monthly_revenue: 125000,
    status: 'active'
  }
  
  const systemStats = systemStatsData || {
    total_flights_today: 12,
    total_hours_today: 18.5,
    total_revenue_month: 125000,
    active_students: 45,
    active_instructors: 8,
    aircraft_utilization: 78,
    student_satisfaction: 4.7,
    instructor_performance: 4.6,
    maintenance_due: 2,
    pending_applications: 3,
    system_health: 95
  }
  
  if (!hasRequiredData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Manager data not found</p>
          <Link href="/login" className="text-blue-600 hover:text-blue-700 underline">
            Go to login
          </Link>
        </div>
      </div>
    )
  }

  // For demo mode, if additional data is missing, use fallback values
  const fleetData = fleetManagement || {
    totalAircraft: 6,
    activeAircraft: 5,
    maintenanceDue: 2,
    groundedAircraft: 1,
    totalHours: 15420,
    fuelStatus: 85,
    utilizationRate: 78
  }
  
  const userData = userManagement || {
    totalUsers: 54,
    activeStudents: 45,
    activeInstructors: 8,
    adminStaff: 3,
    pendingApplications: 3,
    suspendedUsers: 1
  }
  
  const financialData = financialOverview || {
    monthlyRevenue: 125000,
    monthlyExpenses: 89000,
    profitMargin: 28.8,
    outstandingPayments: 15000,
    pendingInvoices: 8,
    totalTransactions: 234
  }
  
  const managerDataName = `${managerData.first_name} ${managerData.last_name}`
  
  const complianceData = complianceStatus || {
    overallCompliance: 94,
    expiringCertifications: 4,
    pendingAudits: 1,
    safetyIncidents: 0,
    regulatoryDeadlines: 2,
    trainingRequirements: 6
  }
  const todayFlights = flights.filter(f => {
    const flightDate = new Date(f.scheduled_time)
    const today = new Date()
    return flightDate.toDateString() === today.toDateString()
  })

  const criticalAlerts = alerts.filter(a => a.severity === 'critical' && a.status === 'active')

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
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white group-hover:bg-purple-700 transition-colors">
                {managerDataName.charAt(0)}
              </div>
              <span className="text-sm font-medium group-hover:text-gray-900">{managerDataName}</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {managerDataName}!
            </h1>
            <div className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded">
              {managerData.role}
            </div>
          </div>
          <p className="text-gray-600">
            Manager ID: {managerData.manager_id} • {managerData.department} • {managerData.total_students} Students • {managerData.total_instructors} Instructors
          </p>
        </div>

        {/* Critical Alerts */}
        {criticalAlerts.length > 0 && (
          <div className="mb-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <h3 className="font-semibold text-red-900">Critical Alerts</h3>
              </div>
              <div className="space-y-2">
                {criticalAlerts.map((alert) => (
                  <div key={alert.id} className="bg-white border border-red-200 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-medium text-red-900">{alert.title}</div>
                        <div className="text-sm text-red-700 mt-1">{alert.description}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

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
                <div className={`h-5 w-5 ${weatherLoading ? 'animate-spin' : ''} border-2 border-gray-400 border-t-purple-600 rounded-full`}></div>
              </button>
            </div>
            
            {weatherLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
              </div>
            ) : weather ? (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-lg border border-purple-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-purple-900">Location</span>
                      <Plane className="h-5 w-5 text-purple-600" />
                    </div>
                    <div className="font-bold text-gray-900 text-lg">{weather.location}</div>
                    <div className="text-sm text-purple-700 mt-1">{weather.condition}</div>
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

        {/* Recent Activity - Full Width */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            <Activity className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <div className="text-sm font-medium">New student registration</div>
                <div className="text-xs text-gray-500">2 hours ago</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
              <div>
                <div className="text-sm font-medium">Aircraft maintenance completed</div>
                <div className="text-xs text-gray-500">4 hours ago</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2"></div>
              <div>
                <div className="text-sm font-medium">Instructor certification updated</div>
                <div className="text-xs text-gray-500">6 hours ago</div>
              </div>
            </div>
          </div>
        </div>

        {/* Administrative Cards - Vertical Layout */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Full Administrative Access */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Full Administrative Access</h2>
              <Shield className="h-5 w-5 text-purple-600" />
            </div>
            <div className="space-y-2">
              {managerData.permissions.map((permission, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-700 capitalize">
                    {permission.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="bg-purple-50 p-3 rounded-lg">
                <div className="text-sm font-medium text-purple-900">Full System Access</div>
                <div className="text-xs text-purple-700 mt-1">Complete control over all operations and users</div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <Link href="/emergency-lockdown" className="w-full py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm flex items-center justify-center space-x-2">
                <Lock className="h-4 w-4" />
                <span>Emergency System Lockdown</span>
              </Link>
              <Link href="/database-backup" className="w-full py-2 px-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition text-sm flex items-center justify-center space-x-2">
                <Database className="h-4 w-4" />
                <span>Database Backup</span>
              </Link>
              <Link href="/export-data" className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm flex items-center justify-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Export All Data</span>
              </Link>
            </div>
          </div>

          {/* System Alerts */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">System Alerts</h2>
              <AlertCircle className="h-5 w-5 text-orange-600" />
            </div>
            <div className="space-y-3">
              {alerts.filter(a => a.status === 'active').slice(0, 4).map((alert) => (
                <div 
                  key={alert.id} 
                  className={`border-l-4 rounded-lg p-3 transition-all duration-500 ${
                    alert.status === 'resolved' ? 'opacity-50 scale-95' : 'opacity-100 scale-100'
                  } ${
                    resolvingAlerts.has(alert.id) ? 'animate-pulse bg-green-50' : ''
                  } ${
                    alert.severity === 'critical' ? 'border-red-500 bg-red-50' :
                    alert.severity === 'high' ? 'border-orange-500 bg-orange-50' :
                    alert.severity === 'medium' ? 'border-yellow-500 bg-yellow-50' :
                    'border-blue-500 bg-blue-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 text-sm flex items-center space-x-2">
                        <span>{alert.title}</span>
                        {resolvingAlerts.has(alert.id) && (
                          <span className="text-xs text-green-600 font-medium animate-pulse">
                            ● Resolving...
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-gray-700 mt-1">{alert.description}</div>
                      {alert.assigned_to && (
                        <div className="text-xs text-gray-500 mt-1">
                          Assigned to: {alert.assigned_to}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-1 mt-2">
                    <button 
                      onClick={() => handleAssignAlert(alert)}
                      disabled={resolvingAlerts.has(alert.id)}
                      className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      Assign
                    </button>
                    <button 
                      onClick={() => handleResolveAlert(alert.id)}
                      disabled={resolvingAlerts.has(alert.id)}
                      className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {resolvingAlerts.has(alert.id) ? 'Resolving...' : 'Resolve'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Executive Dashboard Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Today's Operations</span>
              <Activity className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{systemStats.total_flights_today}</div>
            <div className="text-sm text-gray-500 mt-1">{systemStats.total_hours_today} flight hours</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Monthly Revenue</span>
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{formatCurrency(financialData.monthlyRevenue)}</div>
            <div className="text-sm text-gray-500 mt-1">{financialData.profitMargin.toFixed(1)}% profit margin</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Users</span>
              <Users className="h-5 w-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{userData.totalUsers}</div>
            <div className="text-sm text-gray-500 mt-1">{userData.pendingApplications} pending apps</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Compliance Status</span>
              <ShieldCheck className="h-5 w-5 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{complianceData.overallCompliance}%</div>
            <div className="text-sm text-gray-500 mt-1">{complianceData.expiringCertifications} certs expiring</div>
          </div>
        </div>

        {/* Fleet & Operations Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Fleet Status</span>
              <Plane className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{fleetData.activeAircraft}/{fleetData.totalAircraft}</div>
            <div className="text-sm text-gray-500 mt-1">Aircraft active</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-blue-600 h-2 rounded-full"
                style={{ width: `${(fleetData.activeAircraft / fleetData.totalAircraft) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Fleet Utilization</span>
              <Target className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{fleetData.utilizationRate}%</div>
            <div className="text-sm text-gray-500 mt-1">Average utilization</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-green-600 h-2 rounded-full"
                style={{ width: `${fleetData.utilizationRate}%` }}
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Fuel Status</span>
              <Fuel className="h-5 w-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{fleetData.fuelStatus}%</div>
            <div className="text-sm text-gray-500 mt-1">Average fuel level</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-orange-600 h-2 rounded-full"
                style={{ width: `${fleetData.fuelStatus}%` }}
              />
            </div>
          </div>
        </div>

        {/* Administrative Controls */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Maintenance Due</span>
              <Wrench className="h-5 w-5 text-red-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{fleetData.maintenanceDue}</div>
            <div className="text-sm text-gray-500 mt-1">Aircraft require service</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Pending Applications</span>
              <FileText className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{userData.pendingApplications}</div>
            <div className="text-sm text-gray-500 mt-1">Awaiting review</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Outstanding Payments</span>
              <CreditCard className="h-5 w-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{formatCurrency(financialData.outstandingPayments)}</div>
            <div className="text-sm text-gray-500 mt-1">{financialData.pendingInvoices} invoices</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Safety Incidents</span>
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{complianceData.safetyIncidents}</div>
            <div className="text-sm text-gray-500 mt-1">Last 30 days</div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Student Satisfaction</h2>
              <Trophy className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-4xl font-bold text-gray-900">{systemStats.student_satisfaction}</div>
              <div className="flex-1">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`h-5 w-5 ${star <= systemStats.student_satisfaction ? 'text-yellow-500' : 'text-gray-300'}`} />
                  ))}
                </div>
              </div>
            </div>
            <div className="text-sm text-gray-600 mt-2">Average student rating</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Instructor Performance</h2>
              <Award className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-4xl font-bold text-gray-900">{systemStats.instructor_performance}</div>
              <div className="flex-1">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`h-5 w-5 ${star <= systemStats.instructor_performance ? 'text-blue-500' : 'text-gray-300'}`} />
                  ))}
                </div>
              </div>
            </div>
            <div className="text-sm text-gray-600 mt-2">Average instructor rating</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="space-y-6">
          {/* Today's Operations - Full Width */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Operations Control</h2>
              <BarChart3 className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {todayFlights.length > 0 ? (
                todayFlights.map((flight) => (
                  <div key={flight.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="font-semibold text-gray-900">
                          {new Date(flight.scheduled_time).toLocaleTimeString('en-US', { 
                            hour: 'numeric', 
                            minute: '2-digit' 
                          })}
                        </div>
                        <div className="text-sm text-gray-600">
                          {flight.student.user.first_name} {flight.student.user.last_name} • {flight.instructor.user.first_name} {flight.instructor.user.last_name}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{formatCurrency(flight.revenue)}</div>
                        <div className="text-sm text-gray-600">{flight.flight_type}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-gray-600">Aircraft:</span>
                        <span className="ml-2 font-medium">{flight.aircraft.tail_number}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Status:</span>
                        <span className={`ml-2 font-medium ${
                          flight.status === 'completed' ? 'text-green-600' : 
                          flight.status === 'scheduled' ? 'text-blue-600' : 
                          'text-gray-600'
                        }`}>{flight.status}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleEditFlight(flight)}
                        className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-600">
                  No flights scheduled for today
                </div>
              )}
            </div>
          </div>

          {/* Management Controls Grid */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Fleet Management */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Fleet Management</h2>
                <Plane className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-900">{fleetData.activeAircraft}</div>
                    <div className="text-sm text-blue-700">Active Aircraft</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-red-900">{fleetData.groundedAircraft}</div>
                    <div className="text-sm text-red-700">Grounded</div>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-900">{fleetData.maintenanceDue}</div>
                    <div className="text-sm text-yellow-700">Maintenance Due</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-900">{fleetData.totalHours.toLocaleString()}</div>
                    <div className="text-sm text-green-700">Total Hours</div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Link href="/manager-fleet" className="px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition">
                    View Fleet
                  </Link>
                </div>
              </div>
            </div>

            {/* User Management */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">User Management</h2>
                <Users className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-900">{userData.activeStudents}</div>
                    <div className="text-sm text-blue-700">Active Students</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-900">{userData.activeInstructors}</div>
                    <div className="text-sm text-green-700">Active Instructors</div>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-900">{userData.pendingApplications}</div>
                    <div className="text-sm text-yellow-700">Pending Apps</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-purple-900">{userData.adminStaff}</div>
                    <div className="text-sm text-purple-700">Admin Staff</div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Link href="/manager-users" className="px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition">
                    Manage Users
                  </Link>
                </div>
              </div>
            </div>

            {/* Financial Controls */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Financial Controls</h2>
                <DollarSign className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-900">{formatCurrency(financialData.monthlyRevenue)}</div>
                    <div className="text-sm text-green-700">Monthly Revenue</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-red-900">{formatCurrency(financialData.monthlyExpenses)}</div>
                    <div className="text-sm text-red-700">Monthly Expenses</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-900">{formatCurrency(financialData.outstandingPayments)}</div>
                    <div className="text-sm text-blue-700">Outstanding</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-purple-900">{financialData.totalTransactions}</div>
                    <div className="text-sm text-purple-700">Transactions</div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Link href="/manager-reports" className="px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition">
                    View Reports
                  </Link>
                </div>
              </div>
            </div>

            {/* Compliance & Safety */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Compliance & Safety</h2>
                <ShieldCheck className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-900">{complianceData.overallCompliance}%</div>
                    <div className="text-sm text-green-700">Overall Compliance</div>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-900">{complianceData.expiringCertifications}</div>
                    <div className="text-sm text-yellow-700">Certs Expiring</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-900">{complianceData.pendingAudits}</div>
                    <div className="text-sm text-blue-700">Pending Audits</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-red-900">{complianceData.safetyIncidents}</div>
                    <div className="text-sm text-red-700">Safety Incidents</div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Link href="/manager-compliance" className="px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition">
                    Compliance Report
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Team Labor and Admin Stack */}
          <div className="grid lg:grid-cols-1 gap-6">
            {/* Team Labor Statistics */}
            <div className="bg-white p-6 rounded-lg shadow-sm border h-fit">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Team Labor</h2>
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-900">24</div>
                    <div className="text-sm text-blue-700">Team Members</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-900">$8,450</div>
                    <div className="text-sm text-green-700">Today's Cost</div>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-900">186</div>
                    <div className="text-sm text-yellow-700">Hours Today</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-purple-900">$45.43</div>
                    <div className="text-sm text-purple-700">Avg Rate</div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Link href="/manager-labor" className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assign Alert Popup */}
      {showAssignPopup && selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Assign Alert</h3>
                <button
                  onClick={() => {
                    setShowAssignPopup(false)
                    setSelectedAlert(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <h4 className="font-medium text-sm text-gray-900 mb-1">{selectedAlert.title}</h4>
                  <p className="text-xs text-gray-600">{selectedAlert.description}</p>
                  <div className="mt-2">
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                      selectedAlert.severity === 'critical' ? 'bg-red-100 text-red-700' :
                      selectedAlert.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                      selectedAlert.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {selectedAlert.severity.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assign to Staff Member
                </label>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {[
                    {
                      id: 'staff-1',
                      name: 'Michael Johnson',
                      role: 'Senior Instructor',
                      department: 'Flight Operations',
                      email: 'michael.johnson@sunstate.demo'
                    },
                    {
                      id: 'staff-2',
                      name: 'Sarah Williams',
                      role: 'Maintenance Lead',
                      department: 'Maintenance',
                      email: 'sarah.williams@sunstate.demo'
                    },
                    {
                      id: 'staff-3',
                      name: 'Robert Brown',
                      role: 'Safety Officer',
                      department: 'Safety',
                      email: 'robert.brown@sunstate.demo'
                    },
                    {
                      id: 'staff-4',
                      name: 'Emily Davis',
                      role: 'Compliance Manager',
                      department: 'Compliance',
                      email: 'emily.davis@sunstate.demo'
                    }
                  ].map(staff => (
                    <label
                      key={staff.id}
                      className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition"
                    >
                      <input
                        type="radio"
                        name="staff"
                        value={staff.id}
                        onChange={() => handleAssignToStaff(staff.id)}
                        className="mr-3"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-sm">{staff.name}</div>
                        <div className="text-xs text-gray-600">{staff.role} • {staff.department}</div>
                        <div className="text-xs text-gray-500">{staff.email}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowAssignPopup(false)
                    setSelectedAlert(null)
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Flight Popup */}
      {showEditPopup && selectedFlight && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Edit Flight</h3>
                <button
                  onClick={() => {
                    setShowEditPopup(false)
                    setSelectedFlight(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <h4 className="font-medium text-sm text-gray-900 mb-1">
                    {selectedFlight.student.user.first_name} {selectedFlight.student.user.last_name} • {selectedFlight.flight_type}
                  </h4>
                  <p className="text-xs text-gray-600">
                    {new Date(selectedFlight.scheduled_time).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'long', 
                      day: 'numeric' 
                    })} at {new Date(selectedFlight.scheduled_time).toLocaleTimeString('en-US', { 
                      hour: 'numeric', 
                      minute: '2-digit' 
                    })}
                  </p>
                  <div className="mt-2">
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                      selectedFlight.status === 'completed' ? 'bg-green-100 text-green-700' :
                      selectedFlight.status === 'scheduled' ? 'bg-blue-100 text-blue-700' :
                      selectedFlight.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {selectedFlight.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Instructor:</span>
                    <div className="font-medium">
                      {selectedFlight.instructor.user.first_name} {selectedFlight.instructor.user.last_name}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600">Aircraft:</span>
                    <div className="font-medium">{selectedFlight.aircraft.tail_number}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Duration:</span>
                    <div className="font-medium">{selectedFlight.duration_minutes} minutes</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Revenue:</span>
                    <div className="font-medium">{formatCurrency(selectedFlight.revenue)}</div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Choose Action
                </label>
                <div className="space-y-2">
                  <button
                    onClick={handleRescheduleFlight}
                    className="w-full px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition flex items-center justify-center space-x-2"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Reschedule Flight</span>
                  </button>
                  <button
                    onClick={handleCancelFlight}
                    className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center space-x-2"
                  >
                    <AlertCircle className="h-4 w-4" />
                    <span>Cancel Flight</span>
                  </button>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowEditPopup(false)
                    setSelectedFlight(null)
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Form Popup */}
      {showRescheduleForm && selectedFlight && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Reschedule Flight</h3>
                <button
                  onClick={() => {
                    setShowRescheduleForm(false)
                    setRescheduleData({
                      date: '',
                      time: '',
                      instructor: '',
                      aircraft: '',
                      reason: ''
                    })
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-4">
                <div className="bg-blue-50 rounded-lg p-3">
                  <h4 className="font-medium text-sm text-blue-900 mb-1">
                    {selectedFlight.student.user.first_name} {selectedFlight.student.user.last_name}
                  </h4>
                  <p className="text-xs text-blue-700">
                    {selectedFlight.flight_type} • {selectedFlight.duration_minutes} minutes
                  </p>
                  <p className="text-xs text-blue-600 mt-1">
                    Currently scheduled: {new Date(selectedFlight.scheduled_time).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })} at {new Date(selectedFlight.scheduled_time).toLocaleTimeString('en-US', { 
                      hour: 'numeric', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {/* Date Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    New Date
                  </label>
                  <input
                    type="date"
                    value={rescheduleData.date}
                    onChange={(e) => setRescheduleData(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                {/* Time Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    New Time
                  </label>
                  <input
                    type="time"
                    value={rescheduleData.time}
                    onChange={(e) => setRescheduleData(prev => ({ ...prev, time: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Quick Time Options */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quick Time Options
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['09:00', '11:00', '14:00', '16:00', '18:00', '20:00'].map((time) => (
                      <button
                        key={time}
                        onClick={() => setRescheduleData(prev => ({ ...prev, time }))}
                        className={`px-3 py-2 text-sm rounded-lg border transition ${
                          rescheduleData.time === time
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Instructor Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Instructor (Optional)
                  </label>
                  <select
                    value={rescheduleData.instructor}
                    onChange={(e) => setRescheduleData(prev => ({ ...prev, instructor: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Keep Current Instructor</option>
                    <option value="Michael Johnson">Michael Johnson</option>
                    <option value="Robert Brown">Robert Brown</option>
                    <option value="Tom Wilson">Tom Wilson</option>
                    <option value="Sarah Davis">Sarah Davis</option>
                  </select>
                </div>

                {/* Aircraft Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Aircraft (Optional)
                  </label>
                  <select
                    value={rescheduleData.aircraft}
                    onChange={(e) => setRescheduleData(prev => ({ ...prev, aircraft: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Keep Current Aircraft</option>
                    <option value="N12345">N12345 - Cessna 172S</option>
                    <option value="N67890">N67890 - Piper PA-28</option>
                    <option value="N11111">N11111 - Cessna 172S</option>
                    <option value="N22222">N22222 - Piper PA-28</option>
                  </select>
                </div>

                {/* Reason for Reschedule */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Reason for Reschedule
                  </label>
                  <textarea
                    value={rescheduleData.reason}
                    onChange={(e) => setRescheduleData(prev => ({ ...prev, reason: e.target.value }))}
                    placeholder="Optional: Brief reason for rescheduling..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowRescheduleForm(false)
                    setRescheduleData({
                      date: '',
                      time: '',
                      instructor: '',
                      aircraft: '',
                      reason: ''
                    })
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmReschedule}
                  disabled={!rescheduleData.date || !rescheduleData.time}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Confirm Reschedule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
