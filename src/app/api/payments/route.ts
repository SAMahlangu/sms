import { NextRequest, NextResponse } from 'next/server'

export async function GET(_request: NextRequest) {
  try {
    // Mock payment history data
    const paymentHistory = [
      {
        id: 1,
        transactionId: 'TXN-2025-001',
        amount: 25000,
        currency: 'EGP',
        date: '2025-01-15',
        status: 'completed',
        description: 'Semester Fee 2025',
        paymentMethod: 'Credit Card',
      },
      {
        id: 2,
        transactionId: 'TXN-2024-042',
        amount: 25000,
        currency: 'EGP',
        date: '2024-09-10',
        status: 'completed',
        description: 'Semester Fee 2024',
        paymentMethod: 'Bank Transfer',
      },
    ]

    return NextResponse.json(
      {
        success: true,
        data: paymentHistory,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch payment history',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Mock payment processing
    const payment = {
      transactionId: `TXN-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      amount: body.amount,
      currency: body.currency || 'EGP',
      date: new Date().toISOString(),
      status: 'completed',
      description: body.description,
      paymentMethod: body.paymentMethod,
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Payment processed successfully',
        data: payment,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to process payment',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
