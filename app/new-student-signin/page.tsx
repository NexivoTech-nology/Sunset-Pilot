'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { 
  UserPlus, 
  Camera, 
  Upload, 
  Download, 
  CreditCard, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Home, 
  ChevronLeft,
  Save,
  Printer,
  Eye,
  EyeOff,
  Shield,
  GraduationCap,
  Briefcase,
  Clock,
  DollarSign,
  Plane,
  XCircle
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface StudentFormData {
  // Personal Information
  firstName: string
  lastName: string
  middleName: string
  dateOfBirth: string
  placeOfBirth: string
  gender: string
  nationality: string
  socialSecurityNumber: string
  
  // Contact Information
  email: string
  phone: string
  alternatePhone: string
  address: string
  city: string
  state: string
  zipCode: string
  emergencyContact: string
  emergencyPhone: string
  emergencyRelationship: string
  
  // Program Information
  program: string
  startDate: string
  preferredSchedule: string
  experienceLevel: string
  goals: string
  
  // Medical Information
  medicalConditions: string
  medications: string
  allergies: string
  glassesContactLenses: string
  lastMedicalExam: string
  
  // Payment Information
  paymentMethod: string
  billingAddress: string
  cardNumber: string
  cardExpiry: string
  cardCVV: string
  
  // Documents
  idDocument: string
  pilotCertificate: string
  medicalCertificate: string
  
  // Photo
  profilePhoto: string | null
  signature: string | null
}

export default function NewStudentSignIn() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<StudentFormData>({
    firstName: '',
    lastName: '',
    middleName: '',
    dateOfBirth: '',
    placeOfBirth: '',
    gender: '',
    nationality: '',
    socialSecurityNumber: '',
    email: '',
    phone: '',
    alternatePhone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    emergencyContact: '',
    emergencyPhone: '',
    emergencyRelationship: '',
    program: '',
    startDate: '',
    preferredSchedule: '',
    experienceLevel: '',
    goals: '',
    medicalConditions: '',
    medications: '',
    allergies: '',
    glassesContactLenses: '',
    lastMedicalExam: '',
    paymentMethod: '',
    billingAddress: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVV: '',
    idDocument: '',
    pilotCertificate: '',
    medicalCertificate: '',
    profilePhoto: null,
    signature: null
  })
  
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showPrintModal, setShowPrintModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedPaperType, setSelectedPaperType] = useState('standard')
  const [selectedPrinter, setSelectedPrinter] = useState('')
  const [uploadedFiles, setUploadedFiles] = useState<{[key: string]: File | null}>({})
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  const signatureCanvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)

  const handleInputChange = (field: keyof StudentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profilePhoto: reader.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleFileUpload = (documentType: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedFiles(prev => ({ ...prev, [documentType]: file }))
      setFormData(prev => ({ ...prev, [documentType]: file.name }))
    }
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    const canvas = signatureCanvasRef.current
    if (canvas) {
      const rect = canvas.getBoundingClientRect()
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.beginPath()
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top)
      }
    }
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return
    const canvas = signatureCanvasRef.current
    if (canvas) {
      const rect = canvas.getBoundingClientRect()
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top)
        ctx.stroke()
      }
    }
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearSignature = () => {
    const canvas = signatureCanvasRef.current
    if (canvas) {
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
      }
    }
  }

  const saveSignature = () => {
    const canvas = signatureCanvasRef.current
    if (canvas) {
      const signatureData = canvas.toDataURL()
      setFormData(prev => ({ ...prev, signature: signatureData }))
    }
  }

  const generateStudentId = () => {
    const year = new Date().getFullYear()
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
    return `SS-${year}-${random}`
  }

  const handleSubmit = () => {
    // Generate student ID
    const studentId = generateStudentId()
    
    // Here you would normally save to database
    setNotificationMessage(`Student ${formData.firstName} ${formData.lastName} has been successfully enrolled! Student ID: ${studentId}`)
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 5000)
    
    // Move to preview step
    setCurrentStep(7)
  }

  const handleDownloadID = () => {
    // Create a canvas element for the ID card
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size (credit card size: 85.6mm × 53.98mm at 300dpi = 1010 × 638 pixels)
    canvas.width = 1010
    canvas.height = 638

    // Draw white background
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw border
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 2
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20)

    // Draw logo area (simplified)
    ctx.fillStyle = '#1e40af'
    ctx.fillRect(20, 20, 150, 80)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 24px Arial'
    ctx.fillText('SUNSTATE', 30, 50)
    ctx.fillText('AVIATION', 30, 80)

    // Draw student info
    ctx.fillStyle = '#000000'
    ctx.font = 'bold 32px Arial'
    ctx.fillText(`${formData.firstName} ${formData.lastName}`, 200, 60)
    
    ctx.font = '20px Arial'
    ctx.fillText(`Student ID: ${generateStudentId()}`, 200, 90)
    ctx.fillText(`Program: ${formData.program}`, 200, 120)
    ctx.fillText(`Valid: 1 Year from Issue`, 200, 150)

    // Draw photo placeholder
    if (formData.profilePhoto) {
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 750, 200, 200, 250)
      }
      img.src = formData.profilePhoto
    } else {
      ctx.fillStyle = '#f3f4f6'
      ctx.fillRect(750, 200, 200, 250)
      ctx.fillStyle = '#9ca3af'
      ctx.font = '16px Arial'
      ctx.fillText('PHOTO', 820, 330)
    }

    // Draw signature if available
    if (formData.signature) {
      const sigImg = new Image()
      sigImg.onload = () => {
        ctx.drawImage(sigImg, 200, 500, 300, 100)
      }
      sigImg.src = formData.signature
    }

    // Draw issue date
    ctx.font = '16px Arial'
    ctx.fillText(`Issued: ${new Date().toLocaleDateString()}`, 750, 500)

    // Download the canvas as image
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `student-id-${formData.firstName}-${formData.lastName}.png`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        
        setNotificationMessage('ID Card downloaded successfully!')
        setShowNotification(true)
        setTimeout(() => setShowNotification(false), 3000)
      }
    })
  }

  const handlePrintID = () => {
    setShowPrintModal(true)
  }

  const handleConfirmPrint = () => {
    if (!selectedPrinter) {
      setNotificationMessage('Please select a printer')
      setShowNotification(true)
      setTimeout(() => setShowNotification(false), 3000)
      return
    }
    
    // Create print-friendly version
    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    const studentId = generateStudentId()
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Student ID Card - ${formData.firstName} ${formData.lastName}</title>
          <style>
            body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
            .id-card { 
              width: 337mm; 
              height: 213mm; 
              border: 2px solid #ccc; 
              padding: 20px; 
              box-sizing: border-box;
              background: white;
              page-break-after: always;
            }
            .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
            .logo { font-size: 24px; font-weight: bold; color: #1e40af; }
            .photo { width: 100px; height: 120px; background: #f3f4f6; display: flex; align-items: center; justify-content: center; }
            .student-info { margin: 20px 0; }
            .student-name { font-size: 28px; font-weight: bold; margin-bottom: 10px; }
            .student-details { font-size: 16px; line-height: 1.5; }
            .signature { margin-top: 40px; border-top: 1px solid #ccc; padding-top: 20px; }
            @media print { body { margin: 0; } }
          </style>
        </head>
        <body>
          <div class="id-card">
            <div class="header">
              <div class="logo">SUNSTATE AVIATION</div>
              <div class="photo">
                ${formData.profilePhoto ? `<img src="${formData.profilePhoto}" style="width: 100%; height: 100%; object-fit: cover;">` : 'PHOTO'}
              </div>
            </div>
            <div class="student-info">
              <div class="student-name">${formData.firstName} ${formData.lastName}</div>
              <div class="student-details">
                <div><strong>Student ID:</strong> ${studentId}</div>
                <div><strong>Program:</strong> ${formData.program}</div>
                <div><strong>Experience Level:</strong> ${formData.experienceLevel || 'Student'}</div>
                <div><strong>Valid:</strong> 1 Year from Issue Date</div>
                <div><strong>Issued:</strong> ${new Date().toLocaleDateString()}</div>
              </div>
            </div>
            ${formData.signature ? `<div class="signature"><img src="${formData.signature}" style="height: 60px;"></div>` : ''}
          </div>
        </body>
      </html>
    `

    printWindow.document.write(printContent)
    printWindow.document.close()
    printWindow.focus()
    
    // Wait for content to load, then print
    setTimeout(() => {
      printWindow.print()
      printWindow.close()
    }, 500)

    setShowPrintModal(false)
    setNotificationMessage(`ID Card sent to ${selectedPrinter}!`)
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const getPaperPrice = () => {
    switch (selectedPaperType) {
      case 'standard': return 0.10
      case 'cardstock': return 0.50
      default: return 0.10
    }
  }

  const getPaperName = () => {
    switch (selectedPaperType) {
      case 'standard': return 'Standard Paper'
      case 'cardstock': return 'Card Stock'
      default: return 'Standard Paper'
    }
  }

  const nextStep = () => {
    if (currentStep < 7) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Middle Name</label>
                <input
                  type="text"
                  value={formData.middleName}
                  onChange={(e) => handleInputChange('middleName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Place of Birth</label>
                <input
                  type="text"
                  value={formData.placeOfBirth}
                  onChange={(e) => handleInputChange('placeOfBirth', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nationality</label>
                <input
                  type="text"
                  value={formData.nationality}
                  onChange={(e) => handleInputChange('nationality', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Social Security Number</label>
                <input
                  type="text"
                  value={formData.socialSecurityNumber}
                  onChange={(e) => handleInputChange('socialSecurityNumber', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Alternate Phone</label>
                <input
                  type="tel"
                  value={formData.alternatePhone}
                  onChange={(e) => handleInputChange('alternatePhone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact *</label>
                <input
                  type="text"
                  value={formData.emergencyContact}
                  onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Phone *</label>
                <input
                  type="tel"
                  value={formData.emergencyPhone}
                  onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Relationship</label>
                <input
                  type="text"
                  value={formData.emergencyRelationship}
                  onChange={(e) => handleInputChange('emergencyRelationship', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="e.g., Parent, Spouse, Sibling"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code *</label>
                  <input
                    type="text"
                    value={formData.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Program Information</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Training Program *</label>
                <select
                  value={formData.program}
                  onChange={(e) => handleInputChange('program', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Program</option>
                  <option value="private-pilot">Private Pilot License</option>
                  <option value="instrument-rating">Instrument Rating</option>
                  <option value="commercial-pilot">Commercial Pilot License</option>
                  <option value="multi-engine">Multi-Engine Rating</option>
                  <option value="flight-instructor">Flight Instructor Certificate</option>
                  <option value="airline-transport">Airline Transport Pilot</option>
                  <option value="sport-pilot">Sport Pilot License</option>
                  <option value="recreational-pilot">Recreational Pilot License</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Start Date *</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Schedule</label>
                <select
                  value={formData.preferredSchedule}
                  onChange={(e) => handleInputChange('preferredSchedule', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Select Schedule</option>
                  <option value="morning">Morning (8AM - 12PM)</option>
                  <option value="afternoon">Afternoon (12PM - 5PM)</option>
                  <option value="evening">Evening (5PM - 9PM)</option>
                  <option value="weekend">Weekend Only</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience Level</label>
                <select
                  value={formData.experienceLevel}
                  onChange={(e) => handleInputChange('experienceLevel', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Select Experience</option>
                  <option value="beginner">No Previous Experience</option>
                  <option value="some">Some Flight Experience</option>
                  <option value="student">Current Student Pilot</option>
                  <option value="licensed">Licensed Pilot</option>
                  <option value="commercial">Commercial Pilot</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Aviation Goals</label>
              <textarea
                value={formData.goals}
                onChange={(e) => handleInputChange('goals', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={4}
                placeholder="Tell us about your aviation goals and what you hope to achieve..."
              />
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Medical Information</h3>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div className="text-sm text-yellow-800">
                  <strong>Important:</strong> All medical information is kept confidential and is only used to ensure your safety during flight training.
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Medical Conditions</label>
                <textarea
                  value={formData.medicalConditions}
                  onChange={(e) => handleInputChange('medicalConditions', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows={3}
                  placeholder="List any medical conditions..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Medications</label>
                <textarea
                  value={formData.medications}
                  onChange={(e) => handleInputChange('medications', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows={3}
                  placeholder="List any medications you are currently taking..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Allergies</label>
                <textarea
                  value={formData.allergies}
                  onChange={(e) => handleInputChange('allergies', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows={3}
                  placeholder="List any allergies (food, medication, environmental)..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Glasses/Contact Lenses</label>
                <textarea
                  value={formData.glassesContactLenses}
                  onChange={(e) => handleInputChange('glassesContactLenses', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows={3}
                  placeholder="Describe if you wear glasses or contact lenses..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Medical Exam</label>
                <input
                  type="date"
                  value={formData.lastMedicalExam}
                  onChange={(e) => handleInputChange('lastMedicalExam', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Photo & Signature</h3>
            
            {/* Profile Photo Upload */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-4">Profile Photo</h4>
              <div className="flex items-center space-x-6">
                <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                  {formData.profilePhoto ? (
                    <img src={formData.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="h-12 w-12 text-gray-400" />
                  )}
                </div>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition flex items-center space-x-2"
                  >
                    <Camera className="h-4 w-4" />
                    <span>Take Photo</span>
                  </button>
                  <p className="text-sm text-gray-600 mt-2">
                    Upload a clear, recent photo of yourself
                  </p>
                </div>
              </div>
            </div>
            
            {/* Digital Signature */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-4">Digital Signature</h4>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                <canvas
                  ref={signatureCanvasRef}
                  width={400}
                  height={200}
                  className="border border-gray-300 rounded bg-white cursor-crosshair"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                />
              </div>
              <div className="flex space-x-3 mt-4">
                <button
                  onClick={saveSignature}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Save Signature
                </button>
                <button
                  onClick={clearSignature}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Clear
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Sign above using your mouse or touch device
              </p>
            </div>
          </div>
        )

      case 6:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Document Upload</h3>
            
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Government ID</h4>
                <div className="flex items-center space-x-4">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileUpload('idDocument', e)}
                    className="hidden"
                    id="id-upload"
                  />
                  <label
                    htmlFor="id-upload"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer flex items-center space-x-2"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Upload ID</span>
                  </label>
                  {uploadedFiles.idDocument && (
                    <span className="text-sm text-green-600">
                      ✓ {uploadedFiles.idDocument.name}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Driver's license, passport, or state ID
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Pilot Certificate (if applicable)</h4>
                <div className="flex items-center space-x-4">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileUpload('pilotCertificate', e)}
                    className="hidden"
                    id="pilot-upload"
                  />
                  <label
                    htmlFor="pilot-upload"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer flex items-center space-x-2"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Upload Certificate</span>
                  </label>
                  {uploadedFiles.pilotCertificate && (
                    <span className="text-sm text-green-600">
                      ✓ {uploadedFiles.pilotCertificate.name}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  If you have any existing pilot certificates
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Medical Certificate</h4>
                <div className="flex items-center space-x-4">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileUpload('medicalCertificate', e)}
                    className="hidden"
                    id="medical-upload"
                  />
                  <label
                    htmlFor="medical-upload"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer flex items-center space-x-2"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Upload Medical Certificate</span>
                  </label>
                  {uploadedFiles.medicalCertificate && (
                    <span className="text-sm text-green-600">
                      ✓ {uploadedFiles.medicalCertificate.name}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  FAA Medical Certificate (Class 1, 2, or 3)
                </p>
              </div>
            </div>
          </div>
        )

      case 7:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Review & Generate ID Card</h3>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div className="text-green-800">
                  <strong>Enrollment Complete!</strong> The student has been successfully enrolled in the system.
                </div>
              </div>
            </div>
            
            {/* ID Card Preview */}
            <div className="bg-white border-2 border-gray-300 rounded-lg p-6 max-w-md mx-auto">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Plane className="h-6 w-6 text-blue-600" />
                  <span className="font-bold text-lg">SunState Aviation</span>
                </div>
                <Shield className="h-6 w-6 text-gray-400" />
              </div>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden">
                  {formData.profilePhoto ? (
                    <img src={formData.profilePhoto} alt="Student" className="w-full h-full object-cover" />
                  ) : (
                    <User className="h-8 w-8 text-gray-400 m-6" />
                  )}
                </div>
                <div>
                  <div className="font-bold text-lg">{formData.firstName} {formData.lastName}</div>
                  <div className="text-sm text-gray-600">Student ID: {generateStudentId()}</div>
                  <div className="text-sm text-gray-600">Program: {formData.program}</div>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <div className="text-xs text-gray-600 space-y-1">
                  <div>Valid: 1 Year from Issue Date</div>
                  <div>Level: {formData.experienceLevel || 'Student'}</div>
                  <div>Issued: {new Date().toLocaleDateString()}</div>
                </div>
              </div>
              
              {formData.signature && (
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <img src={formData.signature} alt="Signature" className="h-12" />
                </div>
              )}
            </div>
            
            <div className="flex justify-center space-x-4">
              <button 
                onClick={handleDownloadID}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
              >
                <Download className="h-4 w-4" />
                <span>Download ID Card</span>
              </button>
              <button 
                onClick={handlePrintID}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center space-x-2"
              >
                <Printer className="h-4 w-4" />
                <span>Print ID Card</span>
              </button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/front-desk-dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
              <ChevronLeft className="h-5 w-5 mr-1" />
              Back to Dashboard
            </Link>
            <div className="h-6 w-px bg-gray-300"></div>
            <h1 className="text-xl font-semibold">New Student Sign-in</h1>
          </div>
          <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
            <Home className="h-5 w-5 mr-1" />
            Home
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {['Personal', 'Contact', 'Program', 'Medical', 'Photo', 'Documents', 'Complete'].map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                  currentStep > index + 1 ? 'bg-green-600 text-white' :
                  currentStep === index + 1 ? 'bg-purple-600 text-white' :
                  'bg-gray-200 text-gray-600'
                }`}>
                  {currentStep > index + 1 ? '✓' : index + 1}
                </div>
                {index < 6 && (
                  <div className={`flex-1 h-1 mx-2 ${
                    currentStep > index + 1 ? 'bg-green-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center text-sm text-gray-600">
            Step {currentStep} of 7: {['Personal Information', 'Contact Information', 'Program Selection', 'Medical Information', 'Photo & Signature', 'Document Upload', 'Complete'][currentStep - 1]}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-lg shadow-sm border p-8">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          {currentStep < 6 ? (
            <button
              onClick={nextStep}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
              Next
            </button>
          ) : currentStep === 6 ? (
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Complete Enrollment
            </button>
          ) : null}
        </div>
      </div>

      {/* Notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2">
          <CheckCircle className="h-5 w-5" />
          <span>{notificationMessage}</span>
        </div>
      )}

      {/* Print Modal */}
      {showPrintModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-sm w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Print ID Card</h3>
              <button
                onClick={() => setShowPrintModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Printer Selection */}
              <div className="bg-blue-50 p-3 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2 text-sm">Select Printer</h4>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input 
                      type="radio" 
                      name="printer" 
                      checked={selectedPrinter === 'front-desk'}
                      onChange={() => setSelectedPrinter('front-desk')}
                      className="text-purple-600" 
                    />
                    <div>
                      <div className="text-sm font-medium">Front Desk Printer</div>
                      <div className="text-xs text-gray-600">HP LaserJet Pro - Available</div>
                    </div>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input 
                      type="radio" 
                      name="printer" 
                      checked={selectedPrinter === 'office'}
                      onChange={() => setSelectedPrinter('office')}
                      className="text-purple-600" 
                    />
                    <div>
                      <div className="text-sm font-medium">Office Printer</div>
                      <div className="text-xs text-gray-600">Canon PIXMA - Available</div>
                    </div>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input 
                      type="radio" 
                      name="printer" 
                      checked={selectedPrinter === 'color'}
                      onChange={() => setSelectedPrinter('color')}
                      className="text-purple-600" 
                    />
                    <div>
                      <div className="text-sm font-medium">Color Printer</div>
                      <div className="text-xs text-gray-600">Epson SureColor - Available</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Paper Options */}
              <div className="bg-gray-50 p-3 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2 text-sm">Paper Options</h4>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center space-x-2">
                    <input 
                      type="radio" 
                      name="paper" 
                      checked={selectedPaperType === 'standard'}
                      onChange={() => setSelectedPaperType('standard')}
                      className="text-purple-600" 
                    />
                    <span>Standard Paper</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input 
                      type="radio" 
                      name="paper" 
                      checked={selectedPaperType === 'cardstock'}
                      onChange={() => setSelectedPaperType('cardstock')}
                      className="text-purple-600" 
                    />
                    <span>Card Stock</span>
                  </label>
                </div>
              </div>

              {/* Printer Status */}
              <div className="bg-green-50 p-3 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-1 text-sm">Printer Status</h4>
                <div className="text-xs text-green-800">
                  <p>• All printers are online and ready</p>
                  <p>• Paper levels: Good</p>
                  <p>• Ink/toner levels: Good</p>
                </div>
              </div>

              {/* Quick Instructions */}
              <div className="bg-yellow-50 p-3 rounded-lg">
                <h4 className="font-semibold text-yellow-900 mb-1 text-sm">Instructions</h4>
                <ol className="text-xs text-yellow-800 space-y-1 list-decimal list-inside">
                  <li>Select your preferred printer</li>
                  <li>Choose paper type</li>
                  <li>Click "Print ID Card"</li>
                  <li>Collect printed ID card</li>
                </ol>
              </div>
            </div>

            <div className="flex space-x-3 mt-4">
              <button
                onClick={handleConfirmPrint}
                className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
              >
                Print ID Card
              </button>
              <button
                onClick={() => setShowPrintModal(false)}
                className="px-3 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
