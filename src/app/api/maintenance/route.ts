import { NextRequest, NextResponse } from 'next/server'

export async function GET(_request: NextRequest) {
  try {
    // Mock maintenance requests data
    const maintenanceRequests = [
      {
        id: 1,
        title: 'WiFi Not Working',
        description: 'WiFi connection is unstable in the room',
        category: 'connectivity',
        status: 'in-progress',
        priority: 'high',
        createdDate: '2025-05-12',
        lastUpdated: '2025-05-12T10:30:00Z',
        assignedTo: 'Ahmed Ali',
        estimatedCompletion: '2025-05-13',
      },
      {
        id: 2,
        title: 'Light Bulb Replacement',
        description: 'Desk light bulb is burnt out',
        category: 'electrical',
        status: 'completed',
        priority: 'normal',
        createdDate: '2025-05-10',
        completedDate: '2025-05-10',
        assignedTo: 'Mohammad Hassan',
      },
    ]

    return NextResponse.json(
      {
        success: true,
        data: maintenanceRequests,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch maintenance requests',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.title || !body.description) {
      return NextResponse.json(
        {
          success: false,
          message: 'Title and description are required',
        },
        { status: 400 }
      )
    }

    // Mock maintenance request creation
    const newRequest = {
      id: Math.floor(Math.random() * 1000),
      ...body,
      status: 'pending',
      createdDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString(),
      assignedTo: 'Not Assigned',
      estimatedCompletion: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0],
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Maintenance request created successfully',
        data: newRequest,
      },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to create maintenance request',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
