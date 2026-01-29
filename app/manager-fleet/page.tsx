'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft,
  Plane,
  Wrench,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  Clock,
  Fuel,
  Gauge,
  Calendar,
  Filter,
  Search,
  Download,
  Edit,
  Eye,
  MoreHorizontal,
  Plus
} from 'lucide-react'

interface Aircraft {
  id: string
  tail_number: string
  model: string
  manufacturer: string
  year: number
  status: 'active' | 'maintenance' | 'grounded' | 'inspection'
  total_hours: number
  maintenance_hours: number
  next_inspection: string
  fuel_level: number
  location: string
  utilization_rate: number
  last_flight: string
  assigned_instructor: string
  maintenance_notes: string
  insurance_expiry: string
  registration_status: string
}

interface FleetStats {
  totalAircraft: number
  activeAircraft: number
  maintenanceAircraft: number
  groundedAircraft: number
  totalHours: number
  averageUtilization: number
  fuelStatus: number
  upcomingInspections: number
}

export default function ManagerFleet() {
  const [aircraft, setAircraft] = useState<Aircraft[]>([])
  const [fleetStats, setFleetStats] = useState<FleetStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedAircraft, setSelectedAircraft] = useState<Aircraft | null>(null)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingAircraft, setEditingAircraft] = useState<Aircraft | null>(null)
  const [showActionMenu, setShowActionMenu] = useState<string | null>(null)
  const [showExportModal, setShowExportModal] = useState(false)

  useEffect(() => {
    fetchFleetData()
  }, [])

  const fetchFleetData = async () => {
    // Mock data for demo
    const mockAircraft: Aircraft[] = [
      {
        id: 'aircraft-1',
        tail_number: 'N12345',
        model: 'Cessna 172S',
        manufacturer: 'Cessna',
        year: 2021,
        status: 'active',
        total_hours: 1250,
        maintenance_hours: 50,
        next_inspection: '2026-02-15',
        fuel_level: 85,
        location: 'Main Base',
        utilization_rate: 78,
        last_flight: '2026-01-28T10:30:00Z',
        assigned_instructor: 'Michael Johnson',
        maintenance_notes: 'Routine check completed',
        insurance_expiry: '2026-12-31',
        registration_status: 'Active'
      },
      {
        id: 'aircraft-2',
        tail_number: 'N67890',
        model: 'Piper PA-28',
        manufacturer: 'Piper',
        year: 2019,
        status: 'maintenance',
        total_hours: 890,
        maintenance_hours: 110,
        next_inspection: '2026-02-01',
        fuel_level: 45,
        location: 'Maintenance Hangar',
        utilization_rate: 65,
        last_flight: '2026-01-25T14:15:00Z',
        assigned_instructor: 'None',
        maintenance_notes: 'Engine inspection in progress',
        insurance_expiry: '2026-11-30',
        registration_status: 'Active'
      },
      {
        id: 'aircraft-3',
        tail_number: 'N11111',
        model: 'Cessna 172',
        manufacturer: 'Cessna',
        year: 2018,
        status: 'active',
        total_hours: 2100,
        maintenance_hours: 100,
        next_inspection: '2026-03-10',
        fuel_level: 92,
        location: 'Main Base',
        utilization_rate: 82,
        last_flight: '2026-01-28T16:45:00Z',
        assigned_instructor: 'Sarah Williams',
        maintenance_notes: 'All systems operational',
        insurance_expiry: '2026-10-15',
        registration_status: 'Active'
      },
      {
        id: 'aircraft-4',
        tail_number: 'N22222',
        model: 'Beechcraft Bonanza',
        manufacturer: 'Beechcraft',
        year: 2020,
        status: 'grounded',
        total_hours: 650,
        maintenance_hours: 150,
        next_inspection: '2026-02-20',
        fuel_level: 30,
        location: 'Storage Hangar',
        utilization_rate: 45,
        last_flight: '2026-01-20T09:00:00Z',
        assigned_instructor: 'None',
        maintenance_notes: 'Awaiting parts for repair',
        insurance_expiry: '2026-09-30',
        registration_status: 'Suspended'
      },
      {
        id: 'aircraft-5',
        tail_number: 'N33333',
        model: 'Cirrus SR22',
        manufacturer: 'Cirrus',
        year: 2022,
        status: 'inspection',
        total_hours: 420,
        maintenance_hours: 80,
        next_inspection: '2026-01-30',
        fuel_level: 75,
        location: 'Inspection Bay',
        utilization_rate: 71,
        last_flight: '2026-01-27T11:20:00Z',
        assigned_instructor: 'David Chen',
        maintenance_notes: 'Annual inspection in progress',
        insurance_expiry: '2027-01-15',
        registration_status: 'Active'
      },
      {
        id: 'aircraft-6',
        tail_number: 'N44444',
        model: 'Diamond DA40',
        manufacturer: 'Diamond',
        year: 2021,
        status: 'active',
        total_hours: 780,
        maintenance_hours: 70,
        next_inspection: '2026-04-05',
        fuel_level: 88,
        location: 'Satellite Base',
        utilization_rate: 69,
        last_flight: '2026-01-28T13:10:00Z',
        assigned_instructor: 'Emily Rodriguez',
        maintenance_notes: 'Recently serviced',
        insurance_expiry: '2026-12-01',
        registration_status: 'Active'
      }
    ]

    const mockFleetStats: FleetStats = {
      totalAircraft: 6,
      activeAircraft: 3,
      maintenanceAircraft: 2,
      groundedAircraft: 1,
      totalHours: 6090,
      averageUtilization: 68,
      fuelStatus: 69,
      upcomingInspections: 2
    }

    setAircraft(mockAircraft)
    setFleetStats(mockFleetStats)
    setLoading(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'maintenance': return 'bg-yellow-100 text-yellow-800'
      case 'grounded': return 'bg-red-100 text-red-800'
      case 'inspection': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />
      case 'maintenance': return <Wrench className="h-4 w-4" />
      case 'grounded': return <AlertTriangle className="h-4 w-4" />
      case 'inspection': return <Clock className="h-4 w-4" />
      default: return <AlertCircle className="h-4 w-4" />
    }
  }

  const handleEditAircraft = (aircraft: Aircraft) => {
    setEditingAircraft(aircraft)
    setShowEditModal(true)
  }

  const handleSaveAircraft = () => {
    if (editingAircraft) {
      setAircraft(prev => prev.map(a => 
        a.id === editingAircraft.id ? editingAircraft : a
      ))
      setShowEditModal(false)
      setEditingAircraft(null)
    }
  }

  const handleInputChange = (field: keyof Aircraft, value: string | number) => {
    if (editingAircraft) {
      setEditingAircraft({
        ...editingAircraft,
        [field]: value
      })
    }
  }

  const handleActionMenu = (aircraftId: string) => {
    setShowActionMenu(showActionMenu === aircraftId ? null : aircraftId)
  }

  const handleMenuAction = (action: string, aircraft: Aircraft) => {
    setShowActionMenu(null)
    switch (action) {
      case 'edit':
        handleEditAircraft(aircraft)
        break
      case 'view':
        setSelectedAircraft(aircraft)
        break
      case 'schedule':
        setShowScheduleModal(true)
        break
      case 'maintenance':
        // Navigate to maintenance page
        break
      case 'ground':
        // Ground the aircraft
        setAircraft(prev => prev.map(a => 
          a.id === aircraft.id ? { ...a, status: 'grounded' } : a
        ))
        break
    }
  }

  const handleExportFleet = (format: 'csv' | 'excel' | 'pdf') => {
    // In a real application, this would generate and download the file
    // For demo purposes, we'll show a success message
    alert(`Exporting ${filteredAircraft.length} aircraft as ${format.toUpperCase()} format...`)
    
    // Simulate file download
    const data = filteredAircraft.map(a => ({
      'Tail Number': a.tail_number,
      'Model': a.model,
      'Manufacturer': a.manufacturer,
      'Year': a.year,
      'Status': a.status.charAt(0).toUpperCase() + a.status.slice(1),
      'Total Hours': a.total_hours,
      'Maintenance Hours': a.maintenance_hours,
      'Next Inspection': a.next_inspection,
      'Fuel Level (%)': a.fuel_level,
      'Location': a.location,
      'Utilization Rate (%)': a.utilization_rate,
      'Last Flight': a.last_flight,
      'Assigned Instructor': a.assigned_instructor,
      'Registration Status': a.registration_status,
      'Insurance Expiry': a.insurance_expiry
    }))

    console.log('Export Data:', data)
    setShowExportModal(false)
  }

  const filteredAircraft = aircraft.filter(plane => {
    const matchesSearch = plane.tail_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plane.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plane.manufacturer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || plane.status === statusFilter
    return matchesSearch && matchesStatus
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading fleet data...</p>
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
            <Link href="/manager-dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
            <h1 className="text-xl font-semibold text-gray-900">Fleet Management</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setShowScheduleModal(true)}
              className="px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Schedule Maintenance</span>
            </button>
            <Link href="/manager-fuel" className="px-3 py-2 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 transition flex items-center space-x-2">
              <Fuel className="h-4 w-4" />
              <span>Fuel Management</span>
            </Link>
            <button 
              onClick={() => setShowExportModal(true)}
              className="px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Export Report</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Fleet Statistics */}
        {fleetStats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Total Aircraft</span>
                <Plane className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">{fleetStats.totalAircraft}</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Active</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-green-600">{fleetStats.activeAircraft}</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">In Maintenance</span>
                <Wrench className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="text-3xl font-bold text-yellow-600">{fleetStats.maintenanceAircraft}</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Avg Utilization</span>
                <Gauge className="h-5 w-5 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-purple-600">{fleetStats.averageUtilization}%</div>
            </div>
          </div>
        )}

        {/* Filters and Search */}
        <div className="bg-white p-4 rounded-lg shadow-sm border mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search aircraft..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="grounded">Grounded</option>
                  <option value="inspection">Inspection</option>
                </select>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              Showing {filteredAircraft.length} of {aircraft.length} aircraft
            </div>
          </div>
        </div>

        {/* Aircraft Table */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aircraft
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hours
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fuel
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilization
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Next Inspection
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAircraft.map((plane) => (
                  <tr key={plane.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{plane.tail_number}</div>
                        <div className="text-sm text-gray-500">{plane.model}</div>
                        <div className="text-xs text-gray-400">{plane.manufacturer} • {plane.year}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(plane.status)}`}>
                        {getStatusIcon(plane.status)}
                        <span className="ml-1">{plane.status.charAt(0).toUpperCase() + plane.status.slice(1)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{plane.total_hours.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">{plane.maintenance_hours}h to maintenance</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Fuel className="h-4 w-4 text-gray-400 mr-1" />
                        <span className="text-sm text-gray-900">{plane.fuel_level}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {plane.location}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${plane.utilization_rate}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-900">{plane.utilization_rate}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(plane.next_inspection).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedAircraft(plane)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleEditAircraft(plane)}
                          className="text-gray-600 hover:text-gray-900"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleActionMenu(plane.id)}
                          className="text-gray-600 hover:text-gray-900 relative"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Menu Popup */}
        {showActionMenu && (
          <div 
            className="fixed inset-0 z-50" 
            onClick={() => setShowActionMenu(null)}
          >
            <div className="absolute bg-white rounded-lg shadow-lg border border-gray-200 py-2 min-w-[200px] z-50"
                 style={{
                   top: '50%',
                   left: '50%',
                   transform: 'translate(-50%, -50%)'
                 }}
                 onClick={(e) => e.stopPropagation()}
            >
              {filteredAircraft.filter(plane => plane.id === showActionMenu).map(plane => (
                <div key={plane.id}>
                  <button
                    onClick={() => handleMenuAction('view', plane)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <Eye className="h-4 w-4 text-gray-600" />
                    <span>View Details</span>
                  </button>
                  <button
                    onClick={() => handleMenuAction('edit', plane)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <Edit className="h-4 w-4 text-gray-600" />
                    <span>Edit Aircraft</span>
                  </button>
                  <button
                    onClick={() => handleMenuAction('schedule', plane)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <Calendar className="h-4 w-4 text-gray-600" />
                    <span>Schedule Maintenance</span>
                  </button>
                  <div className="border-t border-gray-200 my-1"></div>
                  <button
                    onClick={() => handleMenuAction('maintenance', plane)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <Wrench className="h-4 w-4 text-gray-600" />
                    <span>Maintenance History</span>
                  </button>
                  <button
                    onClick={() => handleMenuAction('ground', plane)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <span className="text-yellow-600">Ground Aircraft</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Aircraft Details Modal */}
        {selectedAircraft && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Aircraft Details</h2>
                <button
                  onClick={() => setSelectedAircraft(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Tail Number</label>
                  <p className="text-gray-900">{selectedAircraft.tail_number}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Model</label>
                  <p className="text-gray-900">{selectedAircraft.model}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Manufacturer</label>
                  <p className="text-gray-900">{selectedAircraft.manufacturer}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Year</label>
                  <p className="text-gray-900">{selectedAircraft.year}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedAircraft.status)}`}>
                    {getStatusIcon(selectedAircraft.status)}
                    <span className="ml-1">{selectedAircraft.status.charAt(0).toUpperCase() + selectedAircraft.status.slice(1)}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Location</label>
                  <p className="text-gray-900">{selectedAircraft.location}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Total Hours</label>
                  <p className="text-gray-900">{selectedAircraft.total_hours.toLocaleString()}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Maintenance Hours</label>
                  <p className="text-gray-900">{selectedAircraft.maintenance_hours}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Fuel Level</label>
                  <p className="text-gray-900">{selectedAircraft.fuel_level}%</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Utilization Rate</label>
                  <p className="text-gray-900">{selectedAircraft.utilization_rate}%</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Assigned Instructor</label>
                  <p className="text-gray-900">{selectedAircraft.assigned_instructor}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Registration Status</label>
                  <p className="text-gray-900">{selectedAircraft.registration_status}</p>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Maintenance Notes</label>
                  <p className="text-gray-900">{selectedAircraft.maintenance_notes}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Next Inspection</label>
                  <p className="text-gray-900">{new Date(selectedAircraft.next_inspection).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Insurance Expiry</label>
                  <p className="text-gray-900">{new Date(selectedAircraft.insurance_expiry).toLocaleDateString()}</p>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Last Flight</label>
                  <p className="text-gray-900">{new Date(selectedAircraft.last_flight).toLocaleString()}</p>
                </div>
              </div>
              
              <div className="flex justify-end space-x-2 mt-6">
                <button
                  onClick={() => setSelectedAircraft(null)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900"
                >
                  Close
                </button>
                <button 
                  onClick={() => handleEditAircraft(selectedAircraft)}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  Edit Aircraft
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Schedule Maintenance Modal */}
        {showScheduleModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Schedule Maintenance</h2>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">How to Schedule Maintenance</h3>
                  <div className="space-y-2 text-sm text-blue-800">
                    <p>• Select the aircraft that needs maintenance</p>
                    <p>• Choose the type of maintenance required</p>
                    <p>• Set the preferred date and time</p>
                    <p>• Assign maintenance personnel</p>
                    <p>• Add any special notes or requirements</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Maintenance Options</h3>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex items-center space-x-2">
                      <Wrench className="h-4 w-4 text-yellow-600" />
                      <span><strong>Routine Maintenance:</strong> Oil change, inspection</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <span><strong>Unscheduled Repair:</strong> Immediate attention needed</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-blue-600" />
                      <span><strong>Annual Inspection:</strong> Comprehensive yearly check</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-purple-600" />
                      <span><strong>TBO Overhaul:</strong> Time-between-overhaul service</span>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-semibold text-yellow-900 mb-2">Important Notes</h3>
                  <div className="space-y-1 text-sm text-yellow-800">
                    <p>• Schedule maintenance at least 48 hours in advance</p>
                    <p>• Ensure aircraft is grounded during maintenance</p>
                    <p>• Update aircraft status to "maintenance" during service</p>
                    <p>• Document all maintenance activities</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-2 mt-6">
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900"
                >
                  Cancel
                </button>
                <Link 
                  href="/manager-maintenance"
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                  onClick={() => setShowScheduleModal(false)}
                >
                  Go to Maintenance Scheduling
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Edit Aircraft Modal */}
        {showEditModal && editingAircraft && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Edit Aircraft</h2>
                <button
                  onClick={() => {
                    setShowEditModal(false)
                    setEditingAircraft(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Basic Information</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tail Number</label>
                    <input
                      type="text"
                      value={editingAircraft.tail_number}
                      onChange={(e) => handleInputChange('tail_number', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
                    <input
                      type="text"
                      value={editingAircraft.model}
                      onChange={(e) => handleInputChange('model', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Manufacturer</label>
                    <input
                      type="text"
                      value={editingAircraft.manufacturer}
                      onChange={(e) => handleInputChange('manufacturer', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                    <input
                      type="number"
                      value={editingAircraft.year}
                      onChange={(e) => handleInputChange('year', parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={editingAircraft.status}
                      onChange={(e) => handleInputChange('status', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="active">Active</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="grounded">Grounded</option>
                      <option value="inspection">Inspection</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                      type="text"
                      value={editingAircraft.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Performance & Maintenance */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Performance & Maintenance</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Total Hours</label>
                    <input
                      type="number"
                      value={editingAircraft.total_hours}
                      onChange={(e) => handleInputChange('total_hours', parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Maintenance Hours</label>
                    <input
                      type="number"
                      value={editingAircraft.maintenance_hours}
                      onChange={(e) => handleInputChange('maintenance_hours', parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Next Inspection</label>
                    <input
                      type="date"
                      value={editingAircraft.next_inspection}
                      onChange={(e) => handleInputChange('next_inspection', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fuel Level (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={editingAircraft.fuel_level}
                      onChange={(e) => handleInputChange('fuel_level', parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Utilization Rate (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={editingAircraft.utilization_rate}
                      onChange={(e) => handleInputChange('utilization_rate', parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Insurance Expiry</label>
                    <input
                      type="date"
                      value={editingAircraft.insurance_expiry}
                      onChange={(e) => handleInputChange('insurance_expiry', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="mt-6 space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Additional Information</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Instructor</label>
                    <input
                      type="text"
                      value={editingAircraft.assigned_instructor}
                      onChange={(e) => handleInputChange('assigned_instructor', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Registration Status</label>
                    <select
                      value={editingAircraft.registration_status}
                      onChange={(e) => handleInputChange('registration_status', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Expired">Expired</option>
                      <option value="Suspended">Suspended</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Maintenance Notes</label>
                  <textarea
                    value={editingAircraft.maintenance_notes}
                    onChange={(e) => handleInputChange('maintenance_notes', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
                <button
                  onClick={() => {
                    setShowEditModal(false)
                    setEditingAircraft(null)
                  }}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveAircraft}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Export Modal */}
        {showExportModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Export Fleet Data</h2>
                <button
                  onClick={() => setShowExportModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Export Summary</h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><strong>Total Aircraft:</strong> {filteredAircraft.length}</p>
                    <p><strong>Active Aircraft:</strong> {filteredAircraft.filter(a => a.status === 'active').length}</p>
                    <p><strong>Maintenance Aircraft:</strong> {filteredAircraft.filter(a => a.status === 'maintenance').length}</p>
                    <p><strong>Grounded Aircraft:</strong> {filteredAircraft.filter(a => a.status === 'grounded').length}</p>
                    <p><strong>Total Flight Hours:</strong> {filteredAircraft.reduce((sum, a) => sum + a.total_hours, 0).toLocaleString()}</p>
                    <p><strong>Average Utilization:</strong> {Math.round(filteredAircraft.reduce((sum, a) => sum + a.utilization_rate, 0) / filteredAircraft.length)}%</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Select Export Format</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleExportFleet('csv')}
                      className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center space-x-2"
                    >
                      <Download className="h-4 w-4" />
                      <span>Export as CSV</span>
                    </button>
                    
                    <button
                      onClick={() => handleExportFleet('excel')}
                      className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center space-x-2"
                    >
                      <Download className="h-4 w-4" />
                      <span>Export as Excel</span>
                    </button>
                    
                    <button
                      onClick={() => handleExportFleet('pdf')}
                      className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center space-x-2"
                    >
                      <Download className="h-4 w-4" />
                      <span>Export as PDF</span>
                    </button>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <p className="font-medium">Export Information:</p>
                      <p>The exported file will include all aircraft data including tail numbers, models, maintenance status, flight hours, fuel levels, and assigned instructors based on current filters.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setShowExportModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900"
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
