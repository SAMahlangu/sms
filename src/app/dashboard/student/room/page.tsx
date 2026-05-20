'use client'

import React, { useState } from 'react'
import { ArrowLeft, Home, Users, Wifi as WifiIcon, Zap, Droplet, Wind } from 'lucide-react'
import Link from 'next/link'
import DashboardLayout from '@/components/dashboard/DashboardLayout'

export default function StudentRoomPage() {
  const [activeTab, setActiveTab] = useState('details')

  const roomDetails = {
    block: 'Block A',
    roomNumber: '201',
    floor: 2,
    capacity: 2,
    currentOccupants: 2,
    roomType: 'Double Occupancy',
    status: 'Occupied',
  }

  const amenities = [
    { icon: WifiIcon, name: 'WiFi', status: 'Active' },
    { icon: Zap, name: 'Electricity', status: 'Active' },
    { icon: Droplet, name: 'Water Supply', status: 'Active' },
    { icon: Wind, name: 'Air Conditioning', status: 'Active' },
  ]

  const occupants = [
    {
      id: 1,
      name: 'Ahmed Hassan',
      email: 'ahmed.hassan@university.edu',
      phone: '+20 123 456 7890',
      status: 'Active',
    },
    {
      id: 2,
      name: 'You',
      email: 'student@university.edu',
      phone: '+20 198 765 4321',
      status: 'Active',
    },
  ]

  const facilities = [
    { name: 'Bed', quantity: 2 },
    { name: 'Desk', quantity: 2 },
    { name: 'Chair', quantity: 2 },
    { name: 'Wardrobe', quantity: 2 },
    { name: 'Shelf', quantity: 2 },
  ]

  return (
    <DashboardLayout
      title="Room Details"
      subtitle="Complete room information and amenities"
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

      {/* Room Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-white mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-2">{roomDetails.block} • Room {roomDetails.roomNumber}</h1>
            <p className="text-blue-100">Floor {roomDetails.floor} • {roomDetails.roomType}</p>
          </div>
          <div className="text-right">
            <div className="bg-green-500 px-4 py-2 rounded-full font-semibold inline-block">
              {roomDetails.status}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b">
        <button
          onClick={() => setActiveTab('details')}
          className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
            activeTab === 'details'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Details
        </button>
        <button
          onClick={() => setActiveTab('amenities')}
          className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
            activeTab === 'amenities'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Amenities
        </button>
        <button
          onClick={() => setActiveTab('occupants')}
          className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
            activeTab === 'occupants'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Occupants
        </button>
        <button
          onClick={() => setActiveTab('facilities')}
          className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
            activeTab === 'facilities'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Facilities
        </button>
      </div>

      {/* Details Tab */}
      {activeTab === 'details' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Home size={20} className="text-blue-600" />
              Room Information
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Block</p>
                <p className="text-lg font-semibold text-gray-900">{roomDetails.block}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Room Number</p>
                <p className="text-lg font-semibold text-gray-900">{roomDetails.roomNumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Floor</p>
                <p className="text-lg font-semibold text-gray-900">{roomDetails.floor}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Room Type</p>
                <p className="text-lg font-semibold text-gray-900">{roomDetails.roomType}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Users size={20} className="text-blue-600" />
              Capacity & Occupancy
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Room Capacity</p>
                <p className="text-lg font-semibold text-gray-900">{roomDetails.capacity} Students</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Current Occupants</p>
                <p className="text-lg font-semibold text-green-600">{roomDetails.currentOccupants}/{roomDetails.capacity}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Room Status</p>
                <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {roomDetails.status}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Amenities Tab */}
      {activeTab === 'amenities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {amenities.map((amenity, idx) => {
            const Icon = amenity.icon
            return (
              <div key={idx} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Icon size={24} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{amenity.name}</p>
                      <p className="text-sm text-gray-600">{amenity.status}</p>
                    </div>
                  </div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Occupants Tab */}
      {activeTab === 'occupants' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Phone</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                </tr>
              </thead>
              <tbody>
                {occupants.map((occupant, idx) => (
                  <tr key={idx} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{occupant.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{occupant.email}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{occupant.phone}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {occupant.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Facilities Tab */}
      {activeTab === 'facilities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {facilities.map((facility, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center">
                <p className="font-semibold text-gray-900">{facility.name}</p>
                <p className="text-2xl font-bold text-blue-600">{facility.quantity}</p>
              </div>
              <p className="text-sm text-gray-600 mt-2">Available in this room</p>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
