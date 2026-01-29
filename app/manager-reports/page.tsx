'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft,
  DollarSign,
  TrendingUp,
  TrendingDown,
  FileText,
  Download,
  Calendar,
  Filter,
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  CreditCard,
  Receipt,
  Settings,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  PieChart,
  Activity,
  Users,
  Plane,
  Fuel,
  Shield
} from 'lucide-react'

interface FinancialReport {
  id: string
  report_type: 'revenue' | 'expenses' | 'profit_loss' | 'cash_flow' | 'billing' | 'tax'
  title: string
  description: string
  generated_date: string
  period_start: string
  period_end: string
  total_amount: number
  status: 'generated' | 'scheduled' | 'draft'
  file_url: string
  created_by: string
}

interface Payment {
  id: string
  student_id: string
  student_name: string
  amount: number
  payment_type: 'flight_training' | 'ground_school' | 'rental' | 'exam_fee' | 'membership'
  payment_method: 'credit_card' | 'cash' | 'check' | 'bank_transfer'
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded'
  due_date: string
  payment_date: string
  invoice_number: string
  description: string
}

interface BillingSetting {
  id: string
  setting_name: string
  category: 'pricing' | 'payment' | 'invoicing' | 'tax' | 'late_fees'
  value: string | number | boolean
  description: string
  last_updated: string
  updated_by: string
}

interface RevenueData {
  month: string
  flight_training: number
  ground_school: number
  aircraft_rental: number
  exam_fees: number
  membership: number
  total: number
}

interface ExpenseData {
  month: string
  fuel_costs: number
  maintenance: number
  salaries: number
  insurance: number
  facilities: number
  other: number
  total: number
}

export default function ManagerReports() {
  const [reports, setReports] = useState<FinancialReport[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [billingSettings, setBillingSettings] = useState<BillingSetting[]>([])
  const [revenueData, setRevenueData] = useState<RevenueData[]>([])
  const [expenseData, setExpenseData] = useState<ExpenseData[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'reports' | 'payments' | 'billing'>('reports')
  const [searchTerm, setSearchTerm] = useState('')
  const [reportTypeFilter, setReportTypeFilter] = useState('all')
  const [paymentStatusFilter, setPaymentStatusFilter] = useState('all')
  const [showPreviewPopup, setShowPreviewPopup] = useState(false)
  const [showEditPopup, setShowEditPopup] = useState(false)
  const [showDownloadPopup, setShowDownloadPopup] = useState(false)
  const [showGeneratePopup, setShowGeneratePopup] = useState(false)
  const [showProcessPaymentPopup, setShowProcessPaymentPopup] = useState(false)
  const [showPaymentPreviewPopup, setShowPaymentPreviewPopup] = useState(false)
  const [showEditPaymentPopup, setShowEditPaymentPopup] = useState(false)
  const [showAddBillingSettingPopup, setShowAddBillingSettingPopup] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)
  const [selectedReport, setSelectedReport] = useState<FinancialReport | null>(null)
  const [editFormData, setEditFormData] = useState({
    title: '',
    description: '',
    report_type: 'revenue' as FinancialReport['report_type'],
    total_amount: ''
  })
  const [generateFormData, setGenerateFormData] = useState({
    title: '',
    description: '',
    report_type: 'revenue' as FinancialReport['report_type'],
    period_start: '',
    period_end: '',
    total_amount: ''
  })
  const [processPaymentFormData, setProcessPaymentFormData] = useState({
    student_name: '',
    student_id: '',
    amount: '',
    payment_type: 'flight_training' as Payment['payment_type'],
    payment_method: 'credit_card' as Payment['payment_method'],
    invoice_number: '',
    description: '',
    due_date: '',
    card_number: '',
    card_expiry: '',
    card_cvv: '',
    cardholder_name: '',
    billing_address: '',
    billing_city: '',
    billing_state: '',
    billing_zip: '',
    email: '',
    phone: ''
  })
  const [editPaymentFormData, setEditPaymentFormData] = useState({
    student_name: '',
    student_id: '',
    amount: '',
    payment_type: 'flight_training' as Payment['payment_type'],
    payment_method: 'credit_card' as Payment['payment_method'],
    invoice_number: '',
    description: '',
    due_date: '',
    status: 'pending' as Payment['status'],
    email: '',
    phone: ''
  })
  const [addBillingSettingFormData, setAddBillingSettingFormData] = useState({
    setting_name: '',
    category: 'pricing' as BillingSetting['category'],
    value: '',
    description: ''
  })

  useEffect(() => {
    fetchFinancialData()
  }, [])

  const fetchFinancialData = async () => {
    // Mock data for demo
    const mockReports: FinancialReport[] = [
      {
        id: 'report-1',
        report_type: 'revenue',
        title: 'Monthly Revenue Report - January 2026',
        description: 'Comprehensive revenue analysis for January 2026',
        generated_date: '2026-01-31',
        period_start: '2026-01-01',
        period_end: '2026-01-31',
        total_amount: 125000,
        status: 'generated',
        file_url: '/reports/revenue-jan-2026.pdf',
        created_by: 'Sarah Williams'
      },
      {
        id: 'report-2',
        report_type: 'expenses',
        title: 'Monthly Expense Report - January 2026',
        description: 'Detailed expense breakdown for January 2026',
        generated_date: '2026-01-31',
        period_start: '2026-01-01',
        period_end: '2026-01-31',
        total_amount: 89000,
        status: 'generated',
        file_url: '/reports/expenses-jan-2026.pdf',
        created_by: 'Sarah Williams'
      },
      {
        id: 'report-3',
        report_type: 'profit_loss',
        title: 'Profit & Loss Statement - January 2026',
        description: 'Monthly profit and loss statement',
        generated_date: '2026-01-31',
        period_start: '2026-01-01',
        period_end: '2026-01-31',
        total_amount: 36000,
        status: 'generated',
        file_url: '/reports/pl-jan-2026.pdf',
        created_by: 'Sarah Williams'
      }
    ]

    const mockPayments: Payment[] = [
      {
        id: 'payment-1',
        student_id: 'student-1',
        student_name: 'John Smith',
        amount: 2500,
        payment_type: 'flight_training',
        payment_method: 'credit_card',
        status: 'completed',
        due_date: '2026-01-15',
        payment_date: '2026-01-14',
        invoice_number: 'INV-001',
        description: 'Private pilot training package - Phase 1'
      },
      {
        id: 'payment-2',
        student_id: 'student-2',
        student_name: 'Emily Davis',
        amount: 850,
        payment_type: 'ground_school',
        payment_method: 'bank_transfer',
        status: 'pending',
        due_date: '2026-02-01',
        payment_date: '',
        invoice_number: 'INV-002',
        description: 'Ground school course fee'
      },
      {
        id: 'payment-3',
        student_id: 'student-3',
        student_name: 'Michael Johnson',
        amount: 320,
        payment_type: 'rental',
        payment_method: 'cash',
        status: 'completed',
        due_date: '2026-01-20',
        payment_date: '2026-01-19',
        invoice_number: 'INV-003',
        description: 'Aircraft rental - 4 hours Cessna 172'
      }
    ]

    const mockBillingSettings: BillingSetting[] = [
      {
        id: 'setting-1',
        setting_name: 'Hourly Flight Rate',
        category: 'pricing',
        value: 180,
        description: 'Standard hourly rate for flight instruction',
        last_updated: '2026-01-15',
        updated_by: 'Sarah Williams'
      },
      {
        id: 'setting-2',
        setting_name: 'Aircraft Rental Rate',
        category: 'pricing',
        value: 120,
        description: 'Hourly rate for aircraft rental only',
        last_updated: '2026-01-15',
        updated_by: 'Sarah Williams'
      },
      {
        id: 'setting-3',
        setting_name: 'Late Payment Fee',
        category: 'late_fees',
        value: 25,
        description: 'Late payment fee percentage',
        last_updated: '2026-01-10',
        updated_by: 'Sarah Williams'
      }
    ]

    const mockRevenueData: RevenueData[] = [
      { month: 'Jan', flight_training: 75000, ground_school: 15000, aircraft_rental: 20000, exam_fees: 8000, membership: 7000, total: 125000 },
      { month: 'Feb', flight_training: 82000, ground_school: 16000, aircraft_rental: 22000, exam_fees: 9000, membership: 7500, total: 136500 },
      { month: 'Mar', flight_training: 78000, ground_school: 14000, aircraft_rental: 21000, exam_fees: 7500, membership: 7000, total: 127500 }
    ]

    const mockExpenseData: ExpenseData[] = [
      { month: 'Jan', fuel_costs: 25000, maintenance: 15000, salaries: 35000, insurance: 8000, facilities: 4000, other: 2000, total: 89000 },
      { month: 'Feb', fuel_costs: 27000, maintenance: 18000, salaries: 35000, insurance: 8000, facilities: 4000, other: 2500, total: 94500 },
      { month: 'Mar', fuel_costs: 26000, maintenance: 16000, salaries: 35000, insurance: 8000, facilities: 4000, other: 2000, total: 91000 }
    ]

    setReports(mockReports)
    setPayments(mockPayments)
    setBillingSettings(mockBillingSettings)
    setRevenueData(mockRevenueData)
    setExpenseData(mockExpenseData)
    setLoading(false)
  }

  const getReportTypeColor = (type: string) => {
    switch (type) {
      case 'revenue': return 'bg-green-100 text-green-800'
      case 'expenses': return 'bg-red-100 text-red-800'
      case 'profit_loss': return 'bg-blue-100 text-blue-800'
      case 'cash_flow': return 'bg-purple-100 text-purple-800'
      case 'billing': return 'bg-orange-100 text-orange-800'
      case 'tax': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'processing': return 'bg-blue-100 text-blue-800'
      case 'failed': return 'bg-red-100 text-red-800'
      case 'refunded': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'pricing': return 'bg-blue-100 text-blue-800'
      case 'payment': return 'bg-green-100 text-green-800'
      case 'invoicing': return 'bg-purple-100 text-purple-800'
      case 'tax': return 'bg-yellow-100 text-yellow-800'
      case 'late_fees': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const totalRevenue = revenueData.reduce((sum, item) => sum + item.total, 0)
  const totalExpenses = expenseData.reduce((sum, item) => sum + item.total, 0)
  const totalProfit = totalRevenue - totalExpenses
  const outstandingPayments = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0)

  // Handler functions
  const handlePreviewReport = (report: FinancialReport) => {
    setSelectedReport(report)
    setShowPreviewPopup(true)
  }

  const handleEditReport = (report: FinancialReport) => {
    setSelectedReport(report)
    setEditFormData({
      title: report.title,
      description: report.description,
      report_type: report.report_type,
      total_amount: report.total_amount.toString()
    })
    setShowEditPopup(true)
  }

  const handleDownloadReport = (report: FinancialReport) => {
    setSelectedReport(report)
    setShowDownloadPopup(true)
  }

  const handleDeleteReport = (reportId: string) => {
    setReports(prev => prev.filter(report => report.id !== reportId))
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
              total_amount: parseFloat(editFormData.total_amount) || report.total_amount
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

  const handleGenerateReport = () => {
    // Set default dates to current month
    const now = new Date()
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1)
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0)
    
    setGenerateFormData({
      title: '',
      description: '',
      report_type: 'revenue',
      period_start: firstDay.toISOString().split('T')[0],
      period_end: lastDay.toISOString().split('T')[0],
      total_amount: ''
    })
    setShowGeneratePopup(true)
  }

  const handleConfirmGenerate = () => {
    const newReport: FinancialReport = {
      id: `report-${Date.now()}`,
      report_type: generateFormData.report_type,
      title: generateFormData.title,
      description: generateFormData.description,
      generated_date: new Date().toISOString().split('T')[0],
      period_start: generateFormData.period_start,
      period_end: generateFormData.period_end,
      total_amount: parseFloat(generateFormData.total_amount) || Math.floor(Math.random() * 50000) + 50000,
      status: 'generated',
      file_url: `/reports/${generateFormData.report_type}-${Date.now()}.pdf`,
      created_by: 'Sarah Williams'
    }

    setReports(prev => [newReport, ...prev])
    setShowGeneratePopup(false)
    
    // Reset form
    setGenerateFormData({
      title: '',
      description: '',
      report_type: 'revenue',
      period_start: '',
      period_end: '',
      total_amount: ''
    })
  }

  const handleProcessPayment = () => {
    // Set default values
    const now = new Date()
    const dueDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000) // Due in 7 days
    
    setProcessPaymentFormData({
      student_name: '',
      student_id: '',
      amount: '',
      payment_type: 'flight_training',
      payment_method: 'credit_card',
      invoice_number: `INV-${Date.now()}`,
      description: '',
      due_date: dueDate.toISOString().split('T')[0],
      card_number: '',
      card_expiry: '',
      card_cvv: '',
      cardholder_name: '',
      billing_address: '',
      billing_city: '',
      billing_state: '',
      billing_zip: '',
      email: '',
      phone: ''
    })
    setShowProcessPaymentPopup(true)
  }

  const handleConfirmProcessPayment = () => {
    const newPayment: Payment = {
      id: `payment-${Date.now()}`,
      student_id: processPaymentFormData.student_id || `student-${Date.now()}`,
      student_name: processPaymentFormData.student_name,
      amount: parseFloat(processPaymentFormData.amount) || 0,
      payment_type: processPaymentFormData.payment_type,
      payment_method: processPaymentFormData.payment_method,
      status: 'completed',
      due_date: processPaymentFormData.due_date,
      payment_date: new Date().toISOString().split('T')[0],
      invoice_number: processPaymentFormData.invoice_number,
      description: processPaymentFormData.description
    }

    setPayments(prev => [newPayment, ...prev])
    setShowProcessPaymentPopup(false)
    
    // Reset form
    setProcessPaymentFormData({
      student_name: '',
      student_id: '',
      amount: '',
      payment_type: 'flight_training',
      payment_method: 'credit_card',
      invoice_number: '',
      description: '',
      due_date: '',
      card_number: '',
      card_expiry: '',
      card_cvv: '',
      cardholder_name: '',
      billing_address: '',
      billing_city: '',
      billing_state: '',
      billing_zip: '',
      email: '',
      phone: ''
    })
  }

  const handlePreviewPayment = (payment: Payment) => {
    setSelectedPayment(payment)
    setShowPaymentPreviewPopup(true)
  }

  const handleEditPayment = (payment: Payment) => {
    setSelectedPayment(payment)
    setEditPaymentFormData({
      student_name: payment.student_name,
      student_id: payment.student_id,
      amount: payment.amount.toString(),
      payment_type: payment.payment_type,
      payment_method: payment.payment_method,
      invoice_number: payment.invoice_number,
      description: payment.description,
      due_date: payment.due_date,
      status: payment.status,
      email: '', // Would need to be added to Payment interface
      phone: ''  // Would need to be added to Payment interface
    })
    setShowEditPaymentPopup(true)
  }

  const handleSaveEditPayment = () => {
    if (selectedPayment) {
      setPayments(prev => prev.map(payment => 
        payment.id === selectedPayment.id 
          ? {
              ...payment,
              student_name: editPaymentFormData.student_name,
              student_id: editPaymentFormData.student_id,
              amount: parseFloat(editPaymentFormData.amount) || payment.amount,
              payment_type: editPaymentFormData.payment_type,
              payment_method: editPaymentFormData.payment_method,
              invoice_number: editPaymentFormData.invoice_number,
              description: editPaymentFormData.description,
              due_date: editPaymentFormData.due_date,
              status: editPaymentFormData.status
            }
          : payment
      ))
      setShowEditPaymentPopup(false)
      setSelectedPayment(null)
    }
  }

  const handleProcessPaymentAction = (payment: Payment) => {
    // Update payment status to completed
    setPayments(prev => prev.map(p => 
      p.id === payment.id 
        ? { ...p, status: 'completed', payment_date: new Date().toISOString().split('T')[0] }
        : p
    ))
  }

  const handleAddBillingSetting = () => {
    // Reset form and open popup
    setAddBillingSettingFormData({
      setting_name: '',
      category: 'pricing',
      value: '',
      description: ''
    })
    setShowAddBillingSettingPopup(true)
  }

  const handleConfirmAddBillingSetting = () => {
    const newSetting: BillingSetting = {
      id: `setting-${Date.now()}`,
      setting_name: addBillingSettingFormData.setting_name,
      category: addBillingSettingFormData.category,
      value: addBillingSettingFormData.value,
      description: addBillingSettingFormData.description,
      last_updated: new Date().toISOString(),
      updated_by: 'Sarah Williams'
    }

    setBillingSettings(prev => [newSetting, ...prev])
    setShowAddBillingSettingPopup(false)
    
    // Reset form
    setAddBillingSettingFormData({
      setting_name: '',
      category: 'pricing',
      value: '',
      description: ''
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading financial data...</p>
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
            <h1 className="text-xl font-semibold text-gray-900">Financial Reports</h1>
          </div>
          <div>
            {/* Gear icon removed */}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Financial Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Revenue</span>
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-green-600">${totalRevenue.toLocaleString()}</div>
            <div className="text-xs text-gray-500 mt-1">This quarter</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Expenses</span>
              <TrendingDown className="h-5 w-5 text-red-600" />
            </div>
            <div className="text-3xl font-bold text-red-600">${totalExpenses.toLocaleString()}</div>
            <div className="text-xs text-gray-500 mt-1">This quarter</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Net Profit</span>
              <DollarSign className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-blue-600">${totalProfit.toLocaleString()}</div>
            <div className="text-xs text-gray-500 mt-1">This quarter</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Outstanding</span>
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-orange-600">${outstandingPayments.toLocaleString()}</div>
            <div className="text-xs text-gray-500 mt-1">Pending payments</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('reports')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'reports'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <FileText className="h-4 w-4" />
                <span>View Reports</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('payments')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'payments'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <CreditCard className="h-4 w-4" />
                <span>Process Payments</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('billing')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'billing'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Settings className="h-4 w-4" />
                <span>Billing Settings</span>
              </div>
            </button>
          </div>
        </div>

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            {/* Revenue & Expense Charts */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">Revenue Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Plane className="h-4 w-4 text-blue-600 mr-2" />
                      <span className="text-sm">Flight Training</span>
                    </div>
                    <span className="font-medium">${revenueData[0]?.flight_training.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-green-600 mr-2" />
                      <span className="text-sm">Ground School</span>
                    </div>
                    <span className="font-medium">${revenueData[0]?.ground_school.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Receipt className="h-4 w-4 text-purple-600 mr-2" />
                      <span className="text-sm">Aircraft Rental</span>
                    </div>
                    <span className="font-medium">${revenueData[0]?.aircraft_rental.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FileText className="h-4 w-4 text-orange-600 mr-2" />
                      <span className="text-sm">Exam Fees</span>
                    </div>
                    <span className="font-medium">${revenueData[0]?.exam_fees.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Activity className="h-4 w-4 text-gray-600 mr-2" />
                      <span className="text-sm">Membership</span>
                    </div>
                    <span className="font-medium">${revenueData[0]?.membership.toLocaleString() || 0}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">Expense Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Fuel className="h-4 w-4 text-red-600 mr-2" />
                      <span className="text-sm">Fuel Costs</span>
                    </div>
                    <span className="font-medium">${expenseData[0]?.fuel_costs.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Settings className="h-4 w-4 text-orange-600 mr-2" />
                      <span className="text-sm">Maintenance</span>
                    </div>
                    <span className="font-medium">${expenseData[0]?.maintenance.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-blue-600 mr-2" />
                      <span className="text-sm">Salaries</span>
                    </div>
                    <span className="font-medium">${expenseData[0]?.salaries.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Shield className="h-4 w-4 text-green-600 mr-2" />
                      <span className="text-sm">Insurance</span>
                    </div>
                    <span className="font-medium">${expenseData[0]?.insurance.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <BarChart3 className="h-4 w-4 text-purple-600 mr-2" />
                      <span className="text-sm">Facilities</span>
                    </div>
                    <span className="font-medium">${expenseData[0]?.facilities.toLocaleString() || 0}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Reports List */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b flex justify-between items-center">
                <h2 className="text-lg font-semibold">Generated Reports</h2>
                <div className="flex items-center space-x-2">
                  <select
                    value={reportTypeFilter}
                    onChange={(e) => setReportTypeFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Types</option>
                    <option value="revenue">Revenue</option>
                    <option value="expenses">Expenses</option>
                    <option value="profit_loss">Profit & Loss</option>
                    <option value="cash_flow">Cash Flow</option>
                  </select>
                  <button 
                    onClick={handleGenerateReport}
                    className="px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition flex items-center space-x-2"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Generate Report</span>
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Report</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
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
                            {report.report_type.replace('_', ' ').toUpperCase()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(report.period_start).toLocaleDateString()} - {new Date(report.period_end).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ${report.total_amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(report.generated_date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button 
                              onClick={() => handlePreviewReport(report)}
                              className="text-blue-600 hover:text-blue-900"
                              title="Preview"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => handleDownloadReport(report)}
                              className="text-green-600 hover:text-green-900"
                              title="Download"
                            >
                              <Download className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => handleEditReport(report)}
                              className="text-gray-600 hover:text-gray-900"
                              title="Edit"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteReport(report.id)}
                              className="text-red-600 hover:text-red-900"
                              title="Delete"
                            >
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
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Payment Processing</h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  {payments.filter(p => p.status === 'pending').length} pending
                </span>
                <button 
                  onClick={handleProcessPayment}
                  className="px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Process Payment</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="p-4 border-b">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search payments..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                    />
                  </div>
                  <select
                    value={paymentStatusFilter}
                    onChange={(e) => setPaymentStatusFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {payments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{payment.student_name}</div>
                          <div className="text-sm text-gray-500">{payment.invoice_number}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{payment.payment_type.replace('_', ' ')}</div>
                          <div className="text-xs text-gray-500">{payment.description}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ${payment.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {payment.payment_method.replace('_', ' ')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPaymentStatusColor(payment.status)}`}>
                            {payment.status.toUpperCase()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(payment.due_date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button 
                              onClick={() => handlePreviewPayment(payment)}
                              className="text-blue-600 hover:text-blue-900"
                              title="Preview"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            {payment.status === 'pending' && (
                              <button 
                                onClick={() => handleProcessPaymentAction(payment)}
                                className="text-green-600 hover:text-green-900"
                                title="Process Payment"
                              >
                                <CheckCircle className="h-4 w-4" />
                              </button>
                            )}
                            <button 
                              onClick={() => handleEditPayment(payment)}
                              className="text-gray-600 hover:text-gray-900"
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

        {/* Billing Settings Tab */}
        {activeTab === 'billing' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Billing Settings</h2>
              <button 
                onClick={handleAddBillingSetting}
                className="px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Setting</span>
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {billingSettings.map((setting) => (
                <div key={setting.id} className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{setting.setting_name}</h3>
                    <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(setting.category)}`}>
                      {setting.category.replace('_', ' ').toUpperCase()}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Value:</span>
                      <span className="ml-2 text-lg font-bold text-gray-900">
                        {typeof setting.value === 'boolean' ? (setting.value ? 'Enabled' : 'Disabled') : 
                         typeof setting.value === 'number' ? `$${setting.value}` : setting.value}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">{setting.description}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>Updated: {new Date(setting.last_updated).toLocaleDateString()}</span>
                      <span>By: {setting.updated_by}</span>
                    </div>
                  </div>
                  <div className="flex justify-end space-x-2 mt-4">
                    <button className="text-gray-600 hover:text-gray-900">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Preview Report Popup */}
      {showPreviewPopup && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Report Preview</h3>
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
                    {selectedReport.report_type.replace('_', ' ').toUpperCase()}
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
                    <span className="text-gray-600">Total Amount:</span>
                    <div className="font-medium text-lg">${selectedReport.total_amount.toLocaleString()}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Status:</span>
                    <div className="font-medium">{selectedReport.status}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white border rounded-lg p-6">
                <h5 className="font-semibold text-gray-900 mb-4">Sample Report Content</h5>
                
                {selectedReport.report_type === 'revenue' && (
                  <div className="space-y-6">
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Revenue Breakdown - January 2026</h6>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Flight Training</span>
                          <span className="font-medium">$75,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Ground School</span>
                          <span className="font-medium">$15,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Aircraft Rental</span>
                          <span className="font-medium">$20,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Exam Fees</span>
                          <span className="font-medium">$8,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                          <span className="text-sm text-gray-600">Membership Fees</span>
                          <span className="font-medium">$7,000</span>
                        </div>
                        <div className="flex justify-between items-center pt-3 border-t-2 border-gray-300">
                          <span className="font-semibold text-gray-800">Total Revenue</span>
                          <span className="font-bold text-lg text-green-600">$125,000</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Monthly Comparison</h6>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="bg-gray-50 p-3 rounded">
                          <div className="text-xs text-gray-600">November</div>
                          <div className="font-semibold">$118,000</div>
                        </div>
                        <div className="bg-gray-50 p-3 rounded">
                          <div className="text-xs text-gray-600">December</div>
                          <div className="font-semibold">$122,000</div>
                        </div>
                        <div className="bg-blue-50 p-3 rounded border border-blue-200">
                          <div className="text-xs text-blue-600">January</div>
                          <div className="font-semibold text-blue-600">$125,000</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedReport.report_type === 'expenses' && (
                  <div className="space-y-6">
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Expense Breakdown - January 2026</h6>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Fuel Costs</span>
                          <span className="font-medium">$25,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Maintenance</span>
                          <span className="font-medium">$15,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Salaries</span>
                          <span className="font-medium">$35,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Insurance</span>
                          <span className="font-medium">$8,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Facilities</span>
                          <span className="font-medium">$4,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                          <span className="text-sm text-gray-600">Other Expenses</span>
                          <span className="font-medium">$2,000</span>
                        </div>
                        <div className="flex justify-between items-center pt-3 border-t-2 border-gray-300">
                          <span className="font-semibold text-gray-800">Total Expenses</span>
                          <span className="font-bold text-lg text-red-600">$89,000</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Expense Analysis</h6>
                      <div className="bg-red-50 p-4 rounded">
                        <div className="text-sm text-red-800">
                          <div className="mb-2">• Fuel costs increased by 8% from previous month</div>
                          <div className="mb-2">• Maintenance expenses within budget</div>
                          <div>• Salaries represent 39% of total expenses</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedReport.report_type === 'profit_loss' && (
                  <div className="space-y-6">
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Profit & Loss Statement - January 2026</h6>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center py-2">
                          <span className="text-sm font-medium text-gray-700">Total Revenue</span>
                          <span className="font-medium text-green-600">$125,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                          <span className="text-sm font-medium text-gray-700">Total Expenses</span>
                          <span className="font-medium text-red-600">($89,000)</span>
                        </div>
                        <div className="flex justify-between items-center pt-3 pb-2 border-t-2 border-gray-300">
                          <span className="font-semibold text-gray-800">Net Profit</span>
                          <span className="font-bold text-lg text-blue-600">$36,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 text-sm text-gray-600">
                          <span>Profit Margin</span>
                          <span className="font-medium">28.8%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Quarterly Performance</h6>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="bg-gray-50 p-3 rounded">
                          <div className="text-xs text-gray-600">Q4 2025</div>
                          <div className="font-semibold">$98,000</div>
                          <div className="text-xs text-green-600">24.5%</div>
                        </div>
                        <div className="bg-gray-50 p-3 rounded">
                          <div className="text-xs text-gray-600">Q1 2026</div>
                          <div className="font-semibold">$36,000</div>
                          <div className="text-xs text-blue-600">28.8%</div>
                        </div>
                        <div className="bg-green-50 p-3 rounded border border-green-200">
                          <div className="text-xs text-green-600">Target</div>
                          <div className="font-semibold text-green-600">$40,000</div>
                          <div className="text-xs text-green-600">30.0%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedReport.report_type === 'cash_flow' && (
                  <div className="space-y-6">
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Cash Flow Analysis - January 2026</h6>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Cash Inflows</span>
                          <span className="font-medium text-green-600">$128,500</span>
                        </div>
                        <div className="flex justify-between items-center py-2 pl-4">
                          <span className="text-xs text-gray-500">• Flight Training</span>
                          <span className="text-sm">$75,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 pl-4">
                          <span className="text-xs text-gray-500">• Previous Month Collections</span>
                          <span className="text-sm">$3,500</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Cash Outflows</span>
                          <span className="font-medium text-red-600">($91,200)</span>
                        </div>
                        <div className="flex justify-between items-center py-2 pl-4">
                          <span className="text-xs text-gray-500">• Operating Expenses</span>
                          <span className="text-sm">$89,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 pl-4">
                          <span className="text-xs text-gray-500">• Equipment Purchase</span>
                          <span className="text-sm">$2,200</span>
                        </div>
                        <div className="flex justify-between items-center pt-3 border-t-2 border-gray-300">
                          <span className="font-semibold text-gray-800">Net Cash Flow</span>
                          <span className="font-bold text-lg text-blue-600">$37,300</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Cash Position</h6>
                      <div className="bg-blue-50 p-4 rounded">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-blue-800">Beginning Balance</span>
                          <span className="font-medium">$145,000</span>
                        </div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-blue-800">Net Cash Flow</span>
                          <span className="font-medium text-green-600">+$37,300</span>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-blue-200">
                          <span className="font-semibold text-blue-800">Ending Balance</span>
                          <span className="font-bold text-lg text-blue-600">$182,300</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedReport.report_type === 'billing' && (
                  <div className="space-y-6">
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Billing Summary - January 2026</h6>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Total Invoices Generated</span>
                          <span className="font-medium">234</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Total Billed Amount</span>
                          <span className="font-medium">$125,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Amount Collected</span>
                          <span className="font-medium text-green-600">$110,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Outstanding Payments</span>
                          <span className="font-medium text-orange-600">$15,000</span>
                        </div>
                        <div className="flex justify-between items-center pt-3 border-t-2 border-gray-300">
                          <span className="font-semibold text-gray-800">Collection Rate</span>
                          <span className="font-bold text-lg text-blue-600">88.0%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Aging Report</h6>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center py-1">
                          <span className="text-sm text-gray-600">Current (0-30 days)</span>
                          <span className="font-medium text-green-600">$8,500</span>
                        </div>
                        <div className="flex justify-between items-center py-1">
                          <span className="text-sm text-gray-600">31-60 days</span>
                          <span className="font-medium text-orange-600">$4,200</span>
                        </div>
                        <div className="flex justify-between items-center py-1">
                          <span className="text-sm text-gray-600">61-90 days</span>
                          <span className="font-medium text-red-600">$1,800</span>
                        </div>
                        <div className="flex justify-between items-center py-1">
                          <span className="text-sm text-gray-600">Over 90 days</span>
                          <span className="font-medium text-red-600">$500</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedReport.report_type === 'tax' && (
                  <div className="space-y-6">
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Tax Summary - Q1 2026</h6>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Gross Revenue</span>
                          <span className="font-medium">$125,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Taxable Revenue</span>
                          <span className="font-medium">$118,000</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Sales Tax (6.5%)</span>
                          <span className="font-medium">$7,670</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">Federal Tax Withholding</span>
                          <span className="font-medium">$28,500</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-gray-600">State Tax Withholding</span>
                          <span className="font-medium">$8,200</span>
                        </div>
                        <div className="flex justify-between items-center pt-3 border-t-2 border-gray-300">
                          <span className="font-semibold text-gray-800">Total Tax Liability</span>
                          <span className="font-bold text-lg text-red-600">$44,370</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h6 className="font-medium text-gray-800 mb-3">Tax Payments</h6>
                      <div className="bg-yellow-50 p-4 rounded">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-yellow-800">Q1 Estimated Payment</span>
                            <span className="font-medium">$44,370</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-yellow-800">Due Date</span>
                            <span className="font-medium">April 15, 2026</span>
                          </div>
                          <div className="flex justify-between pt-2 border-t border-yellow-200">
                            <span className="text-yellow-800">Status</span>
                            <span className="font-medium text-yellow-600">Pending</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Report Type
                  </label>
                  <select
                    value={editFormData.report_type}
                    onChange={(e) => setEditFormData(prev => ({ ...prev, report_type: e.target.value as FinancialReport['report_type'] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="revenue">Revenue</option>
                    <option value="expenses">Expenses</option>
                    <option value="profit_loss">Profit & Loss</option>
                    <option value="cash_flow">Cash Flow</option>
                    <option value="billing">Billing</option>
                    <option value="tax">Tax</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Total Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      value={editFormData.total_amount}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, total_amount: e.target.value }))}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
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
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Save Changes
                </button>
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
                      {selectedReport.report_type.replace('_', ' ').toUpperCase()}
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

      {/* Generate Report Popup */}
      {showGeneratePopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Generate New Report</h3>
                <button
                  onClick={() => {
                    setShowGeneratePopup(false)
                    setGenerateFormData({
                      title: '',
                      description: '',
                      report_type: 'revenue',
                      period_start: '',
                      period_end: '',
                      total_amount: ''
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
                    placeholder="e.g., Monthly Revenue Report"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={generateFormData.description}
                    onChange={(e) => setGenerateFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Brief description of the report..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Report Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={generateFormData.report_type}
                    onChange={(e) => setGenerateFormData(prev => ({ ...prev, report_type: e.target.value as FinancialReport['report_type'] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="revenue">Revenue Report</option>
                    <option value="expenses">Expense Report</option>
                    <option value="profit_loss">Profit & Loss Statement</option>
                    <option value="cash_flow">Cash Flow Report</option>
                    <option value="billing">Billing Report</option>
                    <option value="tax">Tax Report</option>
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
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Total Amount <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      value={generateFormData.total_amount}
                      onChange={(e) => setGenerateFormData(prev => ({ ...prev, total_amount: e.target.value }))}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-sm text-blue-900 mb-2">Report Summary</h4>
                  <div className="text-xs text-blue-700 space-y-1">
                    <div>• Type: {generateFormData.report_type.replace('_', ' ').toUpperCase()}</div>
                    <div>• Period: {generateFormData.period_start || 'Not set'} to {generateFormData.period_end || 'Not set'}</div>
                    <div>• Amount: ${generateFormData.total_amount || '0.00'}</div>
                    <div>• Generated: Today</div>
                    <div>• Status: Will be generated immediately</div>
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
                      report_type: 'revenue',
                      period_start: '',
                      period_end: '',
                      total_amount: ''
                    })
                  }}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmGenerate}
                  disabled={!generateFormData.title || !generateFormData.description || !generateFormData.period_start || !generateFormData.period_end || !generateFormData.total_amount}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Preview Popup */}
      {showPaymentPreviewPopup && selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-gray-900">Payment Details</h3>
                <button 
                  onClick={() => {
                    setShowPaymentPreviewPopup(false)
                    setSelectedPayment(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-6">
                {/* Student Information */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-3">Student Information</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Student Name:</span>
                        <p className="font-medium text-gray-900">{selectedPayment.student_name}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Student ID:</span>
                        <p className="font-medium text-gray-900">{selectedPayment.student_id}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Information */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-3">Payment Information</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Invoice Number:</span>
                        <span className="font-medium text-gray-900">{selectedPayment.invoice_number}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment Type:</span>
                        <span className="font-medium text-gray-900">{selectedPayment.payment_type.replace('_', ' ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment Method:</span>
                        <span className="font-medium text-gray-900">{selectedPayment.payment_method.replace('_', ' ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Amount:</span>
                        <span className="font-medium text-lg text-blue-600">${selectedPayment.amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPaymentStatusColor(selectedPayment.status)}`}>
                          {selectedPayment.status.toUpperCase()}
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Due Date:</span>
                        <span className="font-medium text-gray-900">{new Date(selectedPayment.due_date).toLocaleDateString()}</span>
                      </div>
                      {selectedPayment.payment_date && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Payment Date:</span>
                          <span className="font-medium text-gray-900">{new Date(selectedPayment.payment_date).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Description */}
                {selectedPayment.description && (
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-3">Description</h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-700">{selectedPayment.description}</p>
                    </div>
                  </div>
                )}

                {/* Payment Timeline */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-3">Payment Timeline</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">Invoice Created</p>
                          <p className="text-xs text-gray-600">{new Date(selectedPayment.due_date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      {selectedPayment.status === 'completed' && selectedPayment.payment_date && (
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">Payment Completed</p>
                            <p className="text-xs text-gray-600">{new Date(selectedPayment.payment_date).toLocaleDateString()}</p>
                          </div>
                        </div>
                      )}
                      {selectedPayment.status === 'pending' && (
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">Payment Pending</p>
                            <p className="text-xs text-gray-600">Awaiting processing</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end space-x-3">
                <button 
                  onClick={() => {
                    setShowPaymentPreviewPopup(false)
                    setSelectedPayment(null)
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Close
                </button>
                {selectedPayment.status === 'pending' && (
                  <button 
                    onClick={() => {
                      handleProcessPaymentAction(selectedPayment)
                      setShowPaymentPreviewPopup(false)
                      setSelectedPayment(null)
                    }}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    Process Payment
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Payment Popup */}
      {showEditPaymentPopup && selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-gray-900">Edit Payment</h3>
                <button 
                  onClick={() => {
                    setShowEditPaymentPopup(false)
                    setSelectedPayment(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Student Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editPaymentFormData.student_name}
                    onChange={(e) => setEditPaymentFormData(prev => ({ ...prev, student_name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Student ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editPaymentFormData.student_id}
                    onChange={(e) => setEditPaymentFormData(prev => ({ ...prev, student_id: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      value={editPaymentFormData.amount}
                      onChange={(e) => setEditPaymentFormData(prev => ({ ...prev, amount: e.target.value }))}
                      step="0.01"
                      min="0"
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Payment Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={editPaymentFormData.payment_type}
                      onChange={(e) => setEditPaymentFormData(prev => ({ ...prev, payment_type: e.target.value as Payment['payment_type'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="flight_training">Flight Training</option>
                      <option value="ground_school">Ground School</option>
                      <option value="rental">Aircraft Rental</option>
                      <option value="exam_fee">Exam Fee</option>
                      <option value="membership">Membership</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Payment Method <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={editPaymentFormData.payment_method}
                      onChange={(e) => setEditPaymentFormData(prev => ({ ...prev, payment_method: e.target.value as Payment['payment_method'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="credit_card">Credit Card</option>
                      <option value="cash">Cash</option>
                      <option value="check">Check</option>
                      <option value="bank_transfer">Bank Transfer</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Invoice Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editPaymentFormData.invoice_number}
                      onChange={(e) => setEditPaymentFormData(prev => ({ ...prev, invoice_number: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={editPaymentFormData.status}
                      onChange={(e) => setEditPaymentFormData(prev => ({ ...prev, status: e.target.value as Payment['status'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="completed">Completed</option>
                      <option value="failed">Failed</option>
                      <option value="refunded">Refunded</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Due Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={editPaymentFormData.due_date}
                    onChange={(e) => setEditPaymentFormData(prev => ({ ...prev, due_date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={editPaymentFormData.description}
                    onChange={(e) => setEditPaymentFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end space-x-3">
                <button 
                  onClick={() => {
                    setShowEditPaymentPopup(false)
                    setSelectedPayment(null)
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveEditPayment}
                  disabled={
                    !editPaymentFormData.student_name || 
                    !editPaymentFormData.student_id || 
                    !editPaymentFormData.amount || 
                    !editPaymentFormData.invoice_number || 
                    !editPaymentFormData.due_date
                  }
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Process Payment Popup */}
      {showProcessPaymentPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-gray-900">Process Payment</h3>
                <button 
                  onClick={() => {
                    setShowProcessPaymentPopup(false)
                    setProcessPaymentFormData({
                      student_name: '',
                      student_id: '',
                      amount: '',
                      payment_type: 'flight_training',
                      payment_method: 'credit_card',
                      invoice_number: '',
                      description: '',
                      due_date: '',
                      card_number: '',
                      card_expiry: '',
                      card_cvv: '',
                      cardholder_name: '',
                      billing_address: '',
                      billing_city: '',
                      billing_state: '',
                      billing_zip: '',
                      email: '',
                      phone: ''
                    })
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-6">
                {/* Student Information */}
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-gray-900 border-b pb-2">Student Information</h4>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Student Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={processPaymentFormData.student_name}
                      onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, student_name: e.target.value }))}
                      placeholder="Enter student name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Student ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={processPaymentFormData.student_id}
                      onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, student_id: e.target.value }))}
                      placeholder="Enter student ID"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={processPaymentFormData.email}
                      onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="student@example.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={processPaymentFormData.phone}
                      onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="(555) 123-4567"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Payment Details */}
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-gray-900 border-b pb-2">Payment Details</h4>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Amount <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                      <input
                        type="number"
                        value={processPaymentFormData.amount}
                        onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, amount: e.target.value }))}
                        placeholder="0.00"
                        step="0.01"
                        min="0"
                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Payment Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={processPaymentFormData.payment_type}
                      onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, payment_type: e.target.value as Payment['payment_type'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="flight_training">Flight Training</option>
                      <option value="ground_school">Ground School</option>
                      <option value="rental">Aircraft Rental</option>
                      <option value="exam_fee">Exam Fee</option>
                      <option value="membership">Membership</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Payment Method <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={processPaymentFormData.payment_method}
                      onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, payment_method: e.target.value as Payment['payment_method'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="credit_card">Credit Card</option>
                      <option value="cash">Cash</option>
                      <option value="check">Check</option>
                      <option value="bank_transfer">Bank Transfer</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Invoice Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={processPaymentFormData.invoice_number}
                      onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, invoice_number: e.target.value }))}
                      placeholder="INV-12345"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Due Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={processPaymentFormData.due_date}
                      onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, due_date: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      value={processPaymentFormData.description}
                      onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Payment description..."
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Credit Card Information - Only show if credit card is selected */}
              {processPaymentFormData.payment_method === 'credit_card' && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="text-lg font-medium text-gray-900 border-b pb-2 mb-4">Credit Card Information</h4>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Card Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={processPaymentFormData.card_number}
                        onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, card_number: e.target.value }))}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Cardholder Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={processPaymentFormData.cardholder_name}
                        onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, cardholder_name: e.target.value }))}
                        placeholder="John Doe"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Expiry Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={processPaymentFormData.card_expiry}
                          onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, card_expiry: e.target.value }))}
                          placeholder="MM/YY"
                          maxLength={5}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          CVV <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={processPaymentFormData.card_cvv}
                          onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, card_cvv: e.target.value }))}
                          placeholder="123"
                          maxLength={4}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    {/* Billing Address */}
                    <div className="col-span-2">
                      <h5 className="text-md font-medium text-gray-900 mb-3">Billing Address</h5>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Street Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={processPaymentFormData.billing_address}
                            onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, billing_address: e.target.value }))}
                            placeholder="123 Main St"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            City <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={processPaymentFormData.billing_city}
                            onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, billing_city: e.target.value }))}
                            placeholder="New York"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            State <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={processPaymentFormData.billing_state}
                            onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, billing_state: e.target.value }))}
                            placeholder="NY"
                            maxLength={2}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            ZIP Code <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={processPaymentFormData.billing_zip}
                            onChange={(e) => setProcessPaymentFormData(prev => ({ ...prev, billing_zip: e.target.value }))}
                            placeholder="10001"
                            maxLength={10}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Summary */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-lg font-medium text-gray-900 mb-3">Payment Summary</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Student:</span>
                      <span className="font-medium">{processPaymentFormData.student_name || 'Not specified'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Type:</span>
                      <span className="font-medium">{processPaymentFormData.payment_type.replace('_', ' ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method:</span>
                      <span className="font-medium">{processPaymentFormData.payment_method.replace('_', ' ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Invoice:</span>
                      <span className="font-medium">{processPaymentFormData.invoice_number}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-2 border-t">
                      <span>Total Amount:</span>
                      <span className="text-blue-600">${processPaymentFormData.amount || '0.00'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end space-x-3">
                <button 
                  onClick={() => {
                    setShowProcessPaymentPopup(false)
                    setProcessPaymentFormData({
                      student_name: '',
                      student_id: '',
                      amount: '',
                      payment_type: 'flight_training',
                      payment_method: 'credit_card',
                      invoice_number: '',
                      description: '',
                      due_date: '',
                      card_number: '',
                      card_expiry: '',
                      card_cvv: '',
                      cardholder_name: '',
                      billing_address: '',
                      billing_city: '',
                      billing_state: '',
                      billing_zip: '',
                      email: '',
                      phone: ''
                    })
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleConfirmProcessPayment}
                  disabled={
                    !processPaymentFormData.student_name || 
                    !processPaymentFormData.student_id || 
                    !processPaymentFormData.amount || 
                    !processPaymentFormData.invoice_number || 
                    !processPaymentFormData.due_date ||
                    !processPaymentFormData.email ||
                    !processPaymentFormData.phone ||
                    (processPaymentFormData.payment_method === 'credit_card' && (
                      !processPaymentFormData.card_number || 
                      !processPaymentFormData.card_expiry || 
                      !processPaymentFormData.card_cvv || 
                      !processPaymentFormData.cardholder_name ||
                      !processPaymentFormData.billing_address ||
                      !processPaymentFormData.billing_city ||
                      !processPaymentFormData.billing_state ||
                      !processPaymentFormData.billing_zip
                    ))
                  }
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Process Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Billing Setting Popup */}
      {showAddBillingSettingPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-gray-900">Add Billing Setting</h3>
                <button 
                  onClick={() => {
                    setShowAddBillingSettingPopup(false)
                    setAddBillingSettingFormData({
                      setting_name: '',
                      category: 'pricing',
                      value: '',
                      description: ''
                    })
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Setting Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={addBillingSettingFormData.setting_name}
                    onChange={(e) => setAddBillingSettingFormData(prev => ({ ...prev, setting_name: e.target.value }))}
                    placeholder="e.g., Hourly Flight Rate"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={addBillingSettingFormData.category}
                    onChange={(e) => setAddBillingSettingFormData(prev => ({ ...prev, category: e.target.value as BillingSetting['category'] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="pricing">Pricing</option>
                    <option value="payment">Payment</option>
                    <option value="invoicing">Invoicing</option>
                    <option value="tax">Tax</option>
                    <option value="late_fees">Late Fees</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Value <span className="text-red-500">*</span>
                  </label>
                  <div className="space-y-2">
                    <p className="text-xs text-gray-500">Enter the setting value (number, text, or true/false for boolean settings)</p>
                    <input
                      type="text"
                      value={addBillingSettingFormData.value}
                      onChange={(e) => setAddBillingSettingFormData(prev => ({ ...prev, value: e.target.value }))}
                      placeholder="e.g., 250, true, Enabled, 0.08"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={addBillingSettingFormData.description}
                    onChange={(e) => setAddBillingSettingFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe what this setting controls and how it's used..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>

                {/* Setting Preview */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Setting Preview</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium">{addBillingSettingFormData.setting_name || 'Not specified'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-medium">{addBillingSettingFormData.category.replace('_', ' ').toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Value:</span>
                      <span className="font-medium">
                        {addBillingSettingFormData.value ? 
                          (addBillingSettingFormData.value.toLowerCase() === 'true' || addBillingSettingFormData.value.toLowerCase() === 'false' ?
                            (addBillingSettingFormData.value.toLowerCase() === 'true' ? 'Enabled' : 'Disabled') :
                            (!isNaN(Number(addBillingSettingFormData.value)) && addBillingSettingFormData.value !== '' ?
                              `$${Number(addBillingSettingFormData.value).toLocaleString()}` :
                              addBillingSettingFormData.value)) :
                          'Not specified'
                        }
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Description:</span>
                      <span className="font-medium text-gray-900 max-w-xs truncate">{addBillingSettingFormData.description || 'No description'}</span>
                    </div>
                  </div>
                </div>

                {/* Common Settings Examples */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">Common Setting Examples</h4>
                  <div className="space-y-1 text-xs text-blue-800">
                    <div><strong>Pricing:</strong> Hourly Flight Rate = "250", Ground School Fee = "150"</div>
                    <div><strong>Payment:</strong> Auto-Process Payments = "true", Payment Gateway = "stripe"</div>
                    <div><strong>Tax:</strong> Sales Tax Rate = "0.08", Tax Exempt = "false"</div>
                    <div><strong>Late Fees:</strong> Late Fee Amount = "25", Grace Period = "7"</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end space-x-3">
                <button 
                  onClick={() => {
                    setShowAddBillingSettingPopup(false)
                    setAddBillingSettingFormData({
                      setting_name: '',
                      category: 'pricing',
                      value: '',
                      description: ''
                    })
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleConfirmAddBillingSetting}
                  disabled={
                    !addBillingSettingFormData.setting_name || 
                    !addBillingSettingFormData.value || 
                    !addBillingSettingFormData.description
                  }
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Add Setting
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
