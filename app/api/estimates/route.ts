import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { isFrontRangeServiceZip } from '@/lib/siteConfig'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const zipRaw = typeof data.zipCode === 'string' ? data.zipCode : ''
    if (!isFrontRangeServiceZip(zipRaw)) {
      return NextResponse.json(
        { success: false, message: 'ZIP code is outside our service area.' },
        { status: 400 }
      )
    }

    const zipDigits = zipRaw.replace(/\D/g, '').slice(0, 5)

    const attribution =
      data.attribution != null && typeof data.attribution === 'object' && !Array.isArray(data.attribution)
        ? data.attribution
        : undefined

    // Save lead to database
    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        zipCode: zipDigits,
        service: data.service ?? null,
        city: data.city,
        message: data.message,
        source: typeof data.source === 'string' ? data.source : 'form',
        page: typeof data.page === 'string' ? data.page : '/free-estimate',
        attribution: attribution as object | undefined,
        status: 'NEW',
      },
    })

    // TODO: Send email notification
    // TODO: Integrate with CRM (GoHighLevel, HubSpot, etc.)

    return NextResponse.json(
      { success: true, message: 'Estimate request received', id: lead.id },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing estimate:', error)
    return NextResponse.json(
      { success: false, message: 'Error processing request' },
      { status: 500 }
    )
  }
}
