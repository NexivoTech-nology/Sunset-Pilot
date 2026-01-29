'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, Fuel, TrendingUp, Droplet, Gauge, Search, Plus, Eye, Edit, Trash2, BarChart3, Truck, AlertTriangle, Download
} from 'lucide-react'

interface FuelTransaction {
  id: string
  aircraft_tail_number: string
  fuel_type: string
  quantity_gallons: number
  total_cost: number
  transaction_date: string
  operator_name: string
}

interface FuelInventory {
  id: string
  fuel_type: string
  current_gallons: number
  capacity_gallons: number
  tank_status: string
  cost_per_gallon: number
}

export default function ManagerFuel() {
  const [transactions, setTransactions] = useState<FuelTransaction[]>([])
  const [inventory, setInventory] = useState<FuelInventory[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'transactions' | 'inventory'>('transactions')
  const [showAddTransactionModal, setShowAddTransactionModal] = useState(false)
  const [showPreviewModal, setShowPreviewModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState<FuelTransaction | null>(null)
  const [editingTransaction, setEditingTransaction] = useState<FuelTransaction | null>(null)
  const [editFormErrors, setEditFormErrors] = useState<Record<string, string>>({})
  const [showExportModal, setShowExportModal] = useState(false)
  const [newTransaction, setNewTransaction] = useState<Partial<FuelTransaction>>({
    aircraft_tail_number: '',
    fuel_type: 'avgas_100ll',
    quantity_gallons: 0,
    total_cost: 0,
    operator_name: '',
    transaction_date: new Date().toISOString().split('T')[0]
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    fetchFuelData()
  }, [])

  const fetchFuelData = async () => {
    const mockTransactions: FuelTransaction[] = [
      {
        id: 'fuel-1',
        aircraft_tail_number: 'N12345',
        fuel_type: 'avgas_100ll',
        quantity_gallons: 25,
        total_cost: 162.50,
        transaction_date: '2026-01-28',
        operator_name: 'John Smith'
      },
      {
        id: 'fuel-2',
        aircraft_tail_number: 'N67890',
        fuel_type: 'avgas_100ll',
        quantity_gallons: 30,
        total_cost: 195.00,
        transaction_date: '2026-01-28',
        operator_name: 'Mike Johnson'
      }
    ]

    const mockInventory: FuelInventory[] = [
      {
        id: 'inv-1',
        fuel_type: 'avgas_100ll',
        current_gallons: 2500,
        capacity_gallons: 5000,
        tank_status: 'normal',
        cost_per_gallon: 6.50
      },
      {
        id: 'inv-2',
        fuel_type: 'jet_a',
        current_gallons: 800,
        capacity_gallons: 2000,
        tank_status: 'low',
        cost_per_gallon: 5.80
      }
    ]

    setTransactions(mockTransactions)
    setInventory(mockInventory)
    setLoading(false)
  }

  const totalFuelCost = transactions.reduce((sum, t) => sum + t.total_cost, 0)
  const totalGallons = transactions.reduce((sum, t) => sum + t.quantity_gallons, 0)

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading fuel management data...</p>
        </div>
      </div>
    )
  }

  const handleAddTransaction = () => {
    setShowAddTransactionModal(true)
  }

  const handlePreviewTransaction = (transaction: FuelTransaction) => {
    setSelectedTransaction(transaction)
    setShowPreviewModal(true)
  }

  const handleEditTransaction = (transaction: FuelTransaction) => {
    setEditingTransaction(transaction)
    setShowEditModal(true)
  }

  const handleSaveTransaction = () => {
    if (validateEditForm() && editingTransaction) {
      setTransactions(prev => prev.map(t => 
        t.id === editingTransaction.id ? editingTransaction : t
      ))
      setShowEditModal(false)
      setEditingTransaction(null)
      setEditFormErrors({})
    }
  }

  const handleInputChange = (field: keyof FuelTransaction, value: string | number) => {
    if (editingTransaction) {
      setEditingTransaction({
        ...editingTransaction,
        [field]: value
      })
    }
  }

  const handleDeleteTransaction = (transactionId: string) => {
    if (window.confirm('Are you sure you want to delete this fuel transaction? This action cannot be undone.')) {
      setTransactions(prev => prev.filter(t => t.id !== transactionId))
    }
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}

    if (!newTransaction.aircraft_tail_number) {
      errors.aircraft_tail_number = 'Aircraft tail number is required'
    } else if (!/^[N]\d{5}$/.test(newTransaction.aircraft_tail_number)) {
      errors.aircraft_tail_number = 'Invalid tail number format (e.g., N12345)'
    }

    if (!newTransaction.fuel_type) {
      errors.fuel_type = 'Fuel type is required'
    }

    if (!newTransaction.quantity_gallons || newTransaction.quantity_gallons <= 0) {
      errors.quantity_gallons = 'Quantity must be greater than 0'
    }

    if (!newTransaction.total_cost || newTransaction.total_cost <= 0) {
      errors.total_cost = 'Total cost must be greater than 0'
    }

    if (!newTransaction.operator_name?.trim()) {
      errors.operator_name = 'Operator name is required'
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleNewTransactionChange = (field: keyof FuelTransaction, value: string | number) => {
    setNewTransaction(prev => ({
      ...prev,
      [field]: value
    }))
    // Clear error for this field when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  const handleAddNewTransaction = () => {
    if (validateForm()) {
      const transaction: FuelTransaction = {
        id: `fuel-${Date.now()}`,
        aircraft_tail_number: newTransaction.aircraft_tail_number!,
        fuel_type: newTransaction.fuel_type!,
        quantity_gallons: newTransaction.quantity_gallons!,
        total_cost: newTransaction.total_cost!,
        operator_name: newTransaction.operator_name!,
        transaction_date: newTransaction.transaction_date!
      }
      setTransactions(prev => [transaction, ...prev])
      setShowAddTransactionModal(false)
      // Reset form
      setNewTransaction({
        aircraft_tail_number: '',
        fuel_type: 'avgas_100ll',
        quantity_gallons: 0,
        total_cost: 0,
        operator_name: '',
        transaction_date: new Date().toISOString().split('T')[0]
      })
      setFormErrors({})
    }
  }

  const validateEditForm = () => {
    if (!editingTransaction) return false
    
    const errors: Record<string, string> = {}

    if (!editingTransaction.aircraft_tail_number) {
      errors.aircraft_tail_number = 'Aircraft tail number is required'
    } else if (!/^[N]\d{5}$/.test(editingTransaction.aircraft_tail_number)) {
      errors.aircraft_tail_number = 'Invalid tail number format (e.g., N12345)'
    }

    if (!editingTransaction.fuel_type) {
      errors.fuel_type = 'Fuel type is required'
    }

    if (!editingTransaction.quantity_gallons || editingTransaction.quantity_gallons <= 0) {
      errors.quantity_gallons = 'Quantity must be greater than 0'
    }

    if (!editingTransaction.total_cost || editingTransaction.total_cost <= 0) {
      errors.total_cost = 'Total cost must be greater than 0'
    }

    if (!editingTransaction.operator_name?.trim()) {
      errors.operator_name = 'Operator name is required'
    }

    setEditFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleEditInputChange = (field: keyof FuelTransaction, value: string | number) => {
    if (editingTransaction) {
      setEditingTransaction({
        ...editingTransaction,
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

  const handleExportTransactions = (format: 'csv' | 'excel' | 'pdf') => {
    // In a real application, this would generate and download the file
    // For demo purposes, we'll show a success message
    alert(`Exporting ${transactions.length} fuel transactions as ${format.toUpperCase()} format...`)
    
    // Simulate file download
    const data = transactions.map(t => ({
      Date: t.transaction_date,
      'Aircraft Tail Number': t.aircraft_tail_number,
      'Fuel Type': t.fuel_type.replace('_', ' ').toUpperCase(),
      'Quantity (Gallons)': t.quantity_gallons,
      'Total Cost ($)': t.total_cost.toFixed(2),
      'Operator Name': t.operator_name
    }))

    console.log('Export Data:', data)
    setShowExportModal(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/manager-fleet" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Fleet
            </Link>
            <h1 className="text-xl font-semibold text-gray-900">Fuel Management</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Statistics Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Cost</span>
              <TrendingUp className="h-5 w-5 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-purple-600">${totalFuelCost.toFixed(2)}</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Gallons</span>
              <Droplet className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-blue-600">{totalGallons.toLocaleString()}</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Avg Cost/Gallon</span>
              <Gauge className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-green-600">${(totalFuelCost / totalGallons).toFixed(2)}</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Low Inventory</span>
              <AlertTriangle className="h-5 w-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-orange-600">
              {inventory.filter(inv => inv.tank_status === 'low').length}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('transactions')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'transactions'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-4 w-4" />
                <span>Transactions</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'inventory'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Gauge className="h-4 w-4" />
                <span>Inventory</span>
              </div>
            </button>
          </div>
        </div>

        {/* Transactions Tab */}
        {activeTab === 'transactions' && (
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center">
              <h2 className="text-lg font-semibold">Fuel Transactions</h2>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setShowExportModal(true)}
                  className="px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition flex items-center space-x-2"
                >
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </button>
                <button 
                  onClick={handleAddTransaction}
                  className="px-3 py-2 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 transition flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Transaction</span>
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aircraft</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fuel Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Gallons</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cost</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Operator</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {transactions.map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(transaction.transaction_date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {transaction.aircraft_tail_number}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {transaction.fuel_type.toUpperCase()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {transaction.quantity_gallons}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${transaction.total_cost.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {transaction.operator_name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => handlePreviewTransaction(transaction)}
                            className="text-purple-600 hover:text-purple-900"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleEditTransaction(transaction)}
                            className="text-gray-600 hover:text-gray-900"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteTransaction(transaction.id)}
                            className="text-red-600 hover:text-red-900"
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
        )}

        {/* Inventory Tab */}
        {activeTab === 'inventory' && (
          <div className="grid md:grid-cols-2 gap-6">
            {inventory.map((tank) => (
              <div key={tank.id} className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {tank.fuel_type.toUpperCase()} Tank
                  </h3>
                  <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    tank.tank_status === 'low' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {tank.tank_status.toUpperCase()}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Current Level</span>
                      <span className="font-medium">{tank.current_gallons.toLocaleString()} / {tank.capacity_gallons.toLocaleString()} gal</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${
                          tank.tank_status === 'low' ? 'bg-yellow-600' : 'bg-green-600'
                        }`}
                        style={{ width: `${(tank.current_gallons / tank.capacity_gallons) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Cost/Gallon:</span>
                      <span className="ml-2 font-medium">${tank.cost_per_gallon}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Capacity:</span>
                      <span className="ml-2 font-medium">{tank.capacity_gallons.toLocaleString()} gal</span>
                    </div>
                  </div>

                  {tank.tank_status === 'low' && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                      <div className="flex items-center">
                        <AlertTriangle className="h-4 w-4 text-yellow-600 mr-2" />
                        <span className="text-sm text-yellow-800">
                          Fuel level is low. Schedule delivery soon.
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Transaction Modal */}
      {showAddTransactionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Add Fuel Transaction</h2>
              <button
                onClick={() => setShowAddTransactionModal(false)}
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
                  Aircraft Tail Number <span className="text-red-500">*</span>
                </label>
                <select
                  value={newTransaction.aircraft_tail_number}
                  onChange={(e) => handleNewTransactionChange('aircraft_tail_number', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                    formErrors.aircraft_tail_number ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Aircraft</option>
                  <option value="N12345">N12345 - Cessna 172</option>
                  <option value="N23456">N23456 - Piper Archer</option>
                  <option value="N34567">N34567 - Beech Bonanza</option>
                  <option value="N45678">N45678 - Cirrus SR22</option>
                  <option value="N56789">N56789 - Diamond DA40</option>
                </select>
                {formErrors.aircraft_tail_number && (
                  <p className="text-red-500 text-sm mt-1">{formErrors.aircraft_tail_number}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fuel Type <span className="text-red-500">*</span>
                </label>
                <select 
                  value={newTransaction.fuel_type}
                  onChange={(e) => handleNewTransactionChange('fuel_type', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                    formErrors.fuel_type ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="avgas_100ll">Avgas 100LL</option>
                  <option value="jet_a">Jet A</option>
                  <option value="jet_a1">Jet A1</option>
                </select>
                {formErrors.fuel_type && (
                  <p className="text-red-500 text-sm mt-1">{formErrors.fuel_type}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Quantity (Gallons) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={newTransaction.quantity_gallons || ''}
                  onChange={(e) => handleNewTransactionChange('quantity_gallons', parseFloat(e.target.value) || 0)}
                  placeholder="25"
                  min="0.1"
                  step="0.1"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                    formErrors.quantity_gallons ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {formErrors.quantity_gallons && (
                  <p className="text-red-500 text-sm mt-1">{formErrors.quantity_gallons}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Total Cost ($) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={newTransaction.total_cost || ''}
                  onChange={(e) => handleNewTransactionChange('total_cost', parseFloat(e.target.value) || 0)}
                  placeholder="162.50"
                  min="0.01"
                  step="0.01"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                    formErrors.total_cost ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {formErrors.total_cost && (
                  <p className="text-red-500 text-sm mt-1">{formErrors.total_cost}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Operator Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newTransaction.operator_name || ''}
                  onChange={(e) => handleNewTransactionChange('operator_name', e.target.value)}
                  placeholder="John Smith"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                    formErrors.operator_name ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {formErrors.operator_name && (
                  <p className="text-red-500 text-sm mt-1">{formErrors.operator_name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Transaction Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={newTransaction.transaction_date}
                  onChange={(e) => handleNewTransactionChange('transaction_date', e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium">Required Fields:</p>
                  <p>All fields marked with <span className="text-red-500">*</span> are required and must be completed before adding the transaction.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAddTransactionModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>
              <button
                onClick={handleAddNewTransaction}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                Add Transaction
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preview Transaction Modal */}
      {showPreviewModal && selectedTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Transaction Details</h2>
              <button
                onClick={() => setShowPreviewModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Transaction Information</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transaction ID:</span>
                    <span className="font-medium">{selectedTransaction.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">{new Date(selectedTransaction.transaction_date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Aircraft:</span>
                    <span className="font-medium">{selectedTransaction.aircraft_tail_number}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fuel Type:</span>
                    <span className="font-medium">{selectedTransaction.fuel_type.replace('_', ' ').toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Quantity:</span>
                    <span className="font-medium">{selectedTransaction.quantity_gallons} gallons</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Cost:</span>
                    <span className="font-medium text-green-600">${selectedTransaction.total_cost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Operator:</span>
                    <span className="font-medium">{selectedTransaction.operator_name}</span>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center">
                  <Fuel className="h-5 w-5 text-purple-600 mr-2" />
                  <div>
                    <p className="text-sm text-purple-800">
                      <strong>Cost per gallon:</strong> ${(selectedTransaction.total_cost / selectedTransaction.quantity_gallons).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowPreviewModal(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Transaction Modal */}
      {showEditModal && editingTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Edit Fuel Transaction</h2>
              <button
                onClick={() => {
                  setShowEditModal(false)
                  setEditingTransaction(null)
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
                  Aircraft Tail Number <span className="text-red-500">*</span>
                </label>
                <select
                  value={editingTransaction?.aircraft_tail_number || ''}
                  onChange={(e) => handleEditInputChange('aircraft_tail_number', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                    editFormErrors.aircraft_tail_number ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Aircraft</option>
                  <option value="N12345">N12345 - Cessna 172</option>
                  <option value="N23456">N23456 - Piper Archer</option>
                  <option value="N34567">N34567 - Beech Bonanza</option>
                  <option value="N45678">N45678 - Cirrus SR22</option>
                  <option value="N56789">N56789 - Diamond DA40</option>
                </select>
                {editFormErrors.aircraft_tail_number && (
                  <p className="text-red-500 text-sm mt-1">{editFormErrors.aircraft_tail_number}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fuel Type <span className="text-red-500">*</span>
                </label>
                <select 
                  value={editingTransaction?.fuel_type || ''}
                  onChange={(e) => handleEditInputChange('fuel_type', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                    editFormErrors.fuel_type ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Fuel Type</option>
                  <option value="avgas_100ll">Avgas 100LL</option>
                  <option value="jet_a">Jet A</option>
                  <option value="jet_a1">Jet A1</option>
                </select>
                {editFormErrors.fuel_type && (
                  <p className="text-red-500 text-sm mt-1">{editFormErrors.fuel_type}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Quantity (Gallons) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={editingTransaction?.quantity_gallons || ''}
                  onChange={(e) => handleEditInputChange('quantity_gallons', parseFloat(e.target.value) || 0)}
                  min="0.1"
                  step="0.1"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                    editFormErrors.quantity_gallons ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {editFormErrors.quantity_gallons && (
                  <p className="text-red-500 text-sm mt-1">{editFormErrors.quantity_gallons}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Total Cost ($) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={editingTransaction?.total_cost || ''}
                  onChange={(e) => handleEditInputChange('total_cost', parseFloat(e.target.value) || 0)}
                  step="0.01"
                  min="0.01"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                    editFormErrors.total_cost ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {editFormErrors.total_cost && (
                  <p className="text-red-500 text-sm mt-1">{editFormErrors.total_cost}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Operator Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={editingTransaction?.operator_name || ''}
                  onChange={(e) => handleEditInputChange('operator_name', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                    editFormErrors.operator_name ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {editFormErrors.operator_name && (
                  <p className="text-red-500 text-sm mt-1">{editFormErrors.operator_name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Transaction Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={editingTransaction?.transaction_date || ''}
                  onChange={(e) => handleEditInputChange('transaction_date', e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium">Required Fields:</p>
                  <p>All fields marked with <span className="text-red-500">*</span> are required and must be completed before saving the transaction.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowEditModal(false)
                  setEditingTransaction(null)
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveTransaction}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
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
              <h2 className="text-xl font-semibold">Export Fuel Transactions</h2>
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
                  <p><strong>Total Transactions:</strong> {transactions.length}</p>
                  <p><strong>Date Range:</strong> {
                    transactions.length > 0 
                      ? `${new Date(Math.min(...transactions.map(t => new Date(t.transaction_date).getTime()))).toLocaleDateString()} - ${new Date(Math.max(...transactions.map(t => new Date(t.transaction_date).getTime()))).toLocaleDateString()}`
                      : 'No transactions'
                  }</p>
                  <p><strong>Total Gallons:</strong> {transactions.reduce((sum, t) => sum + t.quantity_gallons, 0).toLocaleString()}</p>
                  <p><strong>Total Cost:</strong> ${transactions.reduce((sum, t) => sum + t.total_cost, 0).toFixed(2)}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Select Export Format</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleExportTransactions('csv')}
                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Export as CSV</span>
                  </button>
                  
                  <button
                    onClick={() => handleExportTransactions('excel')}
                    className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Export as Excel</span>
                  </button>
                  
                  <button
                    onClick={() => handleExportTransactions('pdf')}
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
                    <p>The exported file will include all transaction data including dates, aircraft information, fuel types, quantities, costs, and operator names.</p>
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
  )
}
