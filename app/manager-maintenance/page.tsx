'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft,
  Plus,
  Calendar,
  Clock,
  Wrench,
  AlertTriangle,
  CheckCircle,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  User,
  Plane,
  FileText,
  Save,
  X
} from 'lucide-react'

interface MaintenanceSchedule {
  id: string
  aircraft_id: string
  aircraft_tail_number: string
  aircraft_model: string
  maintenance_type: 'routine' | 'unscheduled' | 'annual' | 'tbo' | 'inspection'
  scheduled_date: string
  scheduled_time: string
  estimated_duration: number
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
  assigned_mechanic: string
  description: string
  parts_needed: string[]
  estimated_cost: number
  hangar_required: boolean
  created_date: string
  last_updated: string
}

interface Aircraft {
  id: string
  tail_number: string
  model: string
  status: string
  maintenance_hours: number
}

interface Mechanic {
  id: string
  name: string
  specialization: string
  availability: string
}

export default function ManagerMaintenance() {
  const [maintenanceSchedules, setMaintenanceSchedules] = useState<MaintenanceSchedule[]>([])
  const [aircraft, setAircraft] = useState<Aircraft[]>([])
  const [mechanics, setMechanics] = useState<Mechanic[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [selectedSchedule, setSelectedSchedule] = useState<MaintenanceSchedule | null>(null)

  const [newMaintenance, setNewMaintenance] = useState({
    aircraft_id: '',
    maintenance_type: 'routine' as const,
    scheduled_date: '',
    scheduled_time: '',
    estimated_duration: 2,
    priority: 'medium' as const,
    assigned_mechanic: '',
    description: '',
    parts_needed: '',
    estimated_cost: 0,
    hangar_required: false
  })

  useEffect(() => {
    fetchMaintenanceData()
  }, [])

  const fetchMaintenanceData = async () => {
    // Mock data for demo
    const mockMaintenance: MaintenanceSchedule[] = [
      {
        id: 'maint-1',
        aircraft_id: 'aircraft-1',
        aircraft_tail_number: 'N12345',
        aircraft_model: 'Cessna 172S',
        maintenance_type: 'routine',
        scheduled_date: '2026-01-30',
        scheduled_time: '09:00',
        estimated_duration: 3,
        priority: 'medium',
        status: 'scheduled',
        assigned_mechanic: 'John Smith',
        description: 'Routine oil change and 100-hour inspection',
        parts_needed: ['Oil filter', 'Engine oil', 'Spark plugs'],
        estimated_cost: 450,
        hangar_required: true,
        created_date: '2026-01-25T10:00:00Z',
        last_updated: '2026-01-25T10:00:00Z'
      },
      {
        id: 'maint-2',
        aircraft_id: 'aircraft-2',
        aircraft_tail_number: 'N67890',
        aircraft_model: 'Piper PA-28',
        maintenance_type: 'unscheduled',
        scheduled_date: '2026-01-29',
        scheduled_time: '14:00',
        estimated_duration: 4,
        priority: 'high',
        status: 'in_progress',
        assigned_mechanic: 'Mike Johnson',
        description: 'Engine troubleshooting - rough idle issue',
        parts_needed: ['Fuel injectors', 'Gasket kit'],
        estimated_cost: 1200,
        hangar_required: true,
        created_date: '2026-01-27T15:30:00Z',
        last_updated: '2026-01-28T09:15:00Z'
      },
      {
        id: 'maint-3',
        aircraft_id: 'aircraft-3',
        aircraft_tail_number: 'N11111',
        aircraft_model: 'Cessna 172',
        maintenance_type: 'annual',
        scheduled_date: '2026-02-15',
        scheduled_time: '08:00',
        estimated_duration: 8,
        priority: 'medium',
        status: 'scheduled',
        assigned_mechanic: 'Sarah Williams',
        description: 'Annual inspection and comprehensive systems check',
        parts_needed: ['Inspection kit', 'Lubricants', 'Filters'],
        estimated_cost: 2500,
        hangar_required: true,
        created_date: '2026-01-20T11:00:00Z',
        last_updated: '2026-01-20T11:00:00Z'
      }
    ]

    const mockAircraft: Aircraft[] = [
      { id: 'aircraft-1', tail_number: 'N12345', model: 'Cessna 172S', status: 'active', maintenance_hours: 50 },
      { id: 'aircraft-2', tail_number: 'N67890', model: 'Piper PA-28', status: 'maintenance', maintenance_hours: 110 },
      { id: 'aircraft-3', tail_number: 'N11111', model: 'Cessna 172', status: 'active', maintenance_hours: 100 },
      { id: 'aircraft-4', tail_number: 'N22222', model: 'Beechcraft Bonanza', status: 'grounded', maintenance_hours: 150 },
      { id: 'aircraft-5', tail_number: 'N33333', model: 'Cirrus SR22', status: 'inspection', maintenance_hours: 80 },
      { id: 'aircraft-6', tail_number: 'N44444', model: 'Diamond DA40', status: 'active', maintenance_hours: 70 }
    ]

    const mockMechanics: Mechanic[] = [
      { id: 'mech-1', name: 'John Smith', specialization: 'Engine', availability: 'Available' },
      { id: 'mech-2', name: 'Mike Johnson', specialization: 'Airframe', availability: 'Busy' },
      { id: 'mech-3', name: 'Sarah Williams', specialization: 'Avionics', availability: 'Available' },
      { id: 'mech-4', name: 'David Chen', specialization: 'Engine', availability: 'Available' }
    ]

    setMaintenanceSchedules(mockMaintenance)
    setAircraft(mockAircraft)
    setMechanics(mockMechanics)
    setLoading(false)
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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-gray-100 text-gray-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'critical': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getMaintenanceTypeIcon = (type: string) => {
    switch (type) {
      case 'routine': return <Wrench className="h-4 w-4" />
      case 'unscheduled': return <AlertTriangle className="h-4 w-4" />
      case 'annual': return <Calendar className="h-4 w-4" />
      case 'tbo': return <Clock className="h-4 w-4" />
      case 'inspection': return <Eye className="h-4 w-4" />
      default: return <Wrench className="h-4 w-4" />
    }
  }

  const handleCreateMaintenance = () => {
    const selectedAircraft = aircraft.find(a => a.id === newMaintenance.aircraft_id)
    if (!selectedAircraft) return

    const maintenance: MaintenanceSchedule = {
      id: `maint-${Date.now()}`,
      aircraft_id: newMaintenance.aircraft_id,
      aircraft_tail_number: selectedAircraft.tail_number,
      aircraft_model: selectedAircraft.model,
      maintenance_type: newMaintenance.maintenance_type,
      scheduled_date: newMaintenance.scheduled_date,
      scheduled_time: newMaintenance.scheduled_time,
      estimated_duration: newMaintenance.estimated_duration,
      priority: newMaintenance.priority,
      status: 'scheduled',
      assigned_mechanic: newMaintenance.assigned_mechanic,
      description: newMaintenance.description,
      parts_needed: newMaintenance.parts_needed.split(',').map(p => p.trim()).filter(p => p),
      estimated_cost: newMaintenance.estimated_cost,
      hangar_required: newMaintenance.hangar_required,
      created_date: new Date().toISOString(),
      last_updated: new Date().toISOString()
    }

    setMaintenanceSchedules([...maintenanceSchedules, maintenance])
    setShowAddModal(false)
    setNewMaintenance({
      aircraft_id: '',
      maintenance_type: 'routine',
      scheduled_date: '',
      scheduled_time: '',
      estimated_duration: 2,
      priority: 'medium',
      assigned_mechanic: '',
      description: '',
      parts_needed: '',
      estimated_cost: 0,
      hangar_required: false
    })
  }

  const filteredSchedules = maintenanceSchedules.filter(schedule => {
    const matchesSearch = schedule.aircraft_tail_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         schedule.assigned_mechanic.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         schedule.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || schedule.status === statusFilter
    const matchesPriority = priorityFilter === 'all' || schedule.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading maintenance schedules...</p>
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
            <Link href="/manager-fleet" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Fleet
            </Link>
            <h1 className="text-xl font-semibold text-gray-900">Maintenance Scheduling</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Schedule Maintenance</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Scheduled</span>
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-blue-600">
              {maintenanceSchedules.filter(s => s.status === 'scheduled').length}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">In Progress</span>
              <Wrench className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="text-3xl font-bold text-yellow-600">
              {maintenanceSchedules.filter(s => s.status === 'in_progress').length}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Completed</span>
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-green-600">
              {maintenanceSchedules.filter(s => s.status === 'completed').length}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">High Priority</span>
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <div className="text-3xl font-bold text-red-600">
              {maintenanceSchedules.filter(s => s.priority === 'high' || s.priority === 'critical').length}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow-sm border mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search maintenance..."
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
                  <option value="scheduled">Scheduled</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              Showing {filteredSchedules.length} of {maintenanceSchedules.length} schedules
            </div>
          </div>
        </div>

        {/* Maintenance Table */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aircraft
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Scheduled
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mechanic
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cost
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredSchedules.map((schedule) => (
                  <tr key={schedule.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{schedule.aircraft_tail_number}</div>
                        <div className="text-sm text-gray-500">{schedule.aircraft_model}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getMaintenanceTypeIcon(schedule.maintenance_type)}
                        <span className="ml-2 text-sm text-gray-900 capitalize">{schedule.maintenance_type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{new Date(schedule.scheduled_date).toLocaleDateString()}</div>
                      <div className="text-xs text-gray-500">{schedule.scheduled_time}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {schedule.estimated_duration}h
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(schedule.priority)}`}>
                        {schedule.priority.toUpperCase()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(schedule.status)}`}>
                        {schedule.status.replace('_', ' ').toUpperCase()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {schedule.assigned_mechanic}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${schedule.estimated_cost.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedSchedule(schedule)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Maintenance Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Schedule New Maintenance</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Aircraft *</label>
                  <select
                    value={newMaintenance.aircraft_id}
                    onChange={(e) => setNewMaintenance({...newMaintenance, aircraft_id: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Aircraft</option>
                    {aircraft.map(plane => (
                      <option key={plane.id} value={plane.id}>
                        {plane.tail_number} - {plane.model}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Maintenance Type *</label>
                  <select
                    value={newMaintenance.maintenance_type}
                    onChange={(e) => setNewMaintenance({...newMaintenance, maintenance_type: e.target.value as any})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="routine">Routine Maintenance</option>
                    <option value="unscheduled">Unscheduled Repair</option>
                    <option value="annual">Annual Inspection</option>
                    <option value="tbo">TBO Overhaul</option>
                    <option value="inspection">Special Inspection</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                  <input
                    type="date"
                    value={newMaintenance.scheduled_date}
                    onChange={(e) => setNewMaintenance({...newMaintenance, scheduled_date: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                  <input
                    type="time"
                    value={newMaintenance.scheduled_time}
                    onChange={(e) => setNewMaintenance({...newMaintenance, scheduled_time: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Duration (hours) *</label>
                  <input
                    type="number"
                    min="1"
                    max="24"
                    value={newMaintenance.estimated_duration}
                    onChange={(e) => setNewMaintenance({...newMaintenance, estimated_duration: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority *</label>
                  <select
                    value={newMaintenance.priority}
                    onChange={(e) => setNewMaintenance({...newMaintenance, priority: e.target.value as any})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Mechanic *</label>
                  <select
                    value={newMaintenance.assigned_mechanic}
                    onChange={(e) => setNewMaintenance({...newMaintenance, assigned_mechanic: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Mechanic</option>
                    {mechanics.map(mechanic => (
                      <option key={mechanic.id} value={mechanic.name}>
                        {mechanic.name} - {mechanic.specialization}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Cost ($) *</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={newMaintenance.estimated_cost}
                    onChange={(e) => setNewMaintenance({...newMaintenance, estimated_cost: parseFloat(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea
                    value={newMaintenance.description}
                    onChange={(e) => setNewMaintenance({...newMaintenance, description: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe the maintenance work required..."
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Parts Needed (comma-separated)</label>
                  <input
                    type="text"
                    value={newMaintenance.parts_needed}
                    onChange={(e) => setNewMaintenance({...newMaintenance, parts_needed: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Oil filter, Engine oil, Spark plugs..."
                  />
                </div>

                <div className="col-span-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={newMaintenance.hangar_required}
                      onChange={(e) => setNewMaintenance({...newMaintenance, hangar_required: e.target.checked})}
                      className="mr-2"
                    />
                    <span className="text-sm font-medium text-gray-700">Hangar Required</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end space-x-2 mt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateMaintenance}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>Schedule Maintenance</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* View Details Modal */}
        {selectedSchedule && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Maintenance Details</h2>
                <button
                  onClick={() => setSelectedSchedule(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Aircraft</label>
                  <p className="text-gray-900">{selectedSchedule.aircraft_tail_number} - {selectedSchedule.aircraft_model}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Maintenance Type</label>
                  <div className="flex items-center">
                    {getMaintenanceTypeIcon(selectedSchedule.maintenance_type)}
                    <span className="ml-2 capitalize">{selectedSchedule.maintenance_type}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Scheduled Date</label>
                  <p className="text-gray-900">{new Date(selectedSchedule.scheduled_date).toLocaleDateString()} at {selectedSchedule.scheduled_time}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Duration</label>
                  <p className="text-gray-900">{selectedSchedule.estimated_duration} hours</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Priority</label>
                  <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(selectedSchedule.priority)}`}>
                    {selectedSchedule.priority.toUpperCase()}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedSchedule.status)}`}>
                    {selectedSchedule.status.replace('_', ' ').toUpperCase()}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Assigned Mechanic</label>
                  <p className="text-gray-900">{selectedSchedule.assigned_mechanic}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Estimated Cost</label>
                  <p className="text-gray-900">${selectedSchedule.estimated_cost.toLocaleString()}</p>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <p className="text-gray-900">{selectedSchedule.description}</p>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Parts Needed</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedSchedule.parts_needed.map((part, index) => (
                      <span key={index} className="bg-gray-100 px-2 py-1 rounded text-sm">
                        {part}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Hangar Required</label>
                  <p className="text-gray-900">{selectedSchedule.hangar_required ? 'Yes' : 'No'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Created</label>
                  <p className="text-gray-900">{new Date(selectedSchedule.created_date).toLocaleString()}</p>
                </div>
              </div>

              <div className="flex justify-end space-x-2 mt-6">
                <button
                  onClick={() => setSelectedSchedule(null)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                  Edit Maintenance
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
