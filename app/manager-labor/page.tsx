'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Users, Clock, DollarSign, Search, Plus, Eye, Edit, Calendar, BarChart3, Settings } from 'lucide-react'

interface TeamMember {
  id: string
  first_name: string
  last_name: string
  team: 'instructors' | 'maintenance' | 'front_desk' | 'admin' | 'ground_crew'
  role: string
  hourly_rate: number
  status: 'active' | 'on_leave' | 'inactive'
  hire_date: string
  skills: string[]
}

interface TimeEntry {
  id: string
  team_member_id: string
  team_member_name: string
  date: string
  hours_worked: number
  total_pay: number
  task_description: string
}

interface LaborCost {
  team: string
  total_hours: number
  total_cost: number
  member_count: number
  avg_hourly_rate: number
}

export default function ManagerLabor() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([])
  const [laborCosts, setLaborCosts] = useState<LaborCost[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'team_members' | 'time_tracking' | 'costs'>('overview')
  
  // Popup states
  const [showAddMemberPopup, setShowAddMemberPopup] = useState(false)
  const [showViewMemberPopup, setShowViewMemberPopup] = useState(false)
  const [showEditMemberPopup, setShowEditMemberPopup] = useState(false)
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)
  const [showAddTimeEntryPopup, setShowAddTimeEntryPopup] = useState(false)
  
  const [addMemberFormData, setAddMemberFormData] = useState({
    first_name: '',
    last_name: '',
    team: 'instructors' as TeamMember['team'],
    role: '',
    hourly_rate: '',
    status: 'active' as TeamMember['status'],
    hire_date: '',
    skills: [] as string[]
  })
  
  const [editMemberFormData, setEditMemberFormData] = useState({
    first_name: '',
    last_name: '',
    team: 'instructors' as TeamMember['team'],
    role: '',
    hourly_rate: '',
    status: 'active' as TeamMember['status'],
    hire_date: '',
    skills: [] as string[]
  })
  
  const [addTimeEntryFormData, setAddTimeEntryFormData] = useState({
    team_member_id: '',
    team_member_name: '',
    date: '',
    hours_worked: '',
    task_description: ''
  })

  useEffect(() => {
    fetchLaborData()
  }, [])

  const fetchLaborData = async () => {
    const mockTeamMembers: TeamMember[] = [
      {
        id: 'member-1',
        first_name: 'Michael',
        last_name: 'Johnson',
        team: 'instructors',
        role: 'Senior Flight Instructor',
        hourly_rate: 65.00,
        status: 'active',
        hire_date: '2022-03-15',
        skills: ['CFI', 'CFII', 'MEI']
      },
      {
        id: 'member-2',
        first_name: 'John',
        last_name: 'Smith',
        team: 'maintenance',
        role: 'A&P Mechanic',
        hourly_rate: 45.00,
        status: 'active',
        hire_date: '2021-09-10',
        skills: ['A&P License', 'Engine Overhaul']
      },
      {
        id: 'member-3',
        first_name: 'Emily',
        last_name: 'Davis',
        team: 'front_desk',
        role: 'Front Desk Manager',
        hourly_rate: 22.00,
        status: 'active',
        hire_date: '2022-11-15',
        skills: ['Customer Service', 'Scheduling']
      },
      {
        id: 'member-4',
        first_name: 'David',
        last_name: 'Chen',
        team: 'ground_crew',
        role: 'Line Service Technician',
        hourly_rate: 18.00,
        status: 'active',
        hire_date: '2023-02-01',
        skills: ['Aircraft Marshalling', 'Fueling']
      },
      {
        id: 'member-5',
        first_name: 'Lisa',
        last_name: 'Brown',
        team: 'admin',
        role: 'Operations Manager',
        hourly_rate: 35.00,
        status: 'active',
        hire_date: '2021-05-20',
        skills: ['Operations Management', 'Team Leadership']
      }
    ]

    const mockTimeEntries: TimeEntry[] = [
      {
        id: 'entry-1',
        team_member_id: 'member-1',
        team_member_name: 'Michael Johnson',
        date: '2026-01-28',
        hours_worked: 10.5,
        total_pay: 812.50,
        task_description: 'Flight instruction - 6 students'
      },
      {
        id: 'entry-2',
        team_member_id: 'member-2',
        team_member_name: 'John Smith',
        date: '2026-01-28',
        hours_worked: 9.5,
        total_pay: 427.50,
        task_description: 'Routine maintenance - Cessna 172'
      }
    ]

    const mockLaborCosts: LaborCost[] = [
      {
        team: 'instructors',
        total_hours: 186,
        total_cost: 10450.00,
        member_count: 8,
        avg_hourly_rate: 56.25
      },
      {
        team: 'maintenance',
        total_hours: 160,
        total_cost: 7200.00,
        member_count: 4,
        avg_hourly_rate: 45.00
      },
      {
        team: 'front_desk',
        total_hours: 88,
        total_cost: 1936.00,
        member_count: 3,
        avg_hourly_rate: 22.00
      },
      {
        team: 'ground_crew',
        total_hours: 72,
        total_cost: 1296.00,
        member_count: 4,
        avg_hourly_rate: 18.00
      },
      {
        team: 'admin',
        total_hours: 35,
        total_cost: 1225.00,
        member_count: 1,
        avg_hourly_rate: 35.00
      }
    ]

    setTeamMembers(mockTeamMembers)
    setTimeEntries(mockTimeEntries)
    setLaborCosts(mockLaborCosts)
    setLoading(false)
  }

  const getTeamColor = (team: string) => {
    switch (team) {
      case 'instructors':
        return 'bg-blue-100 text-blue-800'
      case 'maintenance':
        return 'bg-green-100 text-green-800'
      case 'front_desk':
        return 'bg-purple-100 text-purple-800'
      case 'admin':
        return 'bg-orange-100 text-orange-800'
      case 'ground_crew':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'on_leave':
        return 'bg-yellow-100 text-yellow-800'
      case 'inactive':
        return 'bg-gray-100 text-gray-800'
      case 'suspended':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const totalTeamMembers = teamMembers.length
  const totalHoursToday = timeEntries.reduce((sum, entry) => sum + entry.hours_worked, 0)
  const totalCostToday = timeEntries.reduce((sum, entry) => sum + entry.total_pay, 0)
  const avgHourlyRate = totalHoursToday > 0 ? totalCostToday / totalHoursToday : 0
  
  // Handler functions
  const handleAddMember = () => {
    const today = new Date().toISOString().split('T')[0]
    setAddMemberFormData({
      first_name: '',
      last_name: '',
      team: 'instructors',
      role: '',
      hourly_rate: '',
      status: 'active',
      hire_date: today,
      skills: []
    })
    setShowAddMemberPopup(true)
  }
  
  const handleConfirmAddMember = () => {
    const newMember: TeamMember = {
      id: `member-${Date.now()}`,
      first_name: addMemberFormData.first_name,
      last_name: addMemberFormData.last_name,
      team: addMemberFormData.team,
      role: addMemberFormData.role,
      hourly_rate: parseFloat(addMemberFormData.hourly_rate) || 0,
      status: addMemberFormData.status,
      hire_date: addMemberFormData.hire_date,
      skills: addMemberFormData.skills
    }
    
    setTeamMembers(prev => [...prev, newMember])
    setShowAddMemberPopup(false)
    
    setAddMemberFormData({
      first_name: '',
      last_name: '',
      team: 'instructors',
      role: '',
      hourly_rate: '',
      status: 'active',
      hire_date: '',
      skills: []
    })
  }
  
  const handleViewMember = (member: TeamMember) => {
    setSelectedMember(member)
    setShowViewMemberPopup(true)
  }
  
  const handleEditMember = (member: TeamMember) => {
    setSelectedMember(member)
    setEditMemberFormData({
      first_name: member.first_name,
      last_name: member.last_name,
      team: member.team,
      role: member.role,
      hourly_rate: member.hourly_rate.toString(),
      status: member.status,
      hire_date: member.hire_date,
      skills: member.skills
    })
    setShowEditMemberPopup(true)
  }
  
  const handleSaveEditMember = () => {
    if (selectedMember) {
      setTeamMembers(prev => prev.map(member => 
        member.id === selectedMember.id 
          ? { 
              ...member, 
              first_name: editMemberFormData.first_name,
              last_name: editMemberFormData.last_name,
              team: editMemberFormData.team,
              role: editMemberFormData.role,
              hourly_rate: parseFloat(editMemberFormData.hourly_rate) || member.hourly_rate,
              status: editMemberFormData.status,
              hire_date: editMemberFormData.hire_date,
              skills: editMemberFormData.skills
            }
          : member
      ))
      setShowEditMemberPopup(false)
      setSelectedMember(null)
    }
  }
  
  const handleAddTimeEntry = () => {
    const today = new Date().toISOString().split('T')[0]
    setAddTimeEntryFormData({
      team_member_id: '',
      team_member_name: '',
      date: today,
      hours_worked: '',
      task_description: ''
    })
    setShowAddTimeEntryPopup(true)
  }
  
  const handleConfirmAddTimeEntry = () => {
    const selectedTeamMember = teamMembers.find(member => member.id === addTimeEntryFormData.team_member_id)
    if (!selectedTeamMember) return
    
    const hoursWorked = parseFloat(addTimeEntryFormData.hours_worked) || 0
    const totalPay = hoursWorked * selectedTeamMember.hourly_rate
    
    const newTimeEntry: TimeEntry = {
      id: `entry-${Date.now()}`,
      team_member_id: addTimeEntryFormData.team_member_id,
      team_member_name: addTimeEntryFormData.team_member_name,
      date: addTimeEntryFormData.date,
      hours_worked: hoursWorked,
      total_pay: totalPay,
      task_description: addTimeEntryFormData.task_description
    }
    
    setTimeEntries(prev => [newTimeEntry, ...prev])
    setShowAddTimeEntryPopup(false)
    
    setAddTimeEntryFormData({
      team_member_id: '',
      team_member_name: '',
      date: '',
      hours_worked: '',
      task_description: ''
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading labor data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center space-x-4">
              <Link href="/manager-dashboard" className="text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <h1 className="text-xl font-bold text-gray-900">Team Labor Management</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Labor Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Team Members</span>
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-blue-600">{totalTeamMembers}</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Today's Hours</span>
              <Clock className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-green-600">{totalHoursToday}</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Today's Cost</span>
              <DollarSign className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="text-2xl font-bold text-yellow-600">${totalCostToday.toFixed(2)}</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Avg Hourly Rate</span>
              <BarChart3 className="h-5 w-5 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-purple-600">${avgHourlyRate.toFixed(2)}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-4 w-4" />
                <span>Overview</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('team_members')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'team_members'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>Team Members</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('time_tracking')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'time_tracking'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>Time Tracking</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('costs')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'costs'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4" />
                <span>Labor Costs</span>
              </div>
            </button>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {laborCosts.map((cost) => (
                <div key={cost.team} className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 capitalize">{cost.team.replace('_', ' ')}</h3>
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getTeamColor(cost.team)}`}>
                      {cost.member_count} Members
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Hours</span>
                      <span className="text-sm font-medium text-gray-900">{cost.total_hours}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Cost</span>
                      <span className="text-sm font-medium text-gray-900">${cost.total_cost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Avg Rate</span>
                      <span className="text-sm font-medium text-gray-900">${cost.avg_hourly_rate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Team Members Tab */}
        {activeTab === 'team_members' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Team Members</h2>
              <button 
                onClick={handleAddMember}
                className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Member</span>
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member) => (
                <div key={member.id} className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {member.first_name} {member.last_name}
                      </h3>
                      <p className="text-sm text-gray-500">{member.role}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTeamColor(member.team)}`}>
                        {member.team.replace('_', ' ').toUpperCase()}
                      </div>
                      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                        {member.status.replace('_', ' ').toUpperCase()}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Hourly Rate:</span>
                      <span className="text-gray-900">${member.hourly_rate.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Hire Date:</span>
                      <span className="text-gray-900">{new Date(member.hire_date).toLocaleDateString()}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Skills:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {member.skills.map((skill, index) => (
                          <span key={index} className="bg-gray-100 px-2 py-1 rounded text-xs">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 mt-4">
                    <button 
                      onClick={() => handleViewMember(member)}
                      className="text-blue-600 hover:text-blue-900 transition-colors"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => handleEditMember(member)}
                      className="text-gray-600 hover:text-gray-900 transition-colors"
                      title="Edit Member"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Time Tracking Tab */}
        {activeTab === 'time_tracking' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Time Tracking</h2>
              <button 
                onClick={handleAddTimeEntry}
                className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Time Entry</span>
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Member</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Hours</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Pay</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Task</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {timeEntries.map((entry) => (
                      <tr key={entry.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {new Date(entry.date).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {entry.team_member_name}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {entry.hours_worked}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                          ${entry.total_pay.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {entry.task_description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Costs Tab */}
        {activeTab === 'costs' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900">Labor Costs Analysis</h2>
            
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Team</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Members</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Total Hours</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Total Cost</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase">Avg Rate</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {laborCosts.map((cost) => (
                      <tr key={cost.team} className="hover:bg-gray-50">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTeamColor(cost.team)}`}>
                            {cost.team.replace('_', ' ').toUpperCase()}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {cost.member_count}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {cost.total_hours}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                          ${cost.total_cost.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          ${cost.avg_hourly_rate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Member Popup */}
      {showAddMemberPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Add Team Member</h3>
                <button
                  onClick={() => {
                    setShowAddMemberPopup(false)
                    setAddMemberFormData({
                      first_name: '',
                      last_name: '',
                      team: 'instructors',
                      role: '',
                      hourly_rate: '',
                      status: 'active',
                      hire_date: '',
                      skills: []
                    })
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={addMemberFormData.first_name}
                      onChange={(e) => setAddMemberFormData(prev => ({ ...prev, first_name: e.target.value }))}
                      placeholder="Enter first name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={addMemberFormData.last_name}
                      onChange={(e) => setAddMemberFormData(prev => ({ ...prev, last_name: e.target.value }))}
                      placeholder="Enter last name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Team <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={addMemberFormData.team}
                      onChange={(e) => setAddMemberFormData(prev => ({ ...prev, team: e.target.value as TeamMember['team'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="instructors">Instructors</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="front_desk">Front Desk</option>
                      <option value="admin">Admin</option>
                      <option value="ground_crew">Ground Crew</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={addMemberFormData.role}
                      onChange={(e) => setAddMemberFormData(prev => ({ ...prev, role: e.target.value }))}
                      placeholder="Enter job role"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Hourly Rate <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={addMemberFormData.hourly_rate}
                      onChange={(e) => setAddMemberFormData(prev => ({ ...prev, hourly_rate: e.target.value }))}
                      placeholder="25.00"
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={addMemberFormData.status}
                      onChange={(e) => setAddMemberFormData(prev => ({ ...prev, status: e.target.value as TeamMember['status'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="active">Active</option>
                      <option value="on_leave">On Leave</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hire Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={addMemberFormData.hire_date}
                    onChange={(e) => setAddMemberFormData(prev => ({ ...prev, hire_date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Skills (comma separated)
                  </label>
                  <input
                    type="text"
                    value={addMemberFormData.skills.join(', ')}
                    onChange={(e) => setAddMemberFormData(prev => ({ 
                      ...prev, 
                      skills: e.target.value.split(',').map(skill => skill.trim()).filter(skill => skill.length > 0)
                    }))}
                    placeholder="e.g., CFI, CFII, MEI"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowAddMemberPopup(false)
                    setAddMemberFormData({
                      first_name: '',
                      last_name: '',
                      team: 'instructors',
                      role: '',
                      hourly_rate: '',
                      status: 'active',
                      hire_date: '',
                      skills: []
                    })
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmAddMember}
                  disabled={!addMemberFormData.first_name || !addMemberFormData.last_name || !addMemberFormData.role || !addMemberFormData.hourly_rate || !addMemberFormData.hire_date}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Add Member
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Member Popup */}
      {showViewMemberPopup && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Team Member Details</h3>
                <button
                  onClick={() => {
                    setShowViewMemberPopup(false)
                    setSelectedMember(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-semibold text-gray-900">
                      {selectedMember.first_name} {selectedMember.last_name}
                    </h4>
                    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTeamColor(selectedMember.team)}`}>
                      {selectedMember.team.replace('_', ' ').toUpperCase()}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{selectedMember.role}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-600">Hourly Rate:</span>
                    <div className="text-lg font-medium text-gray-900">${selectedMember.hourly_rate.toFixed(2)}</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Status:</span>
                    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedMember.status)}`}>
                      {selectedMember.status.replace('_', ' ').toUpperCase()}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-600">Hire Date:</span>
                    <div className="text-sm font-medium text-gray-900">
                      {new Date(selectedMember.hire_date).toLocaleDateString()}
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Employee ID:</span>
                    <div className="text-sm font-medium text-gray-900">{selectedMember.id}</div>
                  </div>
                </div>

                <div>
                  <span className="text-sm font-medium text-gray-700">Skills:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedMember.skills.map((skill, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h5 className="text-sm font-semibold text-blue-800 mb-2">Performance Summary</h5>
                  <div className="text-sm text-blue-700">
                    <p>Total Hours This Month: <span className="font-medium">120.5</span></p>
                    <p>Total Earnings: <span className="font-medium">${(selectedMember.hourly_rate * 120.5).toFixed(2)}</span></p>
                    <p>Efficiency Rating: <span className="font-medium">4.5/5</span></p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowViewMemberPopup(false)
                    setSelectedMember(null)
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

      {/* Edit Member Popup */}
      {showEditMemberPopup && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Edit Team Member</h3>
                <button
                  onClick={() => {
                    setShowEditMemberPopup(false)
                    setSelectedMember(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={editMemberFormData.first_name}
                      onChange={(e) => setEditMemberFormData(prev => ({ ...prev, first_name: e.target.value }))}
                      placeholder="Enter first name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={editMemberFormData.last_name}
                      onChange={(e) => setEditMemberFormData(prev => ({ ...prev, last_name: e.target.value }))}
                      placeholder="Enter last name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Team
                    </label>
                    <select
                      value={editMemberFormData.team}
                      onChange={(e) => setEditMemberFormData(prev => ({ ...prev, team: e.target.value as TeamMember['team'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="instructors">Instructors</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="front_desk">Front Desk</option>
                      <option value="admin">Admin</option>
                      <option value="ground_crew">Ground Crew</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role
                    </label>
                    <input
                      type="text"
                      value={editMemberFormData.role}
                      onChange={(e) => setEditMemberFormData(prev => ({ ...prev, role: e.target.value }))}
                      placeholder="Enter job role"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Hourly Rate
                    </label>
                    <input
                      type="number"
                      value={editMemberFormData.hourly_rate}
                      onChange={(e) => setEditMemberFormData(prev => ({ ...prev, hourly_rate: e.target.value }))}
                      placeholder="25.00"
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      value={editMemberFormData.status}
                      onChange={(e) => setEditMemberFormData(prev => ({ ...prev, status: e.target.value as TeamMember['status'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="active">Active</option>
                      <option value="on_leave">On Leave</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hire Date
                  </label>
                  <input
                    type="date"
                    value={editMemberFormData.hire_date}
                    onChange={(e) => setEditMemberFormData(prev => ({ ...prev, hire_date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Skills (comma separated)
                  </label>
                  <input
                    type="text"
                    value={editMemberFormData.skills.join(', ')}
                    onChange={(e) => setEditMemberFormData(prev => ({ 
                      ...prev, 
                      skills: e.target.value.split(',').map(skill => skill.trim()).filter(skill => skill.length > 0)
                    }))}
                    placeholder="e.g., CFI, CFII, MEI"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowEditMemberPopup(false)
                    setSelectedMember(null)
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEditMember}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Time Entry Popup */}
      {showAddTimeEntryPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Add Time Entry</h3>
                <button
                  onClick={() => {
                    setShowAddTimeEntryPopup(false)
                    setAddTimeEntryFormData({
                      team_member_id: '',
                      team_member_name: '',
                      date: '',
                      hours_worked: '',
                      task_description: ''
                    })
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Team Member <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={addTimeEntryFormData.team_member_id}
                    onChange={(e) => {
                      const selectedMember = teamMembers.find(member => member.id === e.target.value)
                      setAddTimeEntryFormData(prev => ({ 
                        ...prev, 
                        team_member_id: e.target.value,
                        team_member_name: selectedMember ? `${selectedMember.first_name} ${selectedMember.last_name}` : ''
                      }))
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Select a team member</option>
                    {teamMembers.map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.first_name} {member.last_name} - {member.role}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={addTimeEntryFormData.date}
                      onChange={(e) => setAddTimeEntryFormData(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Hours Worked <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={addTimeEntryFormData.hours_worked}
                      onChange={(e) => setAddTimeEntryFormData(prev => ({ ...prev, hours_worked: e.target.value }))}
                      placeholder="8.0"
                      min="0"
                      max="24"
                      step="0.5"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Task Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={addTimeEntryFormData.task_description}
                    onChange={(e) => setAddTimeEntryFormData(prev => ({ ...prev, task_description: e.target.value }))}
                    placeholder="Describe the work performed..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                {addTimeEntryFormData.team_member_id && (
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm text-gray-600">
                      <p><span className="font-medium">Selected Member:</span> {addTimeEntryFormData.team_member_name}</p>
                      <p><span className="font-medium">Hourly Rate:</span> ${teamMembers.find(m => m.id === addTimeEntryFormData.team_member_id)?.hourly_rate.toFixed(2) || '0.00'}</p>
                      {addTimeEntryFormData.hours_worked && (
                        <p><span className="font-medium">Estimated Pay:</span> ${(parseFloat(addTimeEntryFormData.hours_worked) * (teamMembers.find(m => m.id === addTimeEntryFormData.team_member_id)?.hourly_rate || 0)).toFixed(2)}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowAddTimeEntryPopup(false)
                    setAddTimeEntryFormData({
                      team_member_id: '',
                      team_member_name: '',
                      date: '',
                      hours_worked: '',
                      task_description: ''
                    })
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmAddTimeEntry}
                  disabled={!addTimeEntryFormData.team_member_id || !addTimeEntryFormData.date || !addTimeEntryFormData.hours_worked || !addTimeEntryFormData.task_description}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Add Time Entry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
