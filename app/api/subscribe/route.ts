import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'edge'

interface SubscribeRequest {
  name: string
  email: string
  wallet?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: SubscribeRequest = await request.json()

    // Validate required fields
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Validate wallet address format (optional)
    if (body.wallet) {
      const walletRegex = /^0x[a-fA-F0-9]{40}$/
      if (!walletRegex.test(body.wallet)) {
        return NextResponse.json(
          { error: 'Invalid wallet address format' },
          { status: 400 }
        )
      }
    }

    // Log subscription (in production, save to database)
    console.log('New beta subscription:', {
      name: body.name,
      email: body.email,
      wallet: body.wallet || 'Not provided',
      timestamp: new Date().toISOString(),
    })

    // In production, you would:
    // 1. Save to database (e.g., Supabase, MongoDB)
    // 2. Send confirmation email
    // 3. Add to mailing list (e.g., Mailchimp, SendGrid)

    return NextResponse.json(
      {
        success: true,
        message: 'Successfully registered for beta access',
        data: {
          name: body.name,
          email: body.email,
          wallet: body.wallet || null,
          registeredAt: new Date().toISOString(),
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Subscribe API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

