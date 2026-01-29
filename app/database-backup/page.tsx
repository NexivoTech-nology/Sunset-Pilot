'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Database, Download, ArrowLeft, CheckCircle, Clock, AlertTriangle, HardDrive, Shield, Calendar, FileText, Settings } from 'lucide-react'

export default function DatabaseBackup() {
  const [selectedItems, setSelectedItems] = useState({
    users: true,
    flights: true,
    aircraft: true,
    financial: true,
    compliance: true,
    system_logs: false,
    settings: false
  })
  const [backupType, setBackupType] = useState('full')
  const [isExporting, setIsExporting] = useState(false)
  const [exportProgress, setExportProgress] = useState(0)
  const [exportStatus, setExportStatus] = useState<'idle' | 'preparing' | 'processing' | 'completed' | 'error'>('idle')
  const [exportId, setExportId] = useState('')
  const [previewData, setPreviewData] = useState(false)
  const [showSelectAllPopup, setShowSelectAllPopup] = useState(false)

  const backupItems = [
    {
      id: 'users',
      name: 'User Data',
      description: 'Student, instructor, and staff information including profiles, certifications, and access permissions',
      size: '~2.3 GB',
      critical: true,
      icon: Shield
    },
    {
      id: 'flights',
      name: 'Flight Records',
      description: 'Complete flight history, schedules, instructor assignments, and flight logs',
      size: '~8.7 GB',
      critical: true,
      icon: FileText
    },
    {
      id: 'aircraft',
      name: 'Aircraft Data',
      description: 'Aircraft maintenance records, flight hours, inspection schedules, and status information',
      size: '~1.2 GB',
      critical: true,
      icon: HardDrive
    },
    {
      id: 'financial',
      name: 'Financial Records',
      description: 'Payment transactions, invoices, billing records, and financial reports',
      size: '~3.4 GB',
      critical: true,
      icon: FileText
    },
    {
      id: 'compliance',
      name: 'Compliance Data',
      description: 'FAA compliance records, safety reports, audit trails, and certification tracking',
      size: '~1.8 GB',
      critical: true,
      icon: Shield
    },
    {
      id: 'system_logs',
      name: 'System Logs',
      description: 'Application logs, access logs, error reports, and system monitoring data',
      size: '~5.6 GB',
      critical: false,
      icon: FileText
    },
    {
      id: 'settings',
      name: 'System Settings',
      description: 'Application configuration, user preferences, and system parameters',
      size: '~0.1 GB',
      critical: false,
      icon: Settings
    }
  ]

  useEffect(() => {
    if (isExporting && exportProgress < 100) {
      const timer = setTimeout(() => {
        setExportProgress(prev => Math.min(prev + Math.random() * 20, 100))
      }, 400)
      return () => clearTimeout(timer)
    } else if (exportProgress >= 100 && isExporting) {
      setExportStatus('completed')
      setIsExporting(false)
    }
  }, [isExporting, exportProgress])

  const handleBackup = async () => {
    setIsExporting(true)
    setExportStatus('preparing')
    setExportId(`BK-${Date.now().toString().slice(-8)}`)
    
    // Simulate preparation phase
    setTimeout(() => {
      setExportStatus('processing')
      setExportProgress(0)
    }, 1000)
  }

  const handleDownload = () => {
    // Simulate download
    const link = document.createElement('a')
    link.href = '#'
    link.download = `sunstate-backup-${exportId}.zip`
    link.click()
  }

  const toggleItem = (itemId: string) => {
    setSelectedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId as keyof typeof prev]
    }))
  }

  const calculateTotalSize = () => {
    const selected = backupItems.filter(item => selectedItems[item.id as keyof typeof selectedItems])
    return selected.reduce((total, item) => {
      const size = parseFloat(item.size.replace('~', '').replace(' GB', ''))
      return total + size
    }, 0)
  }

  const getCriticalCount = () => {
    return backupItems.filter(item => item.critical && selectedItems[item.id as keyof typeof selectedItems]).length
  }

  if (exportStatus === 'completed') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/manager-dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <Database className="h-6 w-6 text-green-600" />
              <span className="text-lg font-bold">Database Backup</span>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Success Message */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-8 mb-8 text-center">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-green-900 mb-2">Backup Completed Successfully</h1>
              <p className="text-green-700 mb-4">Your database backup has been created and is ready for download</p>
              <div className="bg-white rounded-lg p-4 inline-block">
                <p className="text-sm text-gray-600">Backup ID: <span className="font-mono font-bold">{exportId}</span></p>
              </div>
            </div>

            {/* Backup Summary */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4">Backup Summary</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-3">Included Items</h3>
                  <div className="space-y-2">
                    {backupItems.filter(item => selectedItems[item.id as keyof typeof selectedItems]).map(item => (
                      <div key={item.id} className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">{item.name}</span>
                        <span className="text-gray-500">{item.size}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-3">Backup Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Size:</span>
                      <span className="font-medium">~{calculateTotalSize().toFixed(1)} GB</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Backup Type:</span>
                      <span className="font-medium capitalize">{backupType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Items Backed Up:</span>
                      <span className="font-medium">{Object.values(selectedItems).filter(Boolean).length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Critical Items:</span>
                      <span className="font-medium">{getCriticalCount()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Completion Time:</span>
                      <span className="font-medium">{new Date().toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium mb-1">Download Your Backup</h3>
                  <p className="text-sm text-gray-600">The backup file will be available for download for 7 days</p>
                </div>
                <div className="flex space-x-4">
                  <button
                    onClick={handleDownload}
                    className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center space-x-2"
                  >
                    <Download className="h-5 w-5" />
                    <span>Download Backup</span>
                  </button>
                  <Link
                    href="/manager-dashboard"
                    className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                  >
                    Return to Dashboard
                  </Link>
                </div>
              </div>
            </div>
          </div>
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
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>
          </div>
          <div className="flex items-center space-x-2">
            <Database className="h-6 w-6 text-orange-600" />
            <span className="text-lg font-bold">Database Backup</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Backup Progress */}
          {isExporting && (
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Backup in Progress</h2>
                <span className="text-sm text-gray-600">ID: {exportId}</span>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">
                    {exportStatus === 'preparing' ? 'Preparing backup...' : 'Processing data...'}
                  </span>
                  <span className="text-sm font-medium">{Math.round(exportProgress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-orange-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-gray-50 rounded-lg p-3">
                  <Clock className="h-5 w-5 text-gray-600 mx-auto mb-1" />
                  <p className="text-xs text-gray-600">Estimated Time</p>
                  <p className="text-sm font-medium">~3-5 minutes</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <HardDrive className="h-5 w-5 text-gray-600 mx-auto mb-1" />
                  <p className="text-xs text-gray-600">Total Size</p>
                  <p className="text-sm font-medium">~{calculateTotalSize().toFixed(1)} GB</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <FileText className="h-5 w-5 text-gray-600 mx-auto mb-1" />
                  <p className="text-xs text-gray-600">Items</p>
                  <p className="text-sm font-medium">{Object.values(selectedItems).filter(Boolean).length}</p>
                </div>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Backup Type Selection */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h2 className="text-xl font-semibold mb-4">Backup Type</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <label className="relative">
                    <input
                      type="radio"
                      name="backupType"
                      value="full"
                      checked={backupType === 'full'}
                      onChange={(e) => setBackupType(e.target.value)}
                      className="sr-only"
                    />
                    <div className={`border rounded-lg p-4 cursor-pointer transition ${
                      backupType === 'full' ? 'border-orange-500 bg-orange-50' : 'border-gray-300'
                    }`}>
                      <div className="flex items-center space-x-3">
                        <Database className="h-5 w-5 text-orange-600" />
                        <div>
                          <h3 className="font-medium">Full Backup</h3>
                          <p className="text-sm text-gray-600">Complete database backup</p>
                        </div>
                      </div>
                    </div>
                  </label>
                  
                  <label className="relative">
                    <input
                      type="radio"
                      name="backupType"
                      value="incremental"
                      checked={backupType === 'incremental'}
                      onChange={(e) => setBackupType(e.target.value)}
                      className="sr-only"
                    />
                    <div className={`border rounded-lg p-4 cursor-pointer transition ${
                      backupType === 'incremental' ? 'border-orange-500 bg-orange-50' : 'border-gray-300'
                    }`}>
                      <div className="flex items-center space-x-3">
                        <Clock className="h-5 w-5 text-blue-600" />
                        <div>
                          <h3 className="font-medium">Incremental</h3>
                          <p className="text-sm text-gray-600">Changes since last backup</p>
                        </div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Data Selection */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Select Data to Backup</h2>
                  <button
                    onClick={() => setShowSelectAllPopup(true)}
                    className="text-sm text-orange-600 hover:text-orange-700"
                  >
                    Select All
                  </button>
                </div>

                <div className="space-y-4">
                  {backupItems.map(item => {
                    const Icon = item.icon
                    return (
                      <label key={item.id} className="flex items-start space-x-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedItems[item.id as keyof typeof selectedItems]}
                          onChange={() => toggleItem(item.id)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <Icon className="h-5 w-5 text-gray-600" />
                            <h3 className="font-medium">{item.name}</h3>
                            {item.critical && (
                              <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">Critical</span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm text-gray-500">Estimated size: {item.size}</span>
                            {item.critical && (
                              <span className="text-xs text-orange-600">Recommended for backup</span>
                            )}
                          </div>
                        </div>
                      </label>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Backup Summary */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold mb-4">Backup Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium capitalize">{backupType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Items:</span>
                    <span className="font-medium">{Object.values(selectedItems).filter(Boolean).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Critical Items:</span>
                    <span className="font-medium">{getCriticalCount()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated Size:</span>
                    <span className="font-medium">~{calculateTotalSize().toFixed(1)} GB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">~3-5 min</span>
                  </div>
                </div>
              </div>

              {/* Important Information */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900 mb-2">Important Information</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Backup files are encrypted for security</li>
                      <li>• Download links expire after 7 days</li>
                      <li>• Store backups in secure location</li>
                      <li>• Test backup integrity regularly</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Schedule Information */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <h4 className="font-medium text-gray-900 mb-3">Backup Schedule</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Backup:</span>
                    <span className="font-medium">2 days ago</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Next Auto:</span>
                    <span className="font-medium">In 5 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Frequency:</span>
                    <span className="font-medium">Weekly</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleBackup}
                disabled={isExporting || Object.values(selectedItems).filter(Boolean).length === 0}
                className="w-full py-3 px-6 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition font-medium flex items-center justify-center space-x-2"
              >
                <Database className="h-5 w-5" />
                <span>{isExporting ? 'Exporting...' : 'Start Backup'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Select All Popup */}
      {showSelectAllPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Select All Data Categories</h3>
                <button
                  onClick={() => setShowSelectAllPopup(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-4">
                  Select all data categories to include in your backup. This will select all available data types including optional system logs and settings.
                </p>
                
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-medium text-sm text-gray-900 mb-3">Categories to be selected:</h4>
                  <div className="space-y-2">
                    {backupItems.map(item => {
                      const Icon = item.icon
                      return (
                        <div key={item.id} className="flex items-center space-x-2 text-sm">
                          <Icon className="h-4 w-4 text-gray-600" />
                          <span className="font-medium">{item.name}</span>
                          <span className="text-gray-500">({item.size})</span>
                          {item.critical && (
                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">Critical</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <Database className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm text-blue-800">
                        <strong>Total estimated size:</strong> ~22.1 GB
                      </p>
                      <p className="text-xs text-blue-700 mt-1">
                        This includes all data categories and may take longer to process
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setSelectedItems({
                      users: true,
                      flights: true,
                      aircraft: true,
                      financial: true,
                      compliance: true,
                      system_logs: true,
                      settings: true
                    })
                    setShowSelectAllPopup(false)
                  }}
                  className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
                >
                  Select All
                </button>
                <button
                  onClick={() => setShowSelectAllPopup(false)}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
