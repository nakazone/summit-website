'use server'

import { randomUUID } from 'crypto'
import { promises as fs } from 'fs'
import path from 'path'
import { headers } from 'next/headers'
import { z } from 'zod'

const estimateSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  squareFootage: z.coerce.number().int().min(100).max(5000),
  service: z.enum(['hardwood-installation', 'hardwood-refinishing', 'lvp-installation', 'laminate']),
  qualityTier: z.enum(['basic', 'standard', 'premium']),
  highTrafficAddOn: z.preprocess((val) => val === 'true' || val === true, z.boolean()),
})

export type SubmitEstimateState =
  | { success: true; message: string }
  | { success: false; error: string }

const LEADS_PATH = path.join(process.cwd(), 'data', 'leads.json')

async function appendEntry(entry: Record<string, unknown>) {
  await fs.mkdir(path.dirname(LEADS_PATH), { recursive: true })
  let leads: unknown[] = []
  try {
    const raw = await fs.readFile(LEADS_PATH, 'utf-8')
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) leads = parsed
  } catch {
    leads = []
  }
  leads.push(entry)
  await fs.writeFile(LEADS_PATH, JSON.stringify(leads, null, 2), 'utf-8')
}

async function sendEstimateEmail(payload: {
  email: string
  squareFootage: number
  service: string
  qualityTier: string
  highTrafficAddOn: boolean
}) {
  const key = process.env.RESEND_API_KEY
  const to = process.env.BUSINESS_EMAIL
  if (!key || !to) return

  const { Resend } = await import('resend')
  const resend = new Resend(key)
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || 'Summit Flooring <onboarding@resend.dev>'
  const text = [
    'Cost estimator — quote request',
    `Email: ${payload.email}`,
    `Square footage: ${payload.squareFootage}`,
    `Service: ${payload.service}`,
    `Quality tier: ${payload.qualityTier}`,
    `High traffic add-on: ${payload.highTrafficAddOn ? 'Yes' : 'No'}`,
  ].join('\n')

  await resend.emails.send({
    from,
    to: [to],
    subject: `Estimate request: ${payload.email}`,
    text,
  })
}

export async function submitEstimateRequest(formData: FormData): Promise<SubmitEstimateState> {
  const parsed = estimateSchema.safeParse({
    email: formData.get('email'),
    squareFootage: formData.get('squareFootage'),
    service: formData.get('service'),
    qualityTier: formData.get('qualityTier'),
    highTrafficAddOn: formData.get('highTrafficAddOn'),
  })

  if (!parsed.success) {
    const msg = parsed.error.flatten().fieldErrors
    const first = Object.values(msg).flat()[0]
    return { success: false, error: first || 'Please check the form and try again.' }
  }

  const { email, squareFootage, service, qualityTier, highTrafficAddOn } = parsed.data
  const h = headers()
  const ip =
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    h.get('x-real-ip') ||
    'unknown'

  const entry = {
    id: randomUUID(),
    kind: 'estimate-request' as const,
    email,
    squareFootage,
    service,
    qualityTier,
    highTrafficAddOn,
    timestamp: new Date().toISOString(),
    ip,
  }

  try {
    await appendEntry(entry)
  } catch (e) {
    console.error('submitEstimateRequest append', e)
    return { success: false, error: 'Could not save your request. Please call us or try again later.' }
  }

  try {
    await sendEstimateEmail({ email, squareFootage, service, qualityTier, highTrafficAddOn })
  } catch (e) {
    console.error('submitEstimateRequest email', e)
  }

  return {
    success: true,
    message: "Thanks! We'll email you a personalized quote shortly.",
  }
}
