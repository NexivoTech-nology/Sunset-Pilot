'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  FileText,
  Calendar,
  Users,
  Award,
  BookOpen,
  Clipboard,
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart3,
  Download,
  Settings,
  Bell,
  AlertCircle
} from 'lucide-react'

interface ComplianceReport {
  id: string
  report_type: 'safety' | 'regulatory' | 'operational' | 'environmental' | 'training'
  title: string
  description: string
  generated_date: string
  period_start: string
  period_end: string
  compliance_score: number
  status: 'compliant' | 'non_compliant' | 'pending_review' | 'action_required'
  findings: number
  critical_issues: number
  recommendations: string[]
  file_url: string
  created_by: string
}

interface SafetyAudit {
  id: string
  audit_type: 'routine' | 'incident' | 'regulatory' | 'emergency_drill' | 'maintenance'
  title: string
  scheduled_date: string
  completed_date: string
  auditor: string
  status: 'scheduled' | 'in_progress' | 'completed' | 'failed' | 'overdue'
  score: number
  findings: SafetyFinding[]
  corrective_actions: CorrectiveAction[]
  next_audit_date: string
}

interface SafetyFinding {
  id: string
  category: 'safety' | 'security' | 'operational' | 'maintenance' | 'training'
  severity: 'low' | 'medium' | 'high' | 'critical'
  description: string
  location: string
  identified_date: string
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  assigned_to: string
}

interface CorrectiveAction {
  id: string
  finding_id: string
  action: string
  assigned_to: string
  due_date: string
  status: 'pending' | 'in_progress' | 'completed' | 'overdue'
  completion_date: string
}

interface Certification {
  id: string
  user_id: string
  user_name: string
  certification_type: 'pilot' | 'instructor' | 'mechanic' | 'dispatcher' | 'medical'
  certificate_name: string
  certificate_number: string
  issue_date: string
  expiry_date: string
  issuing_authority: string
  status: 'active' | 'expired' | 'suspended' | 'expiring_soon'
  last_verified: string
  documents: string[]
  reminders_sent: number
}

export default function ManagerCompliance() {
  const [reports, setReports] = useState<ComplianceReport[]>([])
  const [audits, setAudits] = useState<SafetyAudit[]>([])
  const [certifications, setCertifications] = useState<Certification[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'reports' | 'audits' | 'certifications'>('reports')
  const [searchTerm, setSearchTerm] = useState('')
  const [reportTypeFilter, setReportTypeFilter] = useState('all')
  const [auditStatusFilter, setAuditStatusFilter] = useState('all')
  const [certStatusFilter, setCertStatusFilter] = useState('all')
  
  // Notification and popup states
  const [showNotifications, setShowNotifications] = useState(false)
  const [showAllNotifications, setShowAllNotifications] = useState(false)
  const [notificationFilter, setNotificationFilter] = useState<'all' | 'unread' | 'warnings' | 'alerts'>('all')
  const [showGeneratePopup, setShowGeneratePopup] = useState(false)
  const [showPreviewPopup, setShowPreviewPopup] = useState(false)
  const [showDownloadPopup, setShowDownloadPopup] = useState(false)
  const [showEditPopup, setShowEditPopup] = useState(false)
  const [showScheduleAuditPopup, setShowScheduleAuditPopup] = useState(false)
  const [showAuditPreviewPopup, setShowAuditPreviewPopup] = useState(false)
  const [showEditAuditPopup, setShowEditAuditPopup] = useState(false)
  const [showAddCertificationPopup, setShowAddCertificationPopup] = useState(false)
  const [showCertificationPreviewPopup, setShowCertificationPreviewPopup] = useState(false)
  const [showEditCertificationPopup, setShowEditCertificationPopup] = useState(false)
  const [showCertificationDownloadPopup, setShowCertificationDownloadPopup] = useState(false)
  const [showDocumentViewPopup, setShowDocumentViewPopup] = useState(false)
  const [selectedDocument, setSelectedDocument] = useState<string>('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(5)
  const [zoomLevel, setZoomLevel] = useState(100)
  const [documentSearchTerm, setDocumentSearchTerm] = useState('')
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [selectedReport, setSelectedReport] = useState<ComplianceReport | null>(null)
  const [selectedAudit, setSelectedAudit] = useState<SafetyAudit | null>(null)
  const [selectedCertification, setSelectedCertification] = useState<Certification | null>(null)
  
  const [generateFormData, setGenerateFormData] = useState({
    title: '',
    description: '',
    report_type: 'safety' as ComplianceReport['report_type'],
    period_start: '',
    period_end: '',
    compliance_score: ''
  })
  
  const [editFormData, setEditFormData] = useState({
    title: '',
    description: '',
    report_type: 'safety' as ComplianceReport['report_type'],
    compliance_score: ''
  })
  
  const [scheduleAuditFormData, setScheduleAuditFormData] = useState({
    title: '',
    audit_type: 'routine' as SafetyAudit['audit_type'],
    scheduled_date: '',
    auditor: '',
    next_audit_date: ''
  })
  
  const [editAuditFormData, setEditAuditFormData] = useState({
    title: '',
    audit_type: 'routine' as SafetyAudit['audit_type'],
    auditor: '',
    score: '',
    next_audit_date: ''
  })
  
  const [addCertificationFormData, setAddCertificationFormData] = useState({
    user_id: '',
    user_name: '',
    certification_type: 'pilot' as Certification['certification_type'],
    certificate_name: '',
    certificate_number: '',
    issue_date: '',
    expiry_date: '',
    issuing_authority: ''
  })
  
  const [editCertificationFormData, setEditCertificationFormData] = useState({
    user_name: '',
    certification_type: 'pilot' as Certification['certification_type'],
    certificate_name: '',
    certificate_number: '',
    issue_date: '',
    expiry_date: '',
    issuing_authority: '',
    status: 'active' as Certification['status']
  })
  
  // Mock notifications
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Safety audit scheduled for tomorrow', time: '2 hours ago', type: 'warning', read: false },
    { id: 2, message: '3 certifications expiring this month', time: '5 hours ago', type: 'alert', read: false },
    { id: 3, message: 'Monthly compliance report generated', time: '1 day ago', type: 'success', read: true },
    { id: 4, message: 'New safety finding requires attention', time: '2 days ago', type: 'error', read: true },
    { id: 5, message: 'Regulatory deadline approaching in 7 days', time: '3 days ago', type: 'warning', read: true },
    { id: 6, message: 'Training records updated successfully', time: '4 days ago', type: 'success', read: true },
    { id: 7, message: 'Maintenance inspection completed', time: '5 days ago', type: 'success', read: true },
    { id: 8, message: 'FAA documentation review required', time: '1 week ago', type: 'alert', read: true }
  ])

  useEffect(() => {
    fetchComplianceData()
  }, [])

  const fetchComplianceData = async () => {
    // Mock data for demo
    const mockReports: ComplianceReport[] = [
      {
        id: 'report-1',
        report_type: 'safety',
        title: 'Monthly Safety Compliance Report - January 2026',
        description: 'Comprehensive safety compliance assessment for January 2026',
        generated_date: '2026-01-31',
        period_start: '2026-01-01',
        period_end: '2026-01-31',
        compliance_score: 94,
        status: 'compliant',
        findings: 3,
        critical_issues: 0,
        recommendations: ['Update emergency procedures', 'Conduct additional safety training'],
        file_url: '/reports/safety-jan-2026.pdf',
        created_by: 'Sarah Williams'
      },
      {
        id: 'report-2',
        report_type: 'regulatory',
        title: 'FAA Regulatory Compliance - Q1 2026',
        description: 'Quarterly FAA regulatory compliance review',
        generated_date: '2026-01-15',
        period_start: '2026-01-01',
        period_end: '2026-03-31',
        compliance_score: 88,
        status: 'action_required',
        findings: 5,
        critical_issues: 1,
        recommendations: ['Update pilot records', 'Renew aircraft registrations'],
        file_url: '/reports/faa-q1-2026.pdf',
        created_by: 'Sarah Williams'
      }
    ]

    const mockAudits: SafetyAudit[] = [
      {
        id: 'audit-1',
        audit_type: 'routine',
        title: 'Monthly Safety Audit - January 2026',
        scheduled_date: '2026-01-30',
        completed_date: '2026-01-30',
        auditor: 'John Smith',
        status: 'completed',
        score: 92,
        findings: [
          {
            id: 'finding-1',
            category: 'safety',
            severity: 'medium',
            description: 'Fire extinguisher in hangar B needs inspection',
            location: 'Hangar B',
            identified_date: '2026-01-30',
            status: 'open',
            assigned_to: 'Maintenance Team'
          }
        ],
        corrective_actions: [
          {
            id: 'action-1',
            finding_id: 'finding-1',
            action: 'Inspect and service fire extinguisher',
            assigned_to: 'Maintenance Team',
            due_date: '2026-02-05',
            status: 'pending',
            completion_date: ''
          }
        ],
        next_audit_date: '2026-02-28'
      },
      {
        id: 'audit-2',
        audit_type: 'incident',
        title: 'Post-Incident Safety Audit',
        scheduled_date: '2026-01-25',
        completed_date: '2026-01-26',
        auditor: 'Sarah Williams',
        status: 'completed',
        score: 85,
        findings: [
          {
            id: 'finding-2',
            category: 'operational',
            severity: 'high',
            description: 'Review of emergency response procedures needed',
            location: 'Operations Office',
            identified_date: '2026-01-26',
            status: 'in_progress',
            assigned_to: 'Operations Manager'
          }
        ],
        corrective_actions: [
          {
            id: 'action-2',
            finding_id: 'finding-2',
            action: 'Update emergency response manual',
            assigned_to: 'Operations Manager',
            due_date: '2026-02-10',
            status: 'in_progress',
            completion_date: ''
          }
        ],
        next_audit_date: '2026-02-15'
      }
    ]

    const mockCertifications: Certification[] = [
      {
        id: 'cert-1',
        user_id: 'user-1',
        user_name: 'John Smith',
        certification_type: 'pilot',
        certificate_name: 'Private Pilot Certificate',
        certificate_number: 'PPC-123456',
        issue_date: '2023-06-15',
        expiry_date: '2026-06-14',
        issuing_authority: 'FAA',
        status: 'expiring_soon',
        last_verified: '2026-01-15',
        documents: ['ppl.pdf', 'medical.pdf'],
        reminders_sent: 2
      },
      {
        id: 'cert-2',
        user_id: 'user-2',
        user_name: 'Michael Johnson',
        certification_type: 'instructor',
        certificate_name: 'Certified Flight Instructor',
        certificate_number: 'CFI-789012',
        issue_date: '2022-03-20',
        expiry_date: '2025-03-19',
        issuing_authority: 'FAA',
        status: 'expired',
        last_verified: '2025-01-20',
        documents: ['cfi.pdf', 'renewal.pdf'],
        reminders_sent: 5
      },
      {
        id: 'cert-3',
        user_id: 'user-3',
        user_name: 'Sarah Williams',
        certification_type: 'medical',
        certificate_name: 'Class 3 Medical Certificate',
        certificate_number: 'MED-345678',
        issue_date: '2025-09-15',
        expiry_date: '2026-09-14',
        issuing_authority: 'AME',
        status: 'active',
        last_verified: '2025-09-15',
        documents: ['medical.pdf'],
        reminders_sent: 0
      }
    ]

    setReports(mockReports)
    setAudits(mockAudits)
    setCertifications(mockCertifications)
    setLoading(false)
  }

  const getReportTypeColor = (type: string) => {
    switch (type) {
      case 'safety': return 'bg-green-100 text-green-800'
      case 'regulatory': return 'bg-blue-100 text-blue-800'
      case 'operational': return 'bg-purple-100 text-purple-800'
      case 'environmental': return 'bg-yellow-100 text-yellow-800'
      case 'training': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': case 'completed': case 'active': return 'bg-green-100 text-green-800'
      case 'non_compliant': case 'failed': case 'expired': return 'bg-red-100 text-red-800'
      case 'pending_review': case 'in_progress': case 'suspended': return 'bg-yellow-100 text-yellow-800'
      case 'action_required': case 'overdue': case 'expiring_soon': return 'bg-orange-100 text-orange-800'
      case 'scheduled': case 'open': case 'pending': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'critical': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const overallCompliance = reports.length > 0 ? 
    Math.round(reports.reduce((sum, r) => sum + r.compliance_score, 0) / reports.length) : 0
  const expiringCerts = certifications.filter(c => c.status === 'expiring_soon').length
  const pendingAudits = audits.filter(a => a.status === 'scheduled' || a.status === 'in_progress').length
  const openFindings = audits.reduce((sum, a) => 
    sum + a.findings.filter(f => f.status === 'open' || f.status === 'in_progress').length, 0)
  
  // Handler functions
  const handleGenerateReport = () => {
    const now = new Date()
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1)
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0)
    
    setGenerateFormData({
      title: '',
      description: '',
      report_type: 'safety',
      period_start: firstDay.toISOString().split('T')[0],
      period_end: lastDay.toISOString().split('T')[0],
      compliance_score: ''
    })
    setShowGeneratePopup(true)
  }
  
  const handleConfirmGenerate = () => {
    const newReport: ComplianceReport = {
      id: `report-${Date.now()}`,
      report_type: generateFormData.report_type,
      title: generateFormData.title,
      description: generateFormData.description,
      generated_date: new Date().toISOString().split('T')[0],
      period_start: generateFormData.period_start,
      period_end: generateFormData.period_end,
      compliance_score: parseInt(generateFormData.compliance_score) || 85,
      status: 'compliant',
      findings: 0,
      critical_issues: 0,
      recommendations: [],
      file_url: `/reports/${generateFormData.report_type}-${Date.now()}.pdf`,
      created_by: 'Sarah Williams'
    }
    
    setReports(prev => [newReport, ...prev])
    setShowGeneratePopup(false)
    
    setGenerateFormData({
      title: '',
      description: '',
      report_type: 'safety',
      period_start: '',
      period_end: '',
      compliance_score: ''
    })
  }
  
  const handlePreviewReport = (report: ComplianceReport) => {
    setSelectedReport(report)
    setShowPreviewPopup(true)
  }
  
  const handleDownloadReport = (report: ComplianceReport) => {
    setSelectedReport(report)
    setShowDownloadPopup(true)
  }
  
  const handleEditReport = (report: ComplianceReport) => {
    setSelectedReport(report)
    setEditFormData({
      title: report.title,
      description: report.description,
      report_type: report.report_type,
      compliance_score: report.compliance_score.toString()
    })
    setShowEditPopup(true)
  }
  
  const handleSaveEdit = () => {
    if (selectedReport) {
      setReports(prev => prev.map(report => 
        report.id === selectedReport.id 
          ? { 
              ...report, 
              title: editFormData.title, 
              description: editFormData.description, 
              report_type: editFormData.report_type,
              compliance_score: parseInt(editFormData.compliance_score) || report.compliance_score
            }
          : report
      ))
      setShowEditPopup(false)
      setSelectedReport(null)
    }
  }
  
  const handleConfirmDownload = (format: 'pdf' | 'excel' | 'csv') => {
    if (selectedReport) {
      console.log(`Downloading ${selectedReport.title} in ${format} format`)
      setShowDownloadPopup(false)
      setSelectedReport(null)
    }
  }
  
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case 'error': return <AlertCircle className="h-4 w-4 text-red-600" />
      default: return <Bell className="h-4 w-4 text-blue-600" />
    }
  }
  
  const handleViewAllNotifications = () => {
    setShowNotifications(false)
    setShowAllNotifications(true)
  }
  
  const handleMarkAsRead = (notificationId: number) => {
    setNotifications(prev => prev.map(notification => 
      notification.id === notificationId 
        ? { ...notification, read: true }
        : notification
    ))
  }
  
  const handleDeleteNotification = (notificationId: number) => {
    setNotifications(prev => prev.filter(notification => notification.id !== notificationId))
  }
  
  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(notification => ({ ...notification, read: true })))
  }
  
  const handleFilterChange = (filter: 'all' | 'unread' | 'warnings' | 'alerts') => {
    setNotificationFilter(filter)
  }
  
  const getFilteredNotifications = () => {
    switch (notificationFilter) {
      case 'unread':
        return notifications.filter(n => !n.read)
      case 'warnings':
        return notifications.filter(n => n.type === 'warning')
      case 'alerts':
        return notifications.filter(n => n.type === 'alert' || n.type === 'error')
      default:
        return notifications
    }
  }
  
  // Audit handler functions
  const handleScheduleAudit = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const nextMonth = new Date()
    nextMonth.setMonth(nextMonth.getMonth() + 1)
    
    setScheduleAuditFormData({
      title: '',
      audit_type: 'routine',
      scheduled_date: tomorrow.toISOString().split('T')[0],
      auditor: '',
      next_audit_date: nextMonth.toISOString().split('T')[0]
    })
    setShowScheduleAuditPopup(true)
  }
  
  const handleConfirmScheduleAudit = () => {
    const newAudit: SafetyAudit = {
      id: `audit-${Date.now()}`,
      audit_type: scheduleAuditFormData.audit_type,
      title: scheduleAuditFormData.title,
      scheduled_date: scheduleAuditFormData.scheduled_date,
      completed_date: '',
      auditor: scheduleAuditFormData.auditor,
      status: 'scheduled',
      score: 0,
      findings: [],
      corrective_actions: [],
      next_audit_date: scheduleAuditFormData.next_audit_date
    }
    
    setAudits(prev => [newAudit, ...prev])
    setShowScheduleAuditPopup(false)
    
    setScheduleAuditFormData({
      title: '',
      audit_type: 'routine',
      scheduled_date: '',
      auditor: '',
      next_audit_date: ''
    })
  }
  
  const handlePreviewAudit = (audit: SafetyAudit) => {
    setSelectedAudit(audit)
    setShowAuditPreviewPopup(true)
  }
  
  const handleEditAudit = (audit: SafetyAudit) => {
    setSelectedAudit(audit)
    setEditAuditFormData({
      title: audit.title,
      audit_type: audit.audit_type,
      auditor: audit.auditor,
      score: audit.score.toString(),
      next_audit_date: audit.next_audit_date
    })
    setShowEditAuditPopup(true)
  }
  
  const handleSaveEditAudit = () => {
    if (selectedAudit) {
      setAudits(prev => prev.map(audit => 
        audit.id === selectedAudit.id 
          ? { 
              ...audit, 
              title: editAuditFormData.title, 
              audit_type: editAuditFormData.audit_type,
              auditor: editAuditFormData.auditor,
              score: parseInt(editAuditFormData.score) || audit.score,
              next_audit_date: editAuditFormData.next_audit_date
            }
          : audit
      ))
      setShowEditAuditPopup(false)
      setSelectedAudit(null)
    }
  }
  
  // Certification handler functions
  const handleAddCertification = () => {
    const today = new Date()
    const nextYear = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate())
    
    setAddCertificationFormData({
      user_id: '',
      user_name: '',
      certification_type: 'pilot',
      certificate_name: '',
      certificate_number: '',
      issue_date: today.toISOString().split('T')[0],
      expiry_date: nextYear.toISOString().split('T')[0],
      issuing_authority: ''
    })
    setShowAddCertificationPopup(true)
  }
  
  const handleConfirmAddCertification = () => {
    const newCertification: Certification = {
      id: `cert-${Date.now()}`,
      user_id: addCertificationFormData.user_id || `user-${Date.now()}`,
      user_name: addCertificationFormData.user_name,
      certification_type: addCertificationFormData.certification_type,
      certificate_name: addCertificationFormData.certificate_name,
      certificate_number: addCertificationFormData.certificate_number,
      issue_date: addCertificationFormData.issue_date,
      expiry_date: addCertificationFormData.expiry_date,
      issuing_authority: addCertificationFormData.issuing_authority,
      status: 'active',
      last_verified: new Date().toISOString(),
      documents: [],
      reminders_sent: 0
    }
    
    setCertifications(prev => [newCertification, ...prev])
    setShowAddCertificationPopup(false)
    
    setAddCertificationFormData({
      user_id: '',
      user_name: '',
      certification_type: 'pilot',
      certificate_name: '',
      certificate_number: '',
      issue_date: '',
      expiry_date: '',
      issuing_authority: ''
    })
  }
  
  const handlePreviewCertification = (certification: Certification) => {
    setSelectedCertification(certification)
    setShowCertificationPreviewPopup(true)
  }
  
  const handleEditCertification = (certification: Certification) => {
    setSelectedCertification(certification)
    setEditCertificationFormData({
      user_name: certification.user_name,
      certification_type: certification.certification_type,
      certificate_name: certification.certificate_name,
      certificate_number: certification.certificate_number,
      issue_date: certification.issue_date,
      expiry_date: certification.expiry_date,
      issuing_authority: certification.issuing_authority,
      status: certification.status
    })
    setShowEditCertificationPopup(true)
  }
  
  const handleSaveEditCertification = () => {
    if (selectedCertification) {
      setCertifications(prev => prev.map(cert => 
        cert.id === selectedCertification.id 
          ? { 
              ...cert, 
              user_name: editCertificationFormData.user_name,
              certification_type: editCertificationFormData.certification_type,
              certificate_name: editCertificationFormData.certificate_name,
              certificate_number: editCertificationFormData.certificate_number,
              issue_date: editCertificationFormData.issue_date,
              expiry_date: editCertificationFormData.expiry_date,
              issuing_authority: editCertificationFormData.issuing_authority,
              status: editCertificationFormData.status
            }
          : cert
      ))
      setShowEditCertificationPopup(false)
      setSelectedCertification(null)
    }
  }
  
  const handleDownloadCertification = (certification: Certification) => {
    setSelectedCertification(certification)
    setShowCertificationDownloadPopup(true)
  }
  
  const handleConfirmDownloadCertification = (format: 'pdf' | 'doc' | 'image') => {
    if (selectedCertification) {
      console.log(`Downloading ${selectedCertification.certificate_name} in ${format} format`)
      setShowCertificationDownloadPopup(false)
      setSelectedCertification(null)
    }
  }
  
  const handleViewDocument = (documentName: string) => {
    setSelectedDocument(documentName)
    setCurrentPage(1)
    setZoomLevel(100)
    setDocumentSearchTerm('')
    setShowSearchResults(false)
    setShowDocumentViewPopup(true)
  }
  
  const handleDownloadDocument = () => {
    // Create a temporary element with only the document content
    const documentContent = document.getElementById('document-content')
    if (documentContent) {
      // In a real app, this would generate a PDF of just the document
      console.log(`Downloading document: ${selectedDocument} at ${zoomLevel}% zoom`)
      
      // Create a temporary container with just the document and zoom info
      const tempContainer = document.createElement('div')
      tempContainer.innerHTML = `
        <div style="padding: 20px; background: white;">
          <div style="margin-bottom: 10px; font-size: 12px; color: #666;">
            Document: ${selectedDocument} | Zoom Level: ${zoomLevel}% | Page: ${currentPage} of ${totalPages} | Downloaded: ${new Date().toLocaleString()}
          </div>
          ${documentContent.innerHTML}
        </div>
      `
      
      // Create a blob and download
      const blob = new Blob([tempContainer.innerHTML], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${selectedDocument}_zoom${zoomLevel}_page${currentPage}.html`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      
      alert(`Document "${selectedDocument}" downloaded at ${zoomLevel}% zoom!`)
    }
  }
  
  const handlePrintDocument = () => {
    // Create a new window with only the document content for printing
    const documentContent = document.getElementById('document-content')
    if (documentContent) {
      const printWindow = window.open('', '_blank')
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>${selectedDocument}</title>
              <style>
                body { margin: 20px; font-family: Arial, sans-serif; }
                .zoom-info { 
                  font-size: 12px; 
                  color: #666; 
                  margin-bottom: 15px; 
                  padding: 8px; 
                  background: #f5f5f5; 
                  border-radius: 4px;
                }
                @media print { 
                  body { margin: 0; }
                  .zoom-info { 
                    background: #f5f5f5; 
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                  }
                }
              </style>
            </head>
            <body>
              <div class="zoom-info">
                Document: ${selectedDocument} | Zoom Level: ${zoomLevel}% | Page: ${currentPage} of ${totalPages} | Printed: ${new Date().toLocaleString()}
              </div>
              <div style="transform: scale(${zoomLevel / 100}); transform-origin: top center;">
                ${documentContent.innerHTML}
              </div>
            </body>
          </html>
        `)
        printWindow.document.close()
        printWindow.focus()
        printWindow.print()
        printWindow.close()
      }
    }
  }
  
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }
  
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }
  
  const handleZoomIn = () => {
    if (zoomLevel < 200) {
      setZoomLevel(zoomLevel + 25)
    }
  }
  
  const handleZoomOut = () => {
    if (zoomLevel > 50) {
      setZoomLevel(zoomLevel - 25)
    }
  }
  
  const handleSearch = () => {
    if (documentSearchTerm.trim()) {
      setShowSearchResults(true)
      // In a real app, this would perform OCR or text search
      console.log(`Searching for: ${documentSearchTerm}`)
    }
  }
  
  const handleClearSearch = () => {
    setDocumentSearchTerm('')
    setShowSearchResults(false)
  }
  
  const handleToggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading compliance data...</p>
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
            <h1 className="text-xl font-semibold text-gray-900">Compliance & Safety</h1>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-gray-600 hover:text-gray-900 relative transition-all duration-200 hover:scale-110"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div key={notification.id} className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0 mt-0.5">
                            {getNotificationIcon(notification.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-900">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-gray-200">
                    <button 
                      onClick={handleViewAllNotifications}
                      className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                    >
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Compliance Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Overall Compliance</span>
              <ShieldCheck className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-green-600">{overallCompliance}%</div>
            <div className="text-xs text-gray-500 mt-1">Average score</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Expiring Certs</span>
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="text-3xl font-bold text-yellow-600">{expiringCerts}</div>
            <div className="text-xs text-gray-500 mt-1">Need attention</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Pending Audits</span>
              <Clipboard className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-blue-600">{pendingAudits}</div>
            <div className="text-xs text-gray-500 mt-1">Scheduled</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Open Findings</span>
              <AlertCircle className="h-5 w-5 text-red-600" />
            </div>
            <div className="text-3xl font-bold text-red-600">{openFindings}</div>
            <div className="text-xs text-gray-500 mt-1">Require action</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('reports')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'reports'
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <FileText className="h-4 w-4" />
                <span>Compliance Report</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('audits')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'audits'
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Clipboard className="h-4 w-4" />
                <span>Safety Audit</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('certifications')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'certifications'
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Award className="h-4 w-4" />
                <span>Certifications</span>
              </div>
            </button>
          </div>
        </div>

        {/* Compliance Reports Tab */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Compliance Reports</h2>
              <div className="flex items-center space-x-2">
                <select
                  value={reportTypeFilter}
                  onChange={(e) => setReportTypeFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="all">All Types</option>
                  <option value="safety">Safety</option>
                  <option value="regulatory">Regulatory</option>
                  <option value="operational">Operational</option>
                  <option value="environmental">Environmental</option>
                  <option value="training">Training</option>
                </select>
                <button 
                  onClick={handleGenerateReport}
                  className="px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Generate Report</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Report</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Score</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Findings</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Generated</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {reports.map((report) => (
                      <tr key={report.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{report.title}</div>
                            <div className="text-sm text-gray-500">{report.description}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getReportTypeColor(report.report_type)}`}>
                            {report.report_type.toUpperCase()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="text-sm font-medium text-gray-900">{report.compliance_score}%</div>
                            <div className="w-16 bg-gray-200 rounded-full h-2 ml-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  report.compliance_score >= 90 ? 'bg-green-600' :
                                  report.compliance_score >= 80 ? 'bg-yellow-600' :
                                  report.compliance_score >= 70 ? 'bg-orange-600' : 'bg-red-600'
                                }`}
                                style={{ width: `${report.compliance_score}%` }}
                              ></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                            {report.status.replace('_', ' ').toUpperCase()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <div>{report.findings} findings</div>
                          {report.critical_issues > 0 && (
                            <div className="text-red-600 text-xs">{report.critical_issues} critical</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(report.generated_date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button 
                              onClick={() => handlePreviewReport(report)}
                              className="text-green-600 hover:text-green-900 transition-colors"
                              title="Preview"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => handleDownloadReport(report)}
                              className="text-blue-600 hover:text-blue-900 transition-colors"
                              title="Download"
                            >
                              <Download className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => handleEditReport(report)}
                              className="text-gray-600 hover:text-gray-900 transition-colors"
                              title="Edit"
                            >
                              <Edit className="h-4 w-4" />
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

        {/* Safety Audits Tab */}
        {activeTab === 'audits' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Safety Audits</h2>
              <div className="flex items-center space-x-2">
                <select
                  value={auditStatusFilter}
                  onChange={(e) => setAuditStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                  <option value="overdue">Overdue</option>
                </select>
                <button 
                  onClick={handleScheduleAudit}
                  className="px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Schedule Audit</span>
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {audits.map((audit) => (
                <div key={audit.id} className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{audit.title}</h3>
                    <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(audit.status)}`}>
                      {audit.status.replace('_', ' ').toUpperCase()}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Type:</span>
                        <span className="ml-2 font-medium">{audit.audit_type}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Score:</span>
                        <span className="ml-2 font-medium">{audit.score}%</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Auditor:</span>
                        <span className="ml-2 font-medium">{audit.auditor}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Completed:</span>
                        <span className="ml-2 font-medium">
                          {audit.completed_date ? new Date(audit.completed_date).toLocaleDateString() : 'N/A'}
                        </span>
                      </div>
                    </div>

                    <div>
                      <span className="text-sm font-medium text-gray-700">Findings ({audit.findings.length}):</span>
                      <div className="mt-2 space-y-2">
                        {audit.findings.map((finding) => (
                          <div key={finding.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <div className="flex items-center">
                              <div className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mr-2 ${getSeverityColor(finding.severity)}`}>
                                {finding.severity.toUpperCase()}
                              </div>
                              <span className="text-sm">{finding.description}</span>
                            </div>
                            <div className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(finding.status)}`}>
                              {finding.status.replace('_', ' ').toUpperCase()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>Next Audit: {new Date(audit.next_audit_date).toLocaleDateString()}</span>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => handlePreviewAudit(audit)}
                          className="text-green-600 hover:text-green-900 transition-colors"
                          title="Preview Audit"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleEditAudit(audit)}
                          className="text-gray-600 hover:text-gray-900 transition-colors"
                          title="Edit Audit"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications Tab */}
        {activeTab === 'certifications' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Certifications</h2>
              <div className="flex items-center space-x-2">
                <select
                  value={certStatusFilter}
                  onChange={(e) => setCertStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="expiring_soon">Expiring Soon</option>
                  <option value="expired">Expired</option>
                  <option value="suspended">Suspended</option>
                </select>
                <button 
                  onClick={handleAddCertification}
                  className="px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Certification</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Certification</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Certificate #</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Issue Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expiry Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {certifications.map((cert) => (
                      <tr key={cert.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{cert.user_name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{cert.certificate_name}</div>
                          <div className="text-xs text-gray-500">{cert.issuing_authority}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800`}>
                            {cert.certification_type.toUpperCase()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {cert.certificate_number}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(cert.issue_date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(cert.expiry_date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(cert.status)}`}>
                            {cert.status.replace('_', ' ').toUpperCase()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button 
                              onClick={() => handlePreviewCertification(cert)}
                              className="text-green-600 hover:text-green-900 transition-colors"
                              title="Preview Certification"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => handleEditCertification(cert)}
                              className="text-gray-600 hover:text-gray-900 transition-colors"
                              title="Edit Certification"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => handleDownloadCertification(cert)}
                              className="text-blue-600 hover:text-blue-900 transition-colors"
                              title="Download Certification"
                            >
                              <Download className="h-4 w-4" />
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
      </div>

      {/* Generate Report Popup */}
      {showGeneratePopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Generate Compliance Report</h3>
                <button
                  onClick={() => {
                    setShowGeneratePopup(false)
                    setGenerateFormData({
                      title: '',
                      description: '',
                      report_type: 'safety',
                      period_start: '',
                      period_end: '',
                      compliance_score: ''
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
                    Report Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={generateFormData.title}
                    onChange={(e) => setGenerateFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., Monthly Safety Report"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={generateFormData.description}
                    onChange={(e) => setGenerateFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Brief description of the compliance report..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Report Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={generateFormData.report_type}
                    onChange={(e) => setGenerateFormData(prev => ({ ...prev, report_type: e.target.value as ComplianceReport['report_type'] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="safety">Safety Report</option>
                    <option value="regulatory">Regulatory Report</option>
                    <option value="operational">Operational Report</option>
                    <option value="environmental">Environmental Report</option>
                    <option value="training">Training Report</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Start Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={generateFormData.period_start}
                      onChange={(e) => setGenerateFormData(prev => ({ ...prev, period_start: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      End Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={generateFormData.period_end}
                      onChange={(e) => setGenerateFormData(prev => ({ ...prev, period_end: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Compliance Score <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={generateFormData.compliance_score}
                      onChange={(e) => setGenerateFormData(prev => ({ ...prev, compliance_score: e.target.value }))}
                      placeholder="85"
                      min="0"
                      max="100"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">%</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowGeneratePopup(false)
                    setGenerateFormData({
                      title: '',
                      description: '',
                      report_type: 'safety',
                      period_start: '',
                      period_end: '',
                      compliance_score: ''
                    })
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmGenerate}
                  disabled={!generateFormData.title || !generateFormData.description || !generateFormData.period_start || !generateFormData.period_end || !generateFormData.compliance_score}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preview Report Popup */}
      {showPreviewPopup && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Compliance Report Preview</h3>
                <button
                  onClick={() => {
                    setShowPreviewPopup(false)
                    setSelectedReport(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">{selectedReport.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{selectedReport.description}</p>
                  </div>
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getReportTypeColor(selectedReport.report_type)}`}>
                    {selectedReport.report_type.toUpperCase()}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Period:</span>
                    <div className="font-medium">
                      {new Date(selectedReport.period_start).toLocaleDateString()} - {new Date(selectedReport.period_end).toLocaleDateString()}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600">Generated:</span>
                    <div className="font-medium">{new Date(selectedReport.generated_date).toLocaleDateString()}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Compliance Score:</span>
                    <div className="font-medium text-lg">{selectedReport.compliance_score}%</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Status:</span>
                    <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedReport.status)}`}>
                      {selectedReport.status.replace('_', ' ').toUpperCase()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border rounded-lg p-6">
                <h5 className="font-semibold text-gray-900 mb-4">Report Summary</h5>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-blue-50 p-4 rounded">
                      <div className="text-2xl font-bold text-blue-600">{selectedReport.findings}</div>
                      <div className="text-sm text-blue-800">Total Findings</div>
                    </div>
                    <div className="bg-red-50 p-4 rounded">
                      <div className="text-2xl font-bold text-red-600">{selectedReport.critical_issues}</div>
                      <div className="text-sm text-red-800">Critical Issues</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded">
                      <div className="text-2xl font-bold text-green-600">{selectedReport.compliance_score}%</div>
                      <div className="text-sm text-green-800">Compliance Score</div>
                    </div>
                  </div>
                  
                  {selectedReport.recommendations.length > 0 && (
                    <div>
                      <h6 className="font-medium text-gray-800 mb-2">Recommendations:</h6>
                      <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                        {selectedReport.recommendations.map((rec, index) => (
                          <li key={index}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Download Report Popup */}
      {showDownloadPopup && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Download Report</h3>
                <button
                  onClick={() => {
                    setShowDownloadPopup(false)
                    setSelectedReport(null)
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
                  <h4 className="font-medium text-sm text-gray-900 mb-1">{selectedReport.title}</h4>
                  <p className="text-xs text-gray-600">{selectedReport.description}</p>
                  <div className="mt-2">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getReportTypeColor(selectedReport.report_type)}`}>
                      {selectedReport.report_type.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Choose Download Format
                </label>
                <div className="space-y-2">
                  <button
                    onClick={() => handleConfirmDownload('pdf')}
                    className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center space-x-2"
                  >
                    <FileText className="h-4 w-4" />
                    <span>Download as PDF</span>
                  </button>
                  <button
                    onClick={() => handleConfirmDownload('excel')}
                    className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center space-x-2"
                  >
                    <BarChart3 className="h-4 w-4" />
                    <span>Download as Excel</span>
                  </button>
                  <button
                    onClick={() => handleConfirmDownload('csv')}
                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download as CSV</span>
                  </button>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowDownloadPopup(false)
                    setSelectedReport(null)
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

      {/* Edit Report Popup */}
      {showEditPopup && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Edit Report</h3>
                <button
                  onClick={() => {
                    setShowEditPopup(false)
                    setSelectedReport(null)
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
                    Report Title
                  </label>
                  <input
                    type="text"
                    value={editFormData.title}
                    onChange={(e) => setEditFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={editFormData.description}
                    onChange={(e) => setEditFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Report Type
                  </label>
                  <select
                    value={editFormData.report_type}
                    onChange={(e) => setEditFormData(prev => ({ ...prev, report_type: e.target.value as ComplianceReport['report_type'] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="safety">Safety</option>
                    <option value="regulatory">Regulatory</option>
                    <option value="operational">Operational</option>
                    <option value="environmental">Environmental</option>
                    <option value="training">Training</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Compliance Score
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={editFormData.compliance_score}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, compliance_score: e.target.value }))}
                      placeholder="85"
                      min="0"
                      max="100"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">%</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowEditPopup(false)
                    setSelectedReport(null)
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Notifications Modal */}
      {showAllNotifications && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Bell className="h-6 w-6 text-gray-600" />
                  <h3 className="text-xl font-semibold text-gray-900">All Notifications</h3>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {notifications.length} total
                  </span>
                </div>
                <button
                  onClick={() => setShowAllNotifications(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {/* Notification Filters */}
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={() => handleFilterChange('all')}
                    className={`px-3 py-1 text-sm rounded-full transition-colors ${
                      notificationFilter === 'all' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    All
                  </button>
                  <button 
                    onClick={() => handleFilterChange('unread')}
                    className={`px-3 py-1 text-sm rounded-full transition-colors ${
                      notificationFilter === 'unread' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Unread
                  </button>
                  <button 
                    onClick={() => handleFilterChange('warnings')}
                    className={`px-3 py-1 text-sm rounded-full transition-colors ${
                      notificationFilter === 'warnings' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Warnings
                  </button>
                  <button 
                    onClick={() => handleFilterChange('alerts')}
                    className={`px-3 py-1 text-sm rounded-full transition-colors ${
                      notificationFilter === 'alerts' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Alerts
                  </button>
                </div>
              </div>

              {/* Notifications List */}
              <div className="divide-y divide-gray-200">
                {getFilteredNotifications().map((notification) => (
                  <div 
                    key={notification.id} 
                    className={`p-4 hover:bg-gray-50 transition-colors ${!notification.read ? 'bg-blue-50' : ''}`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-0.5">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`text-sm ${!notification.read ? 'font-semibold text-gray-900' : 'text-gray-900'}`}>
                            {notification.message}
                          </p>
                          <div className="flex items-center space-x-2 ml-4">
                            {!notification.read && (
                              <button
                                onClick={() => handleMarkAsRead(notification.id)}
                                className="text-blue-600 hover:text-blue-800 text-xs font-medium"
                              >
                                Mark as read
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteNotification(notification.id)}
                              className="text-red-600 hover:text-red-800 text-xs font-medium"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                        {!notification.read && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 mt-2">
                            New
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {getFilteredNotifications().length === 0 && (
                  <div className="p-8 text-center">
                    <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No notifications found</p>
                    <p className="text-sm text-gray-400 mt-1">
                      {notificationFilter === 'unread' && 'All notifications have been read'}
                      {notificationFilter === 'warnings' && 'No warning notifications'}
                      {notificationFilter === 'alerts' && 'No alert notifications'}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  {notifications.filter(n => !n.read).length} unread notifications
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={handleMarkAllAsRead}
                    className="px-4 py-2 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 transition"
                  >
                    Mark All as Read
                  </button>
                  <button
                    onClick={() => setShowAllNotifications(false)}
                    className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Audit Popup */}
      {showScheduleAuditPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Schedule Safety Audit</h3>
                <button
                  onClick={() => {
                    setShowScheduleAuditPopup(false)
                    setScheduleAuditFormData({
                      title: '',
                      audit_type: 'routine',
                      scheduled_date: '',
                      auditor: '',
                      next_audit_date: ''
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
                    Audit Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={scheduleAuditFormData.title}
                    onChange={(e) => setScheduleAuditFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., Monthly Safety Audit"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Audit Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={scheduleAuditFormData.audit_type}
                    onChange={(e) => setScheduleAuditFormData(prev => ({ ...prev, audit_type: e.target.value as SafetyAudit['audit_type'] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="routine">Routine</option>
                    <option value="incident">Incident</option>
                    <option value="regulatory">Regulatory</option>
                    <option value="emergency_drill">Emergency Drill</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Scheduled Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={scheduleAuditFormData.scheduled_date}
                    onChange={(e) => setScheduleAuditFormData(prev => ({ ...prev, scheduled_date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Auditor <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={scheduleAuditFormData.auditor}
                    onChange={(e) => setScheduleAuditFormData(prev => ({ ...prev, auditor: e.target.value }))}
                    placeholder="Enter auditor name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Next Audit Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={scheduleAuditFormData.next_audit_date}
                    onChange={(e) => setScheduleAuditFormData(prev => ({ ...prev, next_audit_date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowScheduleAuditPopup(false)
                    setScheduleAuditFormData({
                      title: '',
                      audit_type: 'routine',
                      scheduled_date: '',
                      auditor: '',
                      next_audit_date: ''
                    })
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmScheduleAudit}
                  disabled={!scheduleAuditFormData.title || !scheduleAuditFormData.scheduled_date || !scheduleAuditFormData.auditor || !scheduleAuditFormData.next_audit_date}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Schedule Audit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Audit Preview Popup */}
      {showAuditPreviewPopup && selectedAudit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Safety Audit Preview</h3>
                <button
                  onClick={() => {
                    setShowAuditPreviewPopup(false)
                    setSelectedAudit(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">{selectedAudit.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">Audit ID: {selectedAudit.id}</p>
                  </div>
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedAudit.status)}`}>
                    {selectedAudit.status.replace('_', ' ').toUpperCase()}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Type:</span>
                    <div className="font-medium">{selectedAudit.audit_type}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Auditor:</span>
                    <div className="font-medium">{selectedAudit.auditor}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Score:</span>
                    <div className="font-medium text-lg">{selectedAudit.score}%</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Scheduled:</span>
                    <div className="font-medium">{new Date(selectedAudit.scheduled_date).toLocaleDateString()}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white border rounded-lg p-6">
                <h5 className="font-semibold text-gray-900 mb-4">Audit Details</h5>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-4 rounded">
                      <div className="text-2xl font-bold text-blue-600">{selectedAudit.findings.length}</div>
                      <div className="text-sm text-blue-800">Total Findings</div>
                    </div>
                    <div className="bg-orange-50 p-4 rounded">
                      <div className="text-2xl font-bold text-orange-600">{selectedAudit.corrective_actions.length}</div>
                      <div className="text-sm text-orange-800">Corrective Actions</div>
                    </div>
                  </div>
                  
                  {selectedAudit.findings.length > 0 && (
                    <div>
                      <h6 className="font-medium text-gray-800 mb-2">Findings:</h6>
                      <div className="space-y-2">
                        {selectedAudit.findings.map((finding) => (
                          <div key={finding.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center">
                              <div className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mr-2 ${getSeverityColor(finding.severity)}`}>
                                {finding.severity.toUpperCase()}
                              </div>
                              <span className="text-sm">{finding.description}</span>
                            </div>
                            <div className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(finding.status)}`}>
                              {finding.status.replace('_', ' ').toUpperCase()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Completed Date:</span>
                      <div className="font-medium">
                        {selectedAudit.completed_date ? new Date(selectedAudit.completed_date).toLocaleDateString() : 'Not completed'}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600">Next Audit:</span>
                      <div className="font-medium">{new Date(selectedAudit.next_audit_date).toLocaleDateString()}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Audit Popup */}
      {showEditAuditPopup && selectedAudit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Edit Safety Audit</h3>
                <button
                  onClick={() => {
                    setShowEditAuditPopup(false)
                    setSelectedAudit(null)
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
                    Audit Title
                  </label>
                  <input
                    type="text"
                    value={editAuditFormData.title}
                    onChange={(e) => setEditAuditFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Audit Type
                  </label>
                  <select
                    value={editAuditFormData.audit_type}
                    onChange={(e) => setEditAuditFormData(prev => ({ ...prev, audit_type: e.target.value as SafetyAudit['audit_type'] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="routine">Routine</option>
                    <option value="incident">Incident</option>
                    <option value="regulatory">Regulatory</option>
                    <option value="emergency_drill">Emergency Drill</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Auditor
                  </label>
                  <input
                    type="text"
                    value={editAuditFormData.auditor}
                    onChange={(e) => setEditAuditFormData(prev => ({ ...prev, auditor: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Audit Score
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={editAuditFormData.score}
                      onChange={(e) => setEditAuditFormData(prev => ({ ...prev, score: e.target.value }))}
                      placeholder="85"
                      min="0"
                      max="100"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Next Audit Date
                  </label>
                  <input
                    type="date"
                    value={editAuditFormData.next_audit_date}
                    onChange={(e) => setEditAuditFormData(prev => ({ ...prev, next_audit_date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowEditAuditPopup(false)
                    setSelectedAudit(null)
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEditAudit}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Certification Popup */}
      {showAddCertificationPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Add Certification</h3>
                <button
                  onClick={() => {
                    setShowAddCertificationPopup(false)
                    setAddCertificationFormData({
                      user_id: '',
                      user_name: '',
                      certification_type: 'pilot',
                      certificate_name: '',
                      certificate_number: '',
                      issue_date: '',
                      expiry_date: '',
                      issuing_authority: ''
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
                    User Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={addCertificationFormData.user_name}
                    onChange={(e) => setAddCertificationFormData(prev => ({ ...prev, user_name: e.target.value }))}
                    placeholder="Enter user name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Certification Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={addCertificationFormData.certification_type}
                    onChange={(e) => setAddCertificationFormData(prev => ({ ...prev, certification_type: e.target.value as Certification['certification_type'] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="pilot">Pilot</option>
                    <option value="instructor">Instructor</option>
                    <option value="mechanic">Mechanic</option>
                    <option value="dispatcher">Dispatcher</option>
                    <option value="medical">Medical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Certificate Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={addCertificationFormData.certificate_name}
                    onChange={(e) => setAddCertificationFormData(prev => ({ ...prev, certificate_name: e.target.value }))}
                    placeholder="e.g., Private Pilot Certificate"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Certificate Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={addCertificationFormData.certificate_number}
                    onChange={(e) => setAddCertificationFormData(prev => ({ ...prev, certificate_number: e.target.value }))}
                    placeholder="e.g., PPC-123456"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Issue Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={addCertificationFormData.issue_date}
                      onChange={(e) => setAddCertificationFormData(prev => ({ ...prev, issue_date: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Expiry Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={addCertificationFormData.expiry_date}
                      onChange={(e) => setAddCertificationFormData(prev => ({ ...prev, expiry_date: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Issuing Authority <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={addCertificationFormData.issuing_authority}
                    onChange={(e) => setAddCertificationFormData(prev => ({ ...prev, issuing_authority: e.target.value }))}
                    placeholder="e.g., FAA"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowAddCertificationPopup(false)
                    setAddCertificationFormData({
                      user_id: '',
                      user_name: '',
                      certification_type: 'pilot',
                      certificate_name: '',
                      certificate_number: '',
                      issue_date: '',
                      expiry_date: '',
                      issuing_authority: ''
                    })
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmAddCertification}
                  disabled={!addCertificationFormData.user_name || !addCertificationFormData.certificate_name || !addCertificationFormData.certificate_number || !addCertificationFormData.issue_date || !addCertificationFormData.expiry_date || !addCertificationFormData.issuing_authority}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Add Certification
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Certification Preview Popup */}
      {showCertificationPreviewPopup && selectedCertification && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Certification Preview</h3>
                <button
                  onClick={() => {
                    setShowCertificationPreviewPopup(false)
                    setSelectedCertification(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">{selectedCertification.certificate_name}</h4>
                    <p className="text-sm text-gray-600 mt-1">Certificate ID: {selectedCertification.id}</p>
                  </div>
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedCertification.status)}`}>
                    {selectedCertification.status.replace('_', ' ').toUpperCase()}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">User:</span>
                    <div className="font-medium">{selectedCertification.user_name}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Type:</span>
                    <div className="font-medium">{selectedCertification.certification_type.toUpperCase()}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Certificate #:</span>
                    <div className="font-medium">{selectedCertification.certificate_number}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Authority:</span>
                    <div className="font-medium">{selectedCertification.issuing_authority}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white border rounded-lg p-6">
                <h5 className="font-semibold text-gray-900 mb-4">Certification Details</h5>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-4 rounded">
                      <div className="text-2xl font-bold text-blue-600">{selectedCertification.documents.length}</div>
                      <div className="text-sm text-blue-800">Documents</div>
                    </div>
                    <div className="bg-orange-50 p-4 rounded">
                      <div className="text-2xl font-bold text-orange-600">{selectedCertification.reminders_sent}</div>
                      <div className="text-sm text-orange-800">Reminders Sent</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Issue Date:</span>
                      <div className="font-medium">{new Date(selectedCertification.issue_date).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Expiry Date:</span>
                      <div className="font-medium">{new Date(selectedCertification.expiry_date).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Last Verified:</span>
                      <div className="font-medium">{new Date(selectedCertification.last_verified).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">User ID:</span>
                      <div className="font-medium">{selectedCertification.user_id}</div>
                    </div>
                  </div>

                  {selectedCertification.documents.length > 0 && (
                    <div>
                      <h6 className="font-medium text-gray-800 mb-2">Documents:</h6>
                      <div className="space-y-2">
                        {selectedCertification.documents.map((doc, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <span className="text-sm">{doc}</span>
                            <button 
                              onClick={() => handleViewDocument(doc)}
                              className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                            >
                              View
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Certification Popup */}
      {showEditCertificationPopup && selectedCertification && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Edit Certification</h3>
                <button
                  onClick={() => {
                    setShowEditCertificationPopup(false)
                    setSelectedCertification(null)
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
                    User Name
                  </label>
                  <input
                    type="text"
                    value={editCertificationFormData.user_name}
                    onChange={(e) => setEditCertificationFormData(prev => ({ ...prev, user_name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Certification Type
                  </label>
                  <select
                    value={editCertificationFormData.certification_type}
                    onChange={(e) => setEditCertificationFormData(prev => ({ ...prev, certification_type: e.target.value as Certification['certification_type'] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="pilot">Pilot</option>
                    <option value="instructor">Instructor</option>
                    <option value="mechanic">Mechanic</option>
                    <option value="dispatcher">Dispatcher</option>
                    <option value="medical">Medical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Certificate Name
                  </label>
                  <input
                    type="text"
                    value={editCertificationFormData.certificate_name}
                    onChange={(e) => setEditCertificationFormData(prev => ({ ...prev, certificate_name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Certificate Number
                  </label>
                  <input
                    type="text"
                    value={editCertificationFormData.certificate_number}
                    onChange={(e) => setEditCertificationFormData(prev => ({ ...prev, certificate_number: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Issue Date
                    </label>
                    <input
                      type="date"
                      value={editCertificationFormData.issue_date}
                      onChange={(e) => setEditCertificationFormData(prev => ({ ...prev, issue_date: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Expiry Date
                    </label>
                    <input
                      type="date"
                      value={editCertificationFormData.expiry_date}
                      onChange={(e) => setEditCertificationFormData(prev => ({ ...prev, expiry_date: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Issuing Authority
                  </label>
                  <input
                    type="text"
                    value={editCertificationFormData.issuing_authority}
                    onChange={(e) => setEditCertificationFormData(prev => ({ ...prev, issuing_authority: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={editCertificationFormData.status}
                    onChange={(e) => setEditCertificationFormData(prev => ({ ...prev, status: e.target.value as Certification['status'] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                    <option value="expiring_soon">Expiring Soon</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowEditCertificationPopup(false)
                    setSelectedCertification(null)
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEditCertification}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Certification Download Popup */}
      {showCertificationDownloadPopup && selectedCertification && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Download Certification</h3>
                <button
                  onClick={() => {
                    setShowCertificationDownloadPopup(false)
                    setSelectedCertification(null)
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
                  <h4 className="font-medium text-sm text-gray-900 mb-1">{selectedCertification.certificate_name}</h4>
                  <p className="text-xs text-gray-600">{selectedCertification.user_name} - {selectedCertification.certificate_number}</p>
                  <div className="mt-2">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedCertification.status)}`}>
                      {selectedCertification.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Choose Download Format
                </label>
                <div className="space-y-2">
                  <button
                    onClick={() => handleConfirmDownloadCertification('pdf')}
                    className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center space-x-2"
                  >
                    <FileText className="h-4 w-4" />
                    <span>Download as PDF</span>
                  </button>
                  <button
                    onClick={() => handleConfirmDownloadCertification('doc')}
                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center space-x-2"
                  >
                    <FileText className="h-4 w-4" />
                    <span>Download as Word Document</span>
                  </button>
                  <button
                    onClick={() => handleConfirmDownloadCertification('image')}
                    className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download as Image</span>
                  </button>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowCertificationDownloadPopup(false)
                    setSelectedCertification(null)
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

      {/* Document View Popup */}
      {showDocumentViewPopup && (
        <div className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 ${isFullscreen ? 'p-0' : ''}`}>
          <div className={`bg-white rounded-lg shadow-xl w-full mx-4 max-h-[90vh] overflow-hidden flex flex-col ${
            isFullscreen ? 'h-screen w-screen max-w-none mx-0 rounded-none' : 'max-w-4xl'
          }`}>
            <div className="p-6 border-b border-gray-200 flex-shrink-0">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Document Viewer</h3>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleToggleFullscreen}
                    className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                    title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                  >
                    {isFullscreen ? (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h4m-4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m4 0v4m0 0h-4" />
                      </svg>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setShowDocumentViewPopup(false)
                      setSelectedDocument('')
                      setIsFullscreen(false)
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-hidden flex flex-col">
              <div className="bg-gray-50 p-4 border-b border-gray-200 flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">{selectedDocument}</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Certification: {selectedCertification?.certificate_name}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={handleDownloadDocument}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                    >
                      Download
                    </button>
                    <button 
                      onClick={handlePrintDocument}
                      className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 transition"
                    >
                      Print
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 border-b border-gray-200 flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>File Type: PDF</span>
                    <span>Size: 2.4 MB</span>
                    <span>Uploaded: {new Date().toLocaleDateString()}</span>
                  </div>
                  
                  {/* Search Bar */}
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <input
                        type="text"
                        value={documentSearchTerm}
                        onChange={(e) => setDocumentSearchTerm(e.target.value)}
                        placeholder="Search document..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      />
                      <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                    <button
                      onClick={handleSearch}
                      className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                      title="Search (OCR)"
                    >
                      <Search className="h-4 w-4" />
                    </button>
                    {documentSearchTerm && (
                      <button
                        onClick={handleClearSearch}
                        className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                        title="Clear search"
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Search Results */}
              {showSearchResults && (
                <div className="p-4 bg-yellow-50 border-b border-yellow-200 flex-shrink-0">
                  <p className="text-sm text-yellow-800">
                    Found {Math.floor(Math.random() * 5) + 1} matches for "{documentSearchTerm}" in document
                  </p>
                </div>
              )}

              {/* Document Preview Area */}
              <div className="flex-1 overflow-auto bg-gray-100 p-8">
                <div className="max-w-4xl mx-auto">
                  <div 
                    id="document-content"
                    className="bg-white rounded-lg shadow-sm p-6 mx-auto"
                    style={{ 
                      transform: `scale(${zoomLevel / 100})`,
                      transformOrigin: 'center center',
                      transition: 'transform 0.3s ease'
                    }}
                  >
                    <div className="text-center mb-4">
                      <FileText className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <h5 className="text-lg font-medium text-gray-900 mb-2">Document Preview - Page {currentPage}</h5>
                      <p className="text-sm text-gray-600">
                        This is a preview of the {selectedDocument} document.
                        In a real application, this would display the actual document content.
                      </p>
                    </div>
                    
                    {/* Mock Document Content */}
                    <div className="text-left space-y-4">
                      <div className="border-b pb-2">
                        <h6 className="font-semibold text-gray-800">Certificate Information</h6>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Certificate Name:</span>
                          <p className="font-medium">{selectedCertification?.certificate_name}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Certificate Number:</span>
                          <p className="font-medium">{selectedCertification?.certificate_number}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Holder Name:</span>
                          <p className="font-medium">{selectedCertification?.user_name}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Issuing Authority:</span>
                          <p className="font-medium">{selectedCertification?.issuing_authority}</p>
                        </div>
                      </div>
                      
                      <div className="border-t pt-4">
                        <h6 className="font-semibold text-gray-800 mb-2">Certification Details</h6>
                        <div className="bg-blue-50 p-4 rounded">
                          <p className="text-sm text-blue-800">
                            This certifies that the named individual has successfully completed all requirements 
                            for the {selectedCertification?.certification_type} certification and is authorized 
                            to perform all duties and responsibilities associated with this certification.
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Issue Date:</span>
                          <p className="font-medium">
                            {selectedCertification ? new Date(selectedCertification.issue_date).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-600">Expiry Date:</span>
                          <p className="font-medium">
                            {selectedCertification ? new Date(selectedCertification.expiry_date).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="border-t pt-4">
                        <div className="flex justify-between items-center">
                          <div className="text-sm text-gray-600">
                            <p>Authorized Signature</p>
                            <p className="text-xs">Issuing Authority Representative</p>
                          </div>
                          <div className="text-right">
                            <div className="w-32 h-12 border-b-2 border-gray-400 mb-2"></div>
                            <p className="text-xs text-gray-600">Date: {new Date().toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Document Actions */}
              <div className="bg-white border-t border-gray-200 p-4 flex-shrink-0">
                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-600">
                    Page {currentPage} of {totalPages} | Zoom: {zoomLevel}%
                  </div>
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={handlePreviousPage}
                      disabled={currentPage === 1}
                      className={`p-2 text-gray-600 hover:text-gray-900 transition-colors ${
                        currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                      title="Previous page"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button 
                      onClick={handleNextPage}
                      disabled={currentPage === totalPages}
                      className={`p-2 text-gray-600 hover:text-gray-900 transition-colors ${
                        currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                      title="Next page"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                    <button 
                      onClick={handleZoomOut}
                      disabled={zoomLevel <= 50}
                      className={`p-2 text-gray-600 hover:text-gray-900 transition-colors ${
                        zoomLevel <= 50 ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                      title="Zoom out"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <button 
                      onClick={handleZoomIn}
                      disabled={zoomLevel >= 200}
                      className={`p-2 text-gray-600 hover:text-gray-900 transition-colors ${
                        zoomLevel >= 200 ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                      title="Zoom in"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    <button 
                      onClick={() => setZoomLevel(100)}
                      className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                      title="Reset zoom to 100%"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25M9 15h4.5M9 15v4.5m0-4.5l-5.25 5.25" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
