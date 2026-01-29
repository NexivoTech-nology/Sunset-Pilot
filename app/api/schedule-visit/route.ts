import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      firstName,
      lastName,
      email,
      phone,
      preferredDate,
      preferredTime,
      visitType,
      interests,
      message
    } = body

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !preferredDate || !preferredTime || !visitType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Validate phone format (basic validation)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/
    if (!phoneRegex.test(phone)) {
      return NextResponse.json(
        { error: 'Invalid phone format' },
        { status: 400 }
      )
    }

    // Validate date is not in the past
    const visitDate = new Date(preferredDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    if (visitDate < today) {
      return NextResponse.json(
        { error: 'Preferred date cannot be in the past' },
        { status: 400 }
      )
    }

    // Validate visit type
    const validVisitTypes = ['individual', 'group', 'family', 'school']
    if (!validVisitTypes.includes(visitType)) {
      return NextResponse.json(
        { error: 'Invalid visit type' },
        { status: 400 }
      )
    }

    // Insert into database
    const { data, error } = await supabase
      .from('campus_visit_submissions')
      .insert({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.toLowerCase().trim(),
        phone: phone.trim(),
        preferred_date: preferredDate,
        preferred_time: preferredTime,
        visit_type: visitType,
        interests: interests || [],
        message: message?.trim() || null,
        status: 'pending'
      })
      .select()
      .single()

    if (error) {
      console.error('Database error:', error)
      return NextResponse.json(
        { error: 'Failed to save submission' },
        { status: 500 }
      )
    }

    // TODO: Send confirmation email to visitor
    // TODO: Send notification email to admissions team
    // TODO: Add to calendar or scheduling system

    return NextResponse.json({
      success: true,
      message: 'Campus visit scheduled successfully',
      submissionId: data.id
    })

  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}
