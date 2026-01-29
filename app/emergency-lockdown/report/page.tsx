'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Download, ArrowLeft, FileText, Calendar, Shield, AlertTriangle, CheckCircle, Clock, Users, Lock, Database } from 'lucide-react'

export default function EmergencyLockdownReport() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [reportGenerated, setReportGenerated] = useState(false)
  const [reportId, setReportId] = useState('')

  useEffect(() => {
    // Generate report ID on component mount
    setReportId(`LR-${Date.now().toString().slice(-8)}`)
  }, [])

  const handleGenerateReport = async () => {
    setIsGenerating(true)
    setGenerationProgress(0)
    
    // Simulate report generation process
    const progressInterval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          setIsGenerating(false)
          setReportGenerated(true)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 200)
  }

  const handleDownloadReport = () => {
    // Simulate download
    const link = document.createElement('a')
    link.href = '#'
    link.download = `emergency-lockdown-report-${reportId}.pdf`
    link.click()
  }

  const lockdownData = {
    id: reportId,
    initiatedAt: new Date().toLocaleString(),
    initiatedBy: 'System Administrator',
    duration: '00:00:00',
    affectedSystems: [
      { name: 'User Access', status: 'LOCKED', icon: Users },
      { name: 'Flight Operations', status: 'SUSPENDED', icon: AlertTriangle },
      { name: 'Database Access', status: 'RESTRICTED', icon: Database },
      { name: 'External Communications', status: 'DISABLED', icon: Shield }
    ],
    emergencyContacts: [
      { name: 'Security Director', status: 'NOTIFIED', time: '00:00:01' },
      { name: 'FAA Authorities', status: 'ALERTED', time: '00:00:02' },
      { name: 'Local Emergency', status: 'CONTACTED', time: '00:00:03' },
      { name: 'Legal Department', status: 'INFORMED', time: '00:00:04' }
    ],
    actions: [
      { time: '00:00:00', action: 'Emergency lockdown initiated', type: 'critical' },
      { time: '00:00:01', action: 'All user sessions terminated', type: 'high' },
      { time: '00:00:02', action: 'Flight operations suspended', type: 'high' },
      { time: '00:00:03', action: 'Emergency services notified', type: 'medium' },
      { time: '00:00:04', action: 'System audit logs generated', type: 'low' }
    ]
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/emergency-lockdown" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Lockdown
            </Link>
          </div>
          <div className="flex items-center space-x-2">
            <FileText className="h-6 w-6 text-blue-600" />
            <span className="text-lg font-bold">Emergency Lockdown Report</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Report Header */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Emergency Lockdown Report</h1>
                <p className="text-gray-600">Comprehensive report of emergency lockdown procedures and actions taken</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">Report ID</div>
                <div className="text-lg font-mono font-bold text-blue-600">{reportId}</div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Calendar className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">Initiated</span>
                </div>
                <div className="text-lg font-semibold">{lockdownData.initiatedAt}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Users className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">Initiated By</span>
                </div>
                <div className="text-lg font-semibold">{lockdownData.initiatedBy}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">Duration</span>
                </div>
                <div className="text-lg font-semibold">{lockdownData.duration}</div>
              </div>
            </div>
          </div>

          {/* Report Generation Progress */}
          {isGenerating && (
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Generating Report</h2>
                <span className="text-sm text-gray-600">{Math.round(generationProgress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div 
                  className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${generationProgress}%` }}
                />
              </div>
              <div className="grid grid-cols-4 gap-4 text-center">
                <div className="bg-gray-50 rounded-lg p-3">
                  <FileText className="h-5 w-5 text-gray-600 mx-auto mb-1" />
                  <p className="text-xs text-gray-600">Collecting Data</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <Database className="h-5 w-5 text-gray-600 mx-auto mb-1" />
                  <p className="text-xs text-gray-600">Processing Logs</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <Shield className="h-5 w-5 text-gray-600 mx-auto mb-1" />
                  <p className="text-xs text-gray-600">Security Analysis</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <CheckCircle className="h-5 w-5 text-gray-600 mx-auto mb-1" />
                  <p className="text-xs text-gray-600">Finalizing</p>
                </div>
              </div>
            </div>
          )}

          {/* Report Generated Success */}
          {reportGenerated && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div>
                  <h3 className="text-lg font-semibold text-green-900">Report Generated Successfully</h3>
                  <p className="text-green-700">Your emergency lockdown report is ready for download</p>
                </div>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-8">
            {/* System Status */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold mb-4">System Status</h2>
              <div className="space-y-3">
                {lockdownData.affectedSystems.map((system, index) => {
                  const Icon = system.icon
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Icon className="h-5 w-5 text-gray-600" />
                        <span className="font-medium">{system.name}</span>
                      </div>
                      <span className="px-3 py-1 bg-red-100 text-red-700 text-sm font-medium rounded-full">
                        {system.status}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Emergency Contacts */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold mb-4">Emergency Contacts</h2>
              <div className="space-y-3">
                {lockdownData.emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium">{contact.name}</div>
                      <div className="text-sm text-gray-600">Notified at {contact.time}</div>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                      {contact.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Log */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mt-8">
            <h2 className="text-xl font-semibold mb-4">Action Log</h2>
            <div className="space-y-2">
              {lockdownData.actions.map((action, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 border-l-4 border-gray-200 bg-gray-50">
                  <div className="text-sm font-mono text-gray-600 w-16">{action.time}</div>
                  <div className="flex-1">
                    <div className="font-medium">{action.action}</div>
                  </div>
                  <div className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                    {action.type}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Report Sections */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mt-8">
            <h2 className="text-xl font-semibold mb-4">Report Sections</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium mb-3">Included Data</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Complete system lockdown timeline</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>User session termination logs</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Emergency contact notifications</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>System security audit trail</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Flight operations suspension details</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium mb-3">Report Format</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-blue-600" />
                    <span>PDF format for easy sharing</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-blue-600" />
                    <span>Digitally signed and timestamped</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Lock className="h-4 w-4 text-blue-600" />
                    <span>Encrypted for security compliance</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Database className="h-4 w-4 text-blue-600" />
                    <span>Complete audit trail included</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-blue-600" />
                    <span>Archived for 7 years retention</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mt-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium mb-1">Generate Official Report</h3>
                <p className="text-sm text-gray-600">Create a comprehensive PDF report for documentation and compliance</p>
              </div>
              <div className="flex space-x-4">
                {reportGenerated ? (
                  <button
                    onClick={handleDownloadReport}
                    className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center space-x-2"
                  >
                    <Download className="h-5 w-5" />
                    <span>Download Report</span>
                  </button>
                ) : (
                  <button
                    onClick={handleGenerateReport}
                    disabled={isGenerating}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition flex items-center space-x-2"
                  >
                    <FileText className="h-5 w-5" />
                    <span>{isGenerating ? 'Generating...' : 'Generate Report'}</span>
                  </button>
                )}
                <Link
                  href="/emergency-lockdown"
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Back to Lockdown
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
