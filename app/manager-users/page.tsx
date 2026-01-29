'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft,
  Users,
  UserCheck,
  UserX,
  Clock,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Shield,
  Mail,
  Phone,
  Calendar,
  BookOpen,
  Award,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Settings,
  Key,
  FileText,
  MoreHorizontal
} from 'lucide-react'

interface User {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  role: 'student' | 'instructor' | 'admin' | 'staff'
  status: 'active' | 'inactive' | 'suspended' | 'pending'
  join_date: string
  last_login: string
  certifications: string[]
  flight_hours: number
  aircraft_qualified: string[]
  emergency_contact: string
  medical_expiry: string
  insurance_status: string
  access_level: string
  permissions: string[]
}

interface Application {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  application_type: 'student' | 'instructor' | 'staff'
  status: 'pending' | 'reviewing' | 'approved' | 'rejected'
  submitted_date: string
  experience: string
  certifications: string[]
  references: string[]
  notes: string
}

interface AccessControl {
  id: string
  user_id: string
  resource: string
  permission: 'read' | 'write' | 'admin' | 'deny'
  granted_date: string
  granted_by: string
  expires_date: string
  reason: string
}

export default function ManagerUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [accessControls, setAccessControls] = useState<AccessControl[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [activeTab, setActiveTab] = useState<'users' | 'applications' | 'access'>('users')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [editFormErrors, setEditFormErrors] = useState<Record<string, string>>({})
  const [showActionMenu, setShowActionMenu] = useState<string | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newUser, setNewUser] = useState<Partial<User>>({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    role: 'student',
    status: 'pending',
    join_date: new Date().toISOString().split('T')[0],
    flight_hours: 0,
    certifications: [],
    aircraft_qualified: [],
    emergency_contact: '',
    medical_expiry: '',
    insurance_status: 'Pending',
    access_level: 'Basic',
    permissions: [],
    last_login: new Date().toISOString().split('T')[0]
  })
  const [addFormErrors, setAddFormErrors] = useState<Record<string, string>>({})
  const [processingApplication, setProcessingApplication] = useState<{id: string, action: 'approve' | 'reject'} | null>(null)
  const [showApplicationModal, setShowApplicationModal] = useState(false)
  const [editingAccess, setEditingAccess] = useState<AccessControl | null>(null)
  const [showAccessModal, setShowAccessModal] = useState(false)
  const [accessFormErrors, setAccessFormErrors] = useState<Record<string, string>>({})
  const [showGrantAccessModal, setShowGrantAccessModal] = useState(false)
  const [newAccess, setNewAccess] = useState<Partial<AccessControl>>({
    user_id: '',
    resource: '',
    permission: 'read',
    granted_date: new Date().toISOString().split('T')[0],
    granted_by: '',
    expires_date: '',
    reason: ''
  })
  const [grantFormErrors, setGrantFormErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    fetchUsersData()
  }, [])

  const fetchUsersData = async () => {
    // Mock data for demo
    const mockUsers: User[] = [
      {
        id: 'user-1',
        first_name: 'John',
        last_name: 'Smith',
        email: 'john.smith@email.com',
        phone: '(555) 123-4567',
        role: 'student',
        status: 'active',
        join_date: '2025-06-15',
        last_login: '2026-01-28T09:30:00Z',
        certifications: ['Private Pilot', 'Instrument Rating'],
        flight_hours: 125,
        aircraft_qualified: ['Cessna 172S', 'Piper PA-28'],
        emergency_contact: 'Jane Smith - (555) 987-6543',
        medical_expiry: '2026-12-31',
        insurance_status: 'Active',
        access_level: 'Student',
        permissions: ['view_schedule', 'book_flight', 'view_progress']
      },
      {
        id: 'user-2',
        first_name: 'Michael',
        last_name: 'Johnson',
        email: 'michael.johnson@email.com',
        phone: '(555) 234-5678',
        role: 'instructor',
        status: 'active',
        join_date: '2024-03-20',
        last_login: '2026-01-28T08:15:00Z',
        certifications: ['CFI', 'CFII', 'MEI'],
        flight_hours: 2500,
        aircraft_qualified: ['Cessna 172S', 'Piper PA-28', 'Beechcraft Bonanza'],
        emergency_contact: 'Sarah Johnson - (555) 876-5432',
        medical_expiry: '2026-09-30',
        insurance_status: 'Active',
        access_level: 'Instructor',
        permissions: ['manage_students', 'schedule_flights', 'view_reports', 'approve_flights']
      },
      {
        id: 'user-3',
        first_name: 'Sarah',
        last_name: 'Williams',
        email: 'sarah.williams@email.com',
        phone: '(555) 345-6789',
        role: 'admin',
        status: 'active',
        join_date: '2023-01-10',
        last_login: '2026-01-28T07:45:00Z',
        certifications: ['Private Pilot', 'Commercial'],
        flight_hours: 800,
        aircraft_qualified: ['Cessna 172S'],
        emergency_contact: 'Tom Williams - (555) 765-4321',
        medical_expiry: '2026-08-15',
        insurance_status: 'Active',
        access_level: 'Administrator',
        permissions: ['full_access']
      }
    ]

    const mockApplications: Application[] = [
      {
        id: 'app-1',
        first_name: 'Robert',
        last_name: 'Brown',
        email: 'robert.brown@email.com',
        phone: '(555) 456-7890',
        application_type: 'student',
        status: 'pending',
        submitted_date: '2026-01-25',
        experience: 'No prior flight experience, enthusiastic about learning',
        certifications: [],
        references: ['John Doe - (555) 111-2222', 'Jane Smith - (555) 333-4444'],
        notes: 'Motivated candidate, available weekends'
      },
      {
        id: 'app-2',
        first_name: 'Emily',
        last_name: 'Davis',
        email: 'emily.davis@email.com',
        phone: '(555) 567-8901',
        application_type: 'instructor',
        status: 'reviewing',
        submitted_date: '2026-01-22',
        experience: '5 years teaching experience, CFI certified',
        certifications: ['CFI', 'CFII'],
        references: ['Aviation School Director - (555) 999-8888'],
        notes: 'Excellent credentials, looking for part-time position'
      }
    ]

    const mockAccessControls: AccessControl[] = [
      {
        id: 'access-1',
        user_id: 'user-1',
        resource: 'Flight Schedule',
        permission: 'read',
        granted_date: '2025-06-15',
        granted_by: 'Sarah Williams',
        expires_date: '2026-06-15',
        reason: 'Student access to view flight schedule'
      },
      {
        id: 'access-2',
        user_id: 'user-2',
        resource: 'Student Records',
        permission: 'write',
        granted_date: '2024-03-20',
        granted_by: 'System Admin',
        expires_date: '2025-03-20',
        reason: 'Instructor access to manage student progress'
      }
    ]

    setUsers(mockUsers)
    setApplications(mockApplications)
    setAccessControls(mockAccessControls)
    setLoading(false)
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'student': return 'bg-blue-100 text-blue-800'
      case 'instructor': return 'bg-green-100 text-green-800'
      case 'admin': return 'bg-purple-100 text-purple-800'
      case 'staff': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'inactive': return 'bg-gray-100 text-gray-800'
      case 'suspended': return 'bg-red-100 text-red-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getApplicationStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'reviewing': return 'bg-blue-100 text-blue-800'
      case 'approved': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPermissionColor = (permission: string) => {
    switch (permission) {
      case 'read': return 'bg-blue-100 text-blue-800'
      case 'write': return 'bg-green-100 text-green-800'
      case 'admin': return 'bg-purple-100 text-purple-800'
      case 'deny': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading user management data...</p>
        </div>
      </div>
    )
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setShowEditModal(true)
    setSelectedUser(null) // Close preview modal
  }

  const handleSaveUser = () => {
    if (validateEditForm() && editingUser) {
      setUsers(prev => prev.map(u => 
        u.id === editingUser.id ? editingUser : u
      ))
      setShowEditModal(false)
      setEditingUser(null)
      setEditFormErrors({})
    }
  }

  const validateEditForm = () => {
    if (!editingUser) return false
    
    const errors: Record<string, string> = {}

    if (!editingUser.first_name?.trim()) {
      errors.first_name = 'First name is required'
    }

    if (!editingUser.last_name?.trim()) {
      errors.last_name = 'Last name is required'
    }

    if (!editingUser.email?.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editingUser.email)) {
      errors.email = 'Invalid email format'
    }

    if (!editingUser.phone?.trim()) {
      errors.phone = 'Phone number is required'
    } else if (!/^\+?[\d\s\-\(\)]+$/.test(editingUser.phone)) {
      errors.phone = 'Invalid phone number format'
    }

    if (!editingUser.role) {
      errors.role = 'Role is required'
    }

    if (!editingUser.status) {
      errors.status = 'Status is required'
    }

    if (!editingUser.access_level?.trim()) {
      errors.access_level = 'Access level is required'
    }

    setEditFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleInputChange = (field: keyof User, value: string | number | string[]) => {
    if (editingUser) {
      setEditingUser({
        ...editingUser,
        [field]: value
      })
      // Clear error for this field when user starts typing
      if (editFormErrors[field]) {
        setEditFormErrors(prev => ({
          ...prev,
          [field]: ''
        }))
      }
    }
  }

  const handleActionMenu = (userId: string) => {
    setShowActionMenu(showActionMenu === userId ? null : userId)
  }

  const handleMenuAction = (action: string, user: User) => {
    setShowActionMenu(null)
    switch (action) {
      case 'edit':
        handleEditUser(user)
        break
      case 'view':
        setSelectedUser(user)
        break
      case 'delete':
        handleDeleteUser(user.id)
        break
      case 'suspend':
        setUsers(prev => prev.map(u => 
          u.id === user.id ? { ...u, status: 'suspended' } : u
        ))
        break
      case 'activate':
        setUsers(prev => prev.map(u => 
          u.id === user.id ? { ...u, status: 'active' } : u
        ))
        break
    }
  }

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone and will remove all user data.')) {
      setUsers(prev => prev.filter(u => u.id !== userId))
    }
  }

  const handleAddUser = () => {
    setShowAddModal(true)
  }

  const validateAddForm = () => {
    const errors: Record<string, string> = {}

    if (!newUser.first_name?.trim()) {
      errors.first_name = 'First name is required'
    }

    if (!newUser.last_name?.trim()) {
      errors.last_name = 'Last name is required'
    }

    if (!newUser.email?.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newUser.email)) {
      errors.email = 'Invalid email format'
    }

    if (!newUser.phone?.trim()) {
      errors.phone = 'Phone number is required'
    } else if (!/^\+?[\d\s\-\(\)]+$/.test(newUser.phone)) {
      errors.phone = 'Invalid phone number format'
    }

    if (!newUser.role) {
      errors.role = 'Role is required'
    }

    if (!newUser.emergency_contact?.trim()) {
      errors.emergency_contact = 'Emergency contact is required'
    }

    setAddFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleAddInputChange = (field: keyof User, value: string | number | string[]) => {
    setNewUser(prev => ({
      ...prev,
      [field]: value
    }))
    // Clear error for this field when user starts typing
    if (addFormErrors[field]) {
      setAddFormErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  const handleSaveNewUser = () => {
    if (validateAddForm()) {
      const user: User = {
        id: `user-${Date.now()}`,
        first_name: newUser.first_name!,
        last_name: newUser.last_name!,
        email: newUser.email!,
        phone: newUser.phone!,
        role: newUser.role as User['role'],
        status: newUser.status as User['status'],
        join_date: newUser.join_date!,
        flight_hours: newUser.flight_hours || 0,
        certifications: newUser.certifications || [],
        aircraft_qualified: newUser.aircraft_qualified || [],
        emergency_contact: newUser.emergency_contact!,
        medical_expiry: newUser.medical_expiry || '',
        insurance_status: newUser.insurance_status || 'Pending',
        access_level: newUser.access_level || 'Basic',
        permissions: newUser.permissions || [],
        last_login: newUser.last_login!
      }
      setUsers(prev => [user, ...prev])
      setShowAddModal(false)
      // Reset form
      setNewUser({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        role: 'student',
        status: 'pending',
        join_date: new Date().toISOString().split('T')[0],
        flight_hours: 0,
        certifications: [],
        aircraft_qualified: [],
        emergency_contact: '',
        medical_expiry: '',
        insurance_status: 'Pending',
        access_level: 'Basic',
        permissions: [],
        last_login: new Date().toISOString().split('T')[0]
      })
      setAddFormErrors({})
    }
  }

  const handleApproveApplication = async (applicationId: string) => {
    setProcessingApplication({ id: applicationId, action: 'approve' })
    
    // Simulate API call with animation
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setApplications(prev => prev.map(app => 
      app.id === applicationId 
        ? { ...app, status: 'approved' as const }
        : app
    ))
    
    setProcessingApplication(null)
    
    // Show success message
    const application = applications.find(app => app.id === applicationId)
    if (application) {
      // Create a new user from the approved application
      const newUser: User = {
        id: `user-${Date.now()}`,
        first_name: application.first_name,
        last_name: application.last_name,
        email: application.email,
        phone: application.phone,
        role: application.application_type as User['role'],
        status: 'active',
        join_date: new Date().toISOString().split('T')[0],
        flight_hours: 0,
        certifications: application.certifications,
        aircraft_qualified: [],
        emergency_contact: '',
        medical_expiry: '',
        insurance_status: 'Pending',
        access_level: application.application_type === 'instructor' ? 'Instructor' : 'Student',
        permissions: application.application_type === 'instructor' 
          ? ['manage_students', 'schedule_flights', 'view_reports']
          : ['view_schedule', 'book_flight', 'view_progress'],
        last_login: new Date().toISOString().split('T')[0]
      }
      setUsers(prev => [newUser, ...prev])
    }
  }

  const handleRejectApplication = async (applicationId: string) => {
    setProcessingApplication({ id: applicationId, action: 'reject' })
    
    // Simulate API call with animation
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setApplications(prev => prev.map(app => 
      app.id === applicationId 
        ? { ...app, status: 'rejected' as const }
        : app
    ))
    
    setProcessingApplication(null)
  }

  const handleViewApplicationDetails = (application: Application) => {
    setSelectedApplication(application)
    setShowApplicationModal(true)
  }

  const handleEditAccess = (access: AccessControl) => {
    setEditingAccess(access)
    setShowAccessModal(true)
  }

  const handleSaveAccess = () => {
    if (validateAccessForm() && editingAccess) {
      setAccessControls(prev => prev.map(acc => 
        acc.id === editingAccess.id ? editingAccess : acc
      ))
      setShowAccessModal(false)
      setEditingAccess(null)
      setAccessFormErrors({})
    }
  }

  const validateAccessForm = () => {
    if (!editingAccess) return false
    
    const errors: Record<string, string> = {}

    if (!editingAccess.resource?.trim()) {
      errors.resource = 'Resource is required'
    }

    if (!editingAccess.permission) {
      errors.permission = 'Permission is required'
    }

    if (!editingAccess.granted_by?.trim()) {
      errors.granted_by = 'Granted by is required'
    }

    if (!editingAccess.expires_date?.trim()) {
      errors.expires_date = 'Expiry date is required'
    }

    if (!editingAccess.reason?.trim()) {
      errors.reason = 'Reason is required'
    }

    setAccessFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleAccessInputChange = (field: keyof AccessControl, value: string) => {
    if (editingAccess) {
      setEditingAccess({
        ...editingAccess,
        [field]: value
      })
      // Clear error for this field when user starts typing
      if (accessFormErrors[field]) {
        setAccessFormErrors(prev => ({
          ...prev,
          [field]: ''
        }))
      }
    }
  }

  const handleDeleteAccess = (accessId: string) => {
    if (window.confirm('Are you sure you want to delete this access control entry? This action cannot be undone.')) {
      setAccessControls(prev => prev.filter(acc => acc.id !== accessId))
    }
  }

  const handleGrantAccess = () => {
    setShowGrantAccessModal(true)
  }

  const handleSaveNewAccess = () => {
    if (validateGrantForm()) {
      const access: AccessControl = {
        id: `access-${Date.now()}`,
        user_id: newAccess.user_id!,
        resource: newAccess.resource!,
        permission: newAccess.permission as AccessControl['permission'],
        granted_date: newAccess.granted_date!,
        granted_by: newAccess.granted_by!,
        expires_date: newAccess.expires_date!,
        reason: newAccess.reason!
      }
      setAccessControls(prev => [access, ...prev])
      setShowGrantAccessModal(false)
      // Reset form
      setNewAccess({
        user_id: '',
        resource: '',
        permission: 'read',
        granted_date: new Date().toISOString().split('T')[0],
        granted_by: '',
        expires_date: '',
        reason: ''
      })
      setGrantFormErrors({})
    }
  }

  const validateGrantForm = () => {
    const errors: Record<string, string> = {}

    if (!newAccess.user_id?.trim()) {
      errors.user_id = 'User selection is required'
    }

    if (!newAccess.resource?.trim()) {
      errors.resource = 'Resource is required'
    }

    if (!newAccess.permission) {
      errors.permission = 'Permission is required'
    }

    if (!newAccess.granted_by?.trim()) {
      errors.granted_by = 'Granted by is required'
    }

    if (!newAccess.expires_date?.trim()) {
      errors.expires_date = 'Expiry date is required'
    }

    if (!newAccess.reason?.trim()) {
      errors.reason = 'Reason is required'
    }

    setGrantFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleGrantInputChange = (field: keyof AccessControl, value: string) => {
    setNewAccess(prev => ({
      ...prev,
      [field]: value
    }))
    // Clear error for this field when user starts typing
    if (grantFormErrors[field]) {
      setGrantFormErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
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
            <h1 className="text-xl font-semibold text-gray-900">User Management</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Users</span>
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-blue-600">{users.length}</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Active Users</span>
              <UserCheck className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-green-600">
              {users.filter(u => u.status === 'active').length}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Pending Apps</span>
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="text-3xl font-bold text-yellow-600">
              {applications.filter(a => a.status === 'pending').length}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Access Controls</span>
              <Shield className="h-5 w-5 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-purple-600">{accessControls.length}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'users'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>Manage Users</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'applications'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <FileText className="h-4 w-4" />
                <span>Review Applications</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('access')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'access'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span>Access Control</span>
              </div>
            </button>
          </div>
        </div>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                    />
                  </div>
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Roles</option>
                    <option value="student">Students</option>
                    <option value="instructor">Instructors</option>
                    <option value="admin">Admins</option>
                    <option value="staff">Staff</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
                <button 
                  onClick={handleAddUser}
                  className="px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add User</span>
                </button>
              </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Flight Hours</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Login</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {user.first_name} {user.last_name}
                            </div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                            <div className="text-xs text-gray-400">{user.phone}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                            {user.role.toUpperCase()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                            {user.status.toUpperCase()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {user.flight_hours.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(user.last_login).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleMenuAction('view', user)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => handleMenuAction('edit', user)}
                              className="text-gray-600 hover:text-gray-900"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => handleMenuAction('delete', user)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => handleActionMenu(user.id)}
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
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Review Applications</h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  {applications.filter(a => a.status === 'pending').length} pending
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {applications.map((application) => (
                <div key={application.id} className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {application.first_name} {application.last_name}
                    </h3>
                    <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getApplicationStatusColor(application.status)}`}>
                      {application.status.toUpperCase()}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center text-sm">
                      <Mail className="h-4 w-4 text-gray-400 mr-2" />
                      {application.email}
                    </div>
                    <div className="flex items-center text-sm">
                      <Phone className="h-4 w-4 text-gray-400 mr-2" />
                      {application.phone}
                    </div>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                      Applied: {new Date(application.submitted_date).toLocaleDateString()}
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Type:</span>
                      <span className="ml-2 text-sm">{application.application_type}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Experience:</span>
                      <p className="text-sm text-gray-600 mt-1">{application.experience}</p>
                    </div>
                    {application.certifications.length > 0 && (
                      <div>
                        <span className="text-sm font-medium text-gray-700">Certifications:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {application.certifications.map((cert, index) => (
                            <span key={index} className="bg-gray-100 px-2 py-1 rounded text-xs">
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-center space-y-2 mt-4">
                    {application.status === 'pending' && (
                      <div className="flex justify-center space-x-2">
                        <button 
                          onClick={() => handleApproveApplication(application.id)}
                          disabled={processingApplication?.id === application.id}
                          className={`px-3 py-2 text-white rounded text-sm transition-all transform ${
                            processingApplication?.id === application.id && processingApplication?.action === 'approve'
                              ? 'bg-green-400 cursor-not-allowed scale-95'
                              : 'bg-green-600 hover:bg-green-700 hover:scale-105 active:scale-95'
                          }`}
                        >
                          {processingApplication?.id === application.id && processingApplication?.action === 'approve' ? (
                            <span className="flex items-center space-x-2">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                              <span>Processing...</span>
                            </span>
                          ) : (
                            'Approve'
                          )}
                        </button>
                        <button 
                          onClick={() => handleRejectApplication(application.id)}
                          disabled={processingApplication?.id === application.id}
                          className={`px-3 py-2 text-white rounded text-sm transition-all transform ${
                            processingApplication?.id === application.id && processingApplication?.action === 'reject'
                              ? 'bg-red-400 cursor-not-allowed scale-95'
                              : 'bg-red-600 hover:bg-red-700 hover:scale-105 active:scale-95'
                          }`}
                        >
                          {processingApplication?.id === application.id && processingApplication?.action === 'reject' ? (
                            <span className="flex items-center space-x-2">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                              <span>Processing...</span>
                            </span>
                          ) : (
                            'Reject'
                          )}
                        </button>
                      </div>
                    )}
                    <button
                      onClick={() => handleViewApplicationDetails(application)}
                      className="px-3 py-2 text-blue-600 hover:text-blue-900 text-sm transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Access Control Tab */}
        {activeTab === 'access' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Access Control</h2>
              <button 
                onClick={handleGrantAccess}
                className="px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Grant Access</span>
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resource</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Permission</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Granted By</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expires</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {accessControls.map((access) => {
                      const user = users.find(u => u.id === access.user_id)
                      return (
                        <tr key={access.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {user ? `${user.first_name} ${user.last_name}` : 'Unknown User'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {access.resource}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPermissionColor(access.permission)}`}>
                              {access.permission.toUpperCase()}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {access.granted_by}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {new Date(access.expires_date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <button 
                                onClick={() => handleEditAccess(access)}
                                className="text-gray-600 hover:text-gray-900 transition-colors"
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                              <button 
                                onClick={() => handleDeleteAccess(access.id)}
                                className="text-red-600 hover:text-red-900 transition-colors"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">User Details</h2>
              <button
                onClick={() => setSelectedUser(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <p className="text-gray-900">{selectedUser.first_name} {selectedUser.last_name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <p className="text-gray-900">{selectedUser.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <p className="text-gray-900">{selectedUser.phone}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Role</label>
                <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(selectedUser.role)}`}>
                  {selectedUser.role.toUpperCase()}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedUser.status)}`}>
                  {selectedUser.status.toUpperCase()}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Flight Hours</label>
                <p className="text-gray-900">{selectedUser.flight_hours.toLocaleString()}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Join Date</label>
                <p className="text-gray-900">{new Date(selectedUser.join_date).toLocaleDateString()}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Last Login</label>
                <p className="text-gray-900">{new Date(selectedUser.last_login).toLocaleString()}</p>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700">Certifications</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {selectedUser.certifications.map((cert, index) => (
                    <span key={index} className="bg-gray-100 px-2 py-1 rounded text-sm">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700">Emergency Contact</label>
                <p className="text-gray-900">{selectedUser.emergency_contact}</p>
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-6">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                Close
              </button>
              <button 
                onClick={() => handleEditUser(selectedUser!)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Edit User
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && editingUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Edit User</h2>
              <button
                onClick={() => {
                  setShowEditModal(false)
                  setEditingUser(null)
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Personal Information</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editingUser.first_name}
                    onChange={(e) => handleInputChange('first_name', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      editFormErrors.first_name ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {editFormErrors.first_name && (
                    <p className="text-red-500 text-sm mt-1">{editFormErrors.first_name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editingUser.last_name}
                    onChange={(e) => handleInputChange('last_name', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      editFormErrors.last_name ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {editFormErrors.last_name && (
                    <p className="text-red-500 text-sm mt-1">{editFormErrors.last_name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={editingUser.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      editFormErrors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {editFormErrors.email && (
                    <p className="text-red-500 text-sm mt-1">{editFormErrors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={editingUser.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      editFormErrors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {editFormErrors.phone && (
                    <p className="text-red-500 text-sm mt-1">{editFormErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact</label>
                  <input
                    type="text"
                    value={editingUser.emergency_contact}
                    onChange={(e) => handleInputChange('emergency_contact', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Professional Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Professional Information</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={editingUser.role}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      editFormErrors.role ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Role</option>
                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>
                    <option value="admin">Admin</option>
                    <option value="staff">Staff</option>
                  </select>
                  {editFormErrors.role && (
                    <p className="text-red-500 text-sm mt-1">{editFormErrors.role}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={editingUser.status}
                    onChange={(e) => handleInputChange('status', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      editFormErrors.status ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                    <option value="pending">Pending</option>
                  </select>
                  {editFormErrors.status && (
                    <p className="text-red-500 text-sm mt-1">{editFormErrors.status}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Access Level <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editingUser.access_level}
                    onChange={(e) => handleInputChange('access_level', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      editFormErrors.access_level ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {editFormErrors.access_level && (
                    <p className="text-red-500 text-sm mt-1">{editFormErrors.access_level}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Flight Hours</label>
                  <input
                    type="number"
                    value={editingUser.flight_hours}
                    onChange={(e) => handleInputChange('flight_hours', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Join Date</label>
                  <input
                    type="date"
                    value={editingUser.join_date}
                    onChange={(e) => handleInputChange('join_date', e.target.value)}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Medical Expiry</label>
                  <input
                    type="date"
                    value={editingUser.medical_expiry}
                    onChange={(e) => handleInputChange('medical_expiry', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Insurance Status</label>
                  <select
                    value={editingUser.insurance_status}
                    onChange={(e) => handleInputChange('insurance_status', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Expired">Expired</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Certifications</label>
                <textarea
                  value={editingUser.certifications.join(', ')}
                  onChange={(e) => handleInputChange('certifications', e.target.value.split(', ').filter(c => c.trim()))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Separate certifications with commas"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Aircraft Qualified</label>
                <textarea
                  value={editingUser.aircraft_qualified.join(', ')}
                  onChange={(e) => handleInputChange('aircraft_qualified', e.target.value.split(', ').filter(a => a.trim()))}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Separate aircraft with commas"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Permissions</label>
                <textarea
                  value={editingUser.permissions.join(', ')}
                  onChange={(e) => handleInputChange('permissions', e.target.value.split(', ').filter(p => p.trim()))}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Separate permissions with commas"
                />
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium">Required Fields:</p>
                  <p>All fields marked with <span className="text-red-500">*</span> are required and must be completed before saving the user profile.</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
              <button
                onClick={() => {
                  setShowEditModal(false)
                  setEditingUser(null)
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveUser}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Add New User</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Personal Information</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newUser.first_name}
                    onChange={(e) => handleAddInputChange('first_name', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      addFormErrors.first_name ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {addFormErrors.first_name && (
                    <p className="text-red-500 text-sm mt-1">{addFormErrors.first_name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newUser.last_name}
                    onChange={(e) => handleAddInputChange('last_name', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      addFormErrors.last_name ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {addFormErrors.last_name && (
                    <p className="text-red-500 text-sm mt-1">{addFormErrors.last_name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={newUser.email}
                    onChange={(e) => handleAddInputChange('email', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      addFormErrors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {addFormErrors.email && (
                    <p className="text-red-500 text-sm mt-1">{addFormErrors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={newUser.phone}
                    onChange={(e) => handleAddInputChange('phone', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      addFormErrors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {addFormErrors.phone && (
                    <p className="text-red-500 text-sm mt-1">{addFormErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Emergency Contact <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newUser.emergency_contact}
                    onChange={(e) => handleAddInputChange('emergency_contact', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      addFormErrors.emergency_contact ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {addFormErrors.emergency_contact && (
                    <p className="text-red-500 text-sm mt-1">{addFormErrors.emergency_contact}</p>
                  )}
                </div>
              </div>

              {/* Professional Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Professional Information</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={newUser.role}
                    onChange={(e) => handleAddInputChange('role', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      addFormErrors.role ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Role</option>
                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>
                    <option value="admin">Admin</option>
                    <option value="staff">Staff</option>
                  </select>
                  {addFormErrors.role && (
                    <p className="text-red-500 text-sm mt-1">{addFormErrors.role}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Initial Status</label>
                  <select
                    value={newUser.status}
                    onChange={(e) => handleAddInputChange('status', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="active">Active</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Flight Hours</label>
                  <input
                    type="number"
                    value={newUser.flight_hours}
                    onChange={(e) => handleAddInputChange('flight_hours', parseInt(e.target.value))}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Join Date</label>
                  <input
                    type="date"
                    value={newUser.join_date}
                    onChange={(e) => handleAddInputChange('join_date', e.target.value)}
                    max={new Date().toISOString().split('T')[0]}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Medical Expiry</label>
                  <input
                    type="date"
                    value={newUser.medical_expiry}
                    onChange={(e) => handleAddInputChange('medical_expiry', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Insurance Status</label>
                  <select
                    value={newUser.insurance_status}
                    onChange={(e) => handleAddInputChange('insurance_status', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Active">Active</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="mt-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Additional Information</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Certifications</label>
                <textarea
                  value={newUser.certifications?.join(', ')}
                  onChange={(e) => handleAddInputChange('certifications', e.target.value.split(', ').filter(c => c.trim()))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Separate certifications with commas"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Aircraft Qualified</label>
                <textarea
                  value={newUser.aircraft_qualified?.join(', ')}
                  onChange={(e) => handleAddInputChange('aircraft_qualified', e.target.value.split(', ').filter(a => a.trim()))}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Separate aircraft with commas"
                />
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium">Required Fields:</p>
                  <p>All fields marked with <span className="text-red-500">*</span> are required and must be completed before adding the user.</p>
                  <p className="mt-1">Access level and permissions will be set by administrators based on role.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNewUser}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Add User
              </button>
            </div>
          </div>
        </div>
      )}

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
            {users.filter(user => user.id === showActionMenu).map(user => (
              <div key={user.id}>
                <button
                  onClick={() => handleMenuAction('view', user)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2"
                >
                  <Eye className="h-4 w-4 text-gray-600" />
                  <span>View Details</span>
                </button>
                <button
                  onClick={() => handleMenuAction('edit', user)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2"
                >
                  <Edit className="h-4 w-4 text-gray-600" />
                  <span>Edit User</span>
                </button>
                <div className="border-t border-gray-200 my-1"></div>
                <button
                  onClick={() => handleMenuAction(user.status === 'active' ? 'suspend' : 'activate', user)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2"
                >
                  <UserX className="h-4 w-4 text-yellow-600" />
                  <span className={user.status === 'active' ? 'text-yellow-600' : 'text-green-600'}>
                    {user.status === 'active' ? 'Suspend User' : 'Activate User'}
                  </span>
                </button>
                <button
                  onClick={() => handleMenuAction('delete', user)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2"
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                  <span className="text-red-600">Delete User</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Application Details Modal */}
      {showApplicationModal && selectedApplication && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Application Details</h2>
              <button
                onClick={() => {
                  setShowApplicationModal(false)
                  setSelectedApplication(null)
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-6">
              {/* Applicant Information */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Applicant Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Full Name</label>
                    <p className="text-gray-900 mt-1">{selectedApplication.first_name} {selectedApplication.last_name}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Application Type</label>
                    <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${getRoleColor(selectedApplication.application_type)}`}>
                      {selectedApplication.application_type.toUpperCase()}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <p className="text-gray-900 mt-1">{selectedApplication.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <p className="text-gray-900 mt-1">{selectedApplication.phone}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Submitted Date</label>
                    <p className="text-gray-900 mt-1">{new Date(selectedApplication.submitted_date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${getApplicationStatusColor(selectedApplication.status)}`}>
                      {selectedApplication.status.toUpperCase()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Experience */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Experience</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{selectedApplication.experience}</p>
              </div>

              {/* Certifications */}
              {selectedApplication.certifications.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Certifications</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedApplication.certifications.map((cert, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* References */}
              {selectedApplication.references.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">References</h3>
                  <div className="space-y-2">
                    {selectedApplication.references.map((reference, index) => (
                      <div key={index} className="bg-gray-50 p-3 rounded-lg text-sm text-gray-700">
                        {reference}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              {selectedApplication.notes && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Additional Notes</h3>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{selectedApplication.notes}</p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
              <button
                onClick={() => {
                  setShowApplicationModal(false)
                  setSelectedApplication(null)
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Close
              </button>
              {selectedApplication.status === 'pending' && (
                <>
                  <button 
                    onClick={() => {
                      handleApproveApplication(selectedApplication.id)
                      setShowApplicationModal(false)
                    }}
                    disabled={processingApplication?.id === selectedApplication.id}
                    className={`px-4 py-2 text-white rounded-lg transition-all transform ${
                      processingApplication?.id === selectedApplication.id && processingApplication?.action === 'approve'
                        ? 'bg-green-400 cursor-not-allowed scale-95'
                        : 'bg-green-600 hover:bg-green-700 hover:scale-105 active:scale-95'
                    }`}
                  >
                    {processingApplication?.id === selectedApplication.id && processingApplication?.action === 'approve' ? (
                      <span className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Processing...</span>
                      </span>
                    ) : (
                      'Approve Application'
                    )}
                  </button>
                  <button 
                    onClick={() => {
                      handleRejectApplication(selectedApplication.id)
                      setShowApplicationModal(false)
                    }}
                    disabled={processingApplication?.id === selectedApplication.id}
                    className={`px-4 py-2 text-white rounded-lg transition-all transform ${
                      processingApplication?.id === selectedApplication.id && processingApplication?.action === 'reject'
                        ? 'bg-red-400 cursor-not-allowed scale-95'
                        : 'bg-red-600 hover:bg-red-700 hover:scale-105 active:scale-95'
                    }`}
                  >
                    {processingApplication?.id === selectedApplication.id && processingApplication?.action === 'reject' ? (
                      <span className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Processing...</span>
                      </span>
                    ) : (
                      'Reject Application'
                    )}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Access Control Edit Modal */}
      {showAccessModal && editingAccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Edit Access Control</h2>
              <button
                onClick={() => {
                  setShowAccessModal(false)
                  setEditingAccess(null)
                  setAccessFormErrors({})
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              {/* User Information */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-gray-700 mb-2">User</h3>
                <p className="text-gray-900">
                  {users.find(u => u.id === editingAccess.user_id) 
                    ? `${users.find(u => u.id === editingAccess.user_id)?.first_name} ${users.find(u => u.id === editingAccess.user_id)?.last_name}`
                    : 'Unknown User'
                  }
                </p>
              </div>

              {/* Resource */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Resource <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={editingAccess.resource}
                  onChange={(e) => handleAccessInputChange('resource', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    accessFormErrors.resource ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Flight Schedule, Student Records"
                />
                {accessFormErrors.resource && (
                  <p className="text-red-500 text-sm mt-1">{accessFormErrors.resource}</p>
                )}
              </div>

              {/* Permission */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Permission <span className="text-red-500">*</span>
                </label>
                <select
                  value={editingAccess.permission}
                  onChange={(e) => handleAccessInputChange('permission', e.target.value as AccessControl['permission'])}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    accessFormErrors.permission ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Permission</option>
                  <option value="read">Read</option>
                  <option value="write">Write</option>
                  <option value="admin">Admin</option>
                  <option value="deny">Deny</option>
                </select>
                {accessFormErrors.permission && (
                  <p className="text-red-500 text-sm mt-1">{accessFormErrors.permission}</p>
                )}
              </div>

              {/* Granted By */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Granted By <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={editingAccess.granted_by}
                  onChange={(e) => handleAccessInputChange('granted_by', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    accessFormErrors.granted_by ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., System Admin, Sarah Williams"
                />
                {accessFormErrors.granted_by && (
                  <p className="text-red-500 text-sm mt-1">{accessFormErrors.granted_by}</p>
                )}
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Granted Date
                  </label>
                  <input
                    type="date"
                    value={editingAccess.granted_date}
                    onChange={(e) => handleAccessInputChange('granted_date', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expires Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={editingAccess.expires_date}
                    onChange={(e) => handleAccessInputChange('expires_date', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      accessFormErrors.expires_date ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {accessFormErrors.expires_date && (
                    <p className="text-red-500 text-sm mt-1">{accessFormErrors.expires_date}</p>
                  )}
                </div>
              </div>

              {/* Reason */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reason <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={editingAccess.reason}
                  onChange={(e) => handleAccessInputChange('reason', e.target.value)}
                  rows={3}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    accessFormErrors.reason ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Explain why this access was granted..."
                />
                {accessFormErrors.reason && (
                  <p className="text-red-500 text-sm mt-1">{accessFormErrors.reason}</p>
                )}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium">Required Fields:</p>
                  <p>All fields marked with <span className="text-red-500">*</span> are required and must be completed before saving the access control entry.</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
              <button
                onClick={() => {
                  setShowAccessModal(false)
                  setEditingAccess(null)
                  setAccessFormErrors({})
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveAccess}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grant Access Modal */}
      {showGrantAccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Grant New Access</h2>
              <button
                onClick={() => {
                  setShowGrantAccessModal(false)
                  setGrantFormErrors({})
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              {/* User Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  User <span className="text-red-500">*</span>
                </label>
                <select
                  value={newAccess.user_id}
                  onChange={(e) => handleGrantInputChange('user_id', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    grantFormErrors.user_id ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select User</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.first_name} {user.last_name} - {user.role}
                    </option>
                  ))}
                </select>
                {grantFormErrors.user_id && (
                  <p className="text-red-500 text-sm mt-1">{grantFormErrors.user_id}</p>
                )}
              </div>

              {/* Resource */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Resource <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newAccess.resource}
                  onChange={(e) => handleGrantInputChange('resource', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    grantFormErrors.resource ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Flight Schedule, Student Records, Aircraft Maintenance"
                />
                {grantFormErrors.resource && (
                  <p className="text-red-500 text-sm mt-1">{grantFormErrors.resource}</p>
                )}
              </div>

              {/* Permission */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Permission Level <span className="text-red-500">*</span>
                </label>
                <select
                  value={newAccess.permission}
                  onChange={(e) => handleGrantInputChange('permission', e.target.value as AccessControl['permission'])}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    grantFormErrors.permission ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Permission</option>
                  <option value="read">Read - View only access</option>
                  <option value="write">Write - View and edit access</option>
                  <option value="admin">Admin - Full control access</option>
                  <option value="deny">Deny - Explicitly deny access</option>
                </select>
                {grantFormErrors.permission && (
                  <p className="text-red-500 text-sm mt-1">{grantFormErrors.permission}</p>
                )}
              </div>

              {/* Granted By */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Granted By <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newAccess.granted_by}
                  onChange={(e) => handleGrantInputChange('granted_by', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    grantFormErrors.granted_by ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., System Admin, Sarah Williams"
                />
                {grantFormErrors.granted_by && (
                  <p className="text-red-500 text-sm mt-1">{grantFormErrors.granted_by}</p>
                )}
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Granted Date
                  </label>
                  <input
                    type="date"
                    value={newAccess.granted_date}
                    onChange={(e) => handleGrantInputChange('granted_date', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expires Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={newAccess.expires_date}
                    onChange={(e) => handleGrantInputChange('expires_date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      grantFormErrors.expires_date ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {grantFormErrors.expires_date && (
                    <p className="text-red-500 text-sm mt-1">{grantFormErrors.expires_date}</p>
                  )}
                </div>
              </div>

              {/* Reason */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reason for Access <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={newAccess.reason}
                  onChange={(e) => handleGrantInputChange('reason', e.target.value)}
                  rows={3}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    grantFormErrors.reason ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Explain why this access should be granted..."
                />
                {grantFormErrors.reason && (
                  <p className="text-red-500 text-sm mt-1">{grantFormErrors.reason}</p>
                )}
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-4">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-4 w-4 text-green-600 mt-0.5" />
                <div className="text-sm text-green-800">
                  <p className="font-medium">Access Control Guidelines:</p>
                  <p>• Grant minimum necessary permissions for each role</p>
                  <p>• Set appropriate expiry dates for temporary access</p>
                  <p>• Document clear business reasons for all access grants</p>
                  <p>• Review access permissions regularly</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
              <button
                onClick={() => {
                  setShowGrantAccessModal(false)
                  setGrantFormErrors({})
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNewAccess}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Grant Access
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
