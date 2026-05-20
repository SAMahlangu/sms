'use client'

import React, { useState } from 'react'
import { ArrowLeft, Plus, AlertCircle, CheckCircle, Clock, Trash2 } from 'lucide-react'
import Link from 'next/link'
import DashboardLayout from '@/components/dashboard/DashboardLayout'

export default function MaintenanceRequestsPage() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'other',
    priority: 'normal',
  })

  const [requests, setRequests] = useState([
    {
      id: 1,
      title: 'WiFi Not Working',
      description: 'WiFi connection is unstable in the room',
      category: 'connectivity',
      status: 'in-progress',
      priority: 'high',
      createdDate: 'May 12, 2025',
      lastUpdated: 'May 12, 2025 - 10:30 AM',
      assignedTo: 'Ahmed Ali',
      estimatedCompletion: 'May 13, 2025',
    },
    {
      id: 2,
      title: 'Light Bulb Replacement',
      description: 'Desk light bulb is burnt out',
      category: 'electrical',
      status: 'completed',
      priority: 'normal',
      createdDate: 'May 10, 2025',
      lastUpdated: 'May 10, 2025 - 2:45 PM',
      assignedTo: 'Mohammad Hassan',
      completedDate: 'May 10, 2025',
    },
    {
      id: 3,
      title: 'Door Lock Issue',
      description: 'Door lock is jamming',
      category: 'security',
      status: 'pending',
      priority: 'high',
      createdDate: 'May 11, 2025',
      lastUpdated: 'May 11, 2025 - 3:15 PM',
      assignedTo: 'Not Assigned',
      estimatedCompletion: 'May 14, 2025',
    },
  ])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title || !formData.description) {
      alert('Please fill in all fields')
      return
    }

    const newRequest = {
      id: requests.length + 1,
      ...formData,
      status: 'pending',
      createdDate: new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      }),
      lastUpdated: new Date().toLocaleString('en-US'),
      assignedTo: 'Not Assigned',
      estimatedCompletion: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
    }

    setRequests([newRequest, ...requests])
    setFormData({ title: '', description: '', category: 'other', priority: 'normal' })
    setShowForm(false)
  }

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this request?')) {
      setRequests(requests.filter(req => req.id !== id))
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-600" size={20} />
      case 'in-progress':
        return <Clock className="text-blue-600" size={20} />
      default:
        return <AlertCircle className="text-yellow-600" size={20} />
    }
  }

  const getStatusBadge = (status: string) => {
    const styles: Record<string, { bg: string; text: string }> = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700' },
      'in-progress': { bg: 'bg-blue-100', text: 'text-blue-700' },
      completed: { bg: 'bg-green-100', text: 'text-green-700' },
    }
    const style = styles[status] || styles.pending
    return (
      <span className={`${style.bg} ${style.text} px-3 py-1 rounded-full text-xs font-semibold`}>
        {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
      </span>
    )
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600'
      case 'normal':
        return 'text-blue-600'
      case 'low':
        return 'text-gray-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <DashboardLayout
      title="Maintenance Requests"
      subtitle="View and manage your room maintenance requests"
      role="student"
    >
      <div className="mb-6">
        <Link
          href="/dashboard/student"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </Link>
      </div>

      {/* Header with Add Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Your Requests</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          New Request
        </button>
      </div>

      {/* Add Request Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6 border-l-4 border-blue-600">
          <h3 className="text-lg font-semibold mb-4">Submit New Maintenance Request</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Request Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Fix broken window"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the issue in detail"
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="other">Other</option>
                  <option value="electrical">Electrical</option>
                  <option value="plumbing">Plumbing</option>
                  <option value="connectivity">Connectivity</option>
                  <option value="security">Security</option>
                  <option value="furniture">Furniture</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="low">Low</option>
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Submit Request
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-300 text-gray-900 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Requests List */}
      <div className="space-y-4">
        {requests.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No maintenance requests yet</p>
          </div>
        ) : (
          requests.map((request) => (
            <div key={request.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="mt-1">{getStatusIcon(request.status)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{request.title}</h3>
                      {getStatusBadge(request.status)}
                    </div>
                    <p className="text-gray-600 mb-3">{request.description}</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Category</p>
                        <p className="font-medium text-gray-900">
                          {request.category.charAt(0).toUpperCase() + request.category.slice(1)}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Priority</p>
                        <p className={`font-medium ${getPriorityColor(request.priority)}`}>
                          {request.priority.charAt(0).toUpperCase() + request.priority.slice(1)}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Assigned To</p>
                        <p className="font-medium text-gray-900">{request.assignedTo}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">
                          {request.status === 'completed' ? 'Completed' : 'Est. Completion'}
                        </p>
                        <p className="font-medium text-gray-900">
                          {request.status === 'completed' ? request.completedDate : request.estimatedCompletion}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(request.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
                  title="Delete request"
                >
                  <Trash2 size={20} />
                </button>
              </div>
              <div className="flex gap-3 pt-4 border-t">
                <button className="flex-1 bg-blue-100 text-blue-700 py-2 rounded-lg hover:bg-blue-200 transition-colors font-medium">
                  View Details
                </button>
                {request.status !== 'completed' && (
                  <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                    Track Progress
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  )
}
