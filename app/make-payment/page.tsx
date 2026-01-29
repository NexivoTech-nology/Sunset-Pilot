'use client'

import { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { 
  ArrowLeft, 
  CreditCard, 
  DollarSign, 
  Calendar, 
  FileText, 
  CheckCircle,
  AlertCircle,
  TrendingUp,
  GraduationCap,
  PiggyBank,
  Building,
  Award,
  Phone,
  Mail,
  Info
} from 'lucide-react'

interface PaymentAccount {
  balance: number
  due_date: string
  minimum_payment: number
  status: 'current' | 'overdue' | 'due_soon'
}

interface FinancingOption {
  id: string
  name: string
  description: string
  interest_rate: number
  term_months: number
  max_amount: number
  requirements: string[]
}

interface StudentLoan {
  id: string
  provider: string
  amount: number
  interest_rate: number
  monthly_payment: number
  remaining_balance: number
  status: string
}

function MakePaymentContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [backUrl, setBackUrl] = useState('/front-desk-dashboard')
  const [backText, setBackText] = useState('Back to Front Desk')
  
  const [paymentAccount, setPaymentAccount] = useState<PaymentAccount>({
    balance: 2450.00,
    due_date: '2024-02-15',
    minimum_payment: 250.00,
    status: 'due_soon'
  })
  
  const [paymentAmount, setPaymentAmount] = useState('')
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card')
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  useEffect(() => {
    // Check if user came from student dashboard
    const from = searchParams.get('from')
    if (from === 'student-dashboard') {
      setBackUrl('/dashboard')
      setBackText('Back to Student Dashboard')
    }
  }, [searchParams])

  const financingOptions: FinancingOption[] = [
    {
      id: '1',
      name: 'Flight Training Loan',
      description: 'Specialized financing for pilot training programs',
      interest_rate: 6.9,
      term_months: 36,
      max_amount: 50000,
      requirements: ['Credit score 650+', 'Proof of enrollment', 'US citizen or permanent resident']
    },
    {
      id: '2',
      name: 'Career Pilot Program',
      description: 'Comprehensive financing for full professional pilot training',
      interest_rate: 5.9,
      term_months: 60,
      max_amount: 80000,
      requirements: ['Credit score 700+', 'Aviation medical certificate', 'Career commitment agreement']
    }
  ]

  const studentLoans: StudentLoan[] = [
    {
      id: '1',
      provider: 'Pilot Finance Inc.',
      amount: 15000,
      interest_rate: 6.5,
      monthly_payment: 298.50,
      remaining_balance: 12450.00,
      status: 'Active'
    }
  ]

  const handlePayment = async () => {
    if (!paymentAmount || parseFloat(paymentAmount) <= 0) {
      alert('Please enter a valid payment amount')
      return
    }

    setIsProcessing(true)
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      setPaymentSuccess(true)
      setPaymentAccount(prev => ({
        ...prev,
        balance: prev.balance - parseFloat(paymentAmount),
        status: 'current'
      }))
      setPaymentAmount('')
    }, 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'current': return 'text-green-600 bg-green-100'
      case 'overdue': return 'text-red-600 bg-red-100'
      case 'due_soon': return 'text-yellow-600 bg-yellow-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href={backUrl} className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {backText}
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Make Payment</h1>
          <p className="text-gray-600 mt-2">Manage your flight training payments and financing options</p>
        </div>

        {paymentSuccess && (
          <div className="mb-6 bg-green-50 border border-green-200 p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <div className="font-medium text-green-900">Payment Successful!</div>
                <div className="text-sm text-green-800">Your payment has been processed successfully.</div>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Account Balance */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Account Balance</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(paymentAccount.status)}`}>
                  {paymentAccount.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Current Balance</div>
                  <div className="text-2xl font-bold text-gray-900">${paymentAccount.balance.toFixed(2)}</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Due Date</div>
                  <div className="text-lg font-semibold text-gray-900">{new Date(paymentAccount.due_date).toLocaleDateString()}</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Minimum Payment</div>
                  <div className="text-lg font-semibold text-gray-900">${paymentAccount.minimum_payment.toFixed(2)}</div>
                </div>
              </div>

              {/* Payment Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Payment Amount</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="number"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      step="0.01"
                      min="0"
                      max={paymentAccount.balance}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setSelectedPaymentMethod('card')}
                      className={`p-3 rounded-lg border-2 transition-colors ${
                        selectedPaymentMethod === 'card' 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <CreditCard className="h-5 w-5 mb-1 mx-auto" />
                      <div className="text-sm">Credit Card</div>
                    </button>
                    <button
                      onClick={() => setSelectedPaymentMethod('bank')}
                      className={`p-3 rounded-lg border-2 transition-colors ${
                        selectedPaymentMethod === 'bank' 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <PiggyBank className="h-5 w-5 mb-1 mx-auto" />
                      <div className="text-sm">Bank Transfer</div>
                    </button>
                  </div>
                </div>

                <button
                  onClick={handlePayment}
                  disabled={isProcessing || !paymentAmount}
                  className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? 'Processing...' : 'Process Payment'}
                </button>
              </div>
            </div>

            {/* Financing Options */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Financing Options</h2>
              <div className="space-y-4">
                {financingOptions.map((option) => (
                  <div key={option.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{option.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{option.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-blue-600">{option.interest_rate}% APR</div>
                        <div className="text-sm text-gray-500">{option.term_months} months</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        Max: ${option.max_amount.toLocaleString()}
                      </div>
                      <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                        Learn More
                      </button>
                    </div>
                    <div className="mt-3">
                      <div className="text-xs text-gray-500">Requirements:</div>
                      <ul className="text-xs text-gray-600 mt-1 space-y-1">
                        {option.requirements.map((req, index) => (
                          <li key={index} className="flex items-center space-x-1">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Student Loans */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Student Loans</h2>
              <div className="space-y-4">
                {studentLoans.map((loan) => (
                  <div key={loan.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <Building className="h-5 w-5 text-blue-600" />
                      <span className="font-medium text-gray-900">{loan.provider}</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Remaining Balance</span>
                        <span className="font-medium">${loan.remaining_balance.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Monthly Payment</span>
                        <span className="font-medium">${loan.monthly_payment.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Interest Rate</span>
                        <span className="font-medium">{loan.interest_rate}%</span>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {loan.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial Aid Resources */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Financial Aid Resources</h2>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <GraduationCap className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900">Scholarship Programs</div>
                    <div className="text-sm text-gray-600">Available for eligible students</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Award className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900">Veterans Benefits</div>
                    <div className="text-sm text-gray-600">GI Bill and VA assistance</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <FileText className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900">Payment Plans</div>
                    <div className="text-sm text-gray-600">Flexible scheduling options</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Financial Aid */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="font-semibold text-blue-900 mb-3">Need Help?</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-blue-800">
                  <Phone className="h-4 w-4" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-blue-800">
                  <Mail className="h-4 w-4" />
                  <span>financial aid@sunstate.edu</span>
                </div>
              </div>
              <p className="text-xs text-blue-700 mt-3">
                Our financial aid office is available Monday-Friday 8AM-5PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MakePayment() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MakePaymentContent />
    </Suspense>
  )
}
