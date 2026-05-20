'use client'

import React from 'react'
import { Home, AlertCircle, CreditCard, MessageCircle, Users, Wifi, Zap } from 'lucide-react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import StatCard from '@/components/dashboard/StatCard'
import DashboardCard from '@/components/dashboard/DashboardCard'
import AIAssistant from '@/components/dashboard/AIAssistant'

export default function StudentDashboard() {
  const router = useRouter()

  const downloadReceipt = () => {
    // Generate a simple receipt file
    const receiptContent = `
      ==========================================
      PAYMENT RECEIPT
      ==========================================
      Date: ${new Date().toLocaleDateString()}
      Transaction ID: TXN-2025-${Math.random().toString(36).substr(2, 9).toUpperCase()}
      
      Amount: 25,000 EGP
      Semester: 2025
      Status: PAID
      Payment Method: Credit Card
      
      Student: Block A • Room 201
      
      ==========================================
    `
    
    const element = document.createElement('a')
    const file = new Blob([receiptContent], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = 'receipt_2025.txt'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <>
      <DashboardLayout
        title="Welcome Back! 👋"
        subtitle="Block A • Room 201"
        role="student"
      >
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Home}
            label="Room Status"
            value="Occupied"
            changeType="positive"
            change="✓ All Good"
            role="student"
          />
          <StatCard
            icon={CreditCard}
            label="Payment Status"
            value="Paid"
            changeType="positive"
            change="Semester 2025"
            role="student"
          />
          <StatCard
            icon={AlertCircle}
            label="Open Issues"
            value="1"
            changeType="neutral"
            change="WiFi maintenance"
            role="student"
          />
          <StatCard
            icon={MessageCircle}
            label="Announcements"
            value="3"
            changeType="neutral"
            change="2 unread"
            role="student"
          />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* My Room Panel */}
            <DashboardCard
              title="My Room"
              icon={Home}
              action={{ label: 'View Details', onClick: () => router.push('/dashboard/student/room') }}
            >
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Block</p>
                  <p className="text-lg font-semibold text-gray-900">Block A</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Room Number</p>
                  <p className="text-lg font-semibold text-gray-900">201</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Occupants</p>
                  <p className="text-lg font-semibold text-gray-900">2 Students</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Amenities</p>
                  <div className="flex gap-2 mt-2">
                    <div className="flex items-center gap-1 px-3 py-1 bg-blue-100 rounded-full text-sm">
                      <Wifi size={14} /> WiFi
                    </div>
                    <div className="flex items-center gap-1 px-3 py-1 bg-blue-100 rounded-full text-sm">
                      <Zap size={14} /> AC
                    </div>
                  </div>
                </div>
              </div>
            </DashboardCard>

            {/* Maintenance Panel */}
            <DashboardCard
              title="Maintenance Requests"
              icon={AlertCircle}
              action={{ label: 'Report Issue', onClick: () => router.push('/dashboard/student/maintenance') }}
            >
              <div className="space-y-3">
                <div className="border-l-4 border-yellow-500 pl-4 py-2">
                  <p className="font-semibold text-gray-900">WiFi Not Working</p>
                  <p className="text-sm text-gray-600">In Progress</p>
                  <p className="text-xs text-gray-500 mt-1">Assigned to: Maintenance Team</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <p className="font-semibold text-gray-900">Light Bulb Replacement</p>
                  <p className="text-sm text-gray-600 text-green-600">Completed</p>
                  <p className="text-xs text-gray-500 mt-1">Completed on: May 10</p>
                </div>
              </div>
            </DashboardCard>

            {/* Payments Panel */}
            <DashboardCard
              title="Payments"
              icon={CreditCard}
              action={{ label: 'View History', onClick: () => router.push('/dashboard/student/maintenance') }}
            >
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-gray-600">Semester Fee</p>
                  <p className="text-2xl font-bold text-green-700">Paid</p>
                  <p className="text-xs text-gray-500 mt-1">Amount: 25,000 EGP</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Next Payment</p>
                  <p className="font-semibold text-gray-900">July 15, 2025</p>
                </div>
                <button onClick={downloadReceipt} className="w-full py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                  Download Receipt
                </button>
              </div>
            </DashboardCard>
          </div>

          {/* Announcements Feed */}
          <DashboardCard
            title="Latest Announcements"
            icon={MessageCircle}
            className="mt-6"
          >
            <div className="space-y-4">
              {[
                {
                  title: '💧 Water Maintenance',
                  desc: 'Water maintenance in Block A & B on Friday 10 AM - 2 PM',
                  date: 'May 15, 2025',
                },
                {
                  title: '🔍 Room Inspections',
                  desc: 'Quarterly room inspections scheduled for next week',
                  date: 'May 14, 2025',
                },
                {
                  title: '🎉 Community Event',
                  desc: 'Annual Residence Hall Gathering - Sports & Socializing',
                  date: 'May 20, 2025',
                },
              ].map((item, idx) => (
                <div key={idx} className="border-l-4 border-blue-400 pl-4 pb-4 border-b last:border-b-0">
                  <p className="font-semibold text-gray-900">{item.title}</p>
                  <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
                  <p className="text-xs text-gray-500 mt-2">{item.date}</p>
                </div>
              ))}
            </div>
          </DashboardCard>
      </DashboardLayout>

      <AIAssistant />
    </>
  )
}
