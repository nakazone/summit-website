'use server'

import { randomUUID } from 'crypto'
import { promises as fs } from 'fs'
import path from 'path'
import { headers } from 'next/headers'
import { z } from 'zod'

const SOURCE_VALUES = ['google', 'referral', 'social', 'driving', 'other'] as const

const leadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z
    .string()
    .trim()
    .min(10, 'Enter a valid phone number.')
    .regex(/^[\d\s()+\-.]{10,}$/, 'Enter a valid phone number.'),
  service: z.enum(
    [
      'hardwood-installation',
      'hardwood-refinishing',
      'lvp-installation',
      'laminate',
      'water-damage',
      'custom-stairs',
      'not-sure',
    ],
    { errorMap: () => ({ message: 'Please select a service.' }) },
  ),
})

export type SubmitLeadState =
  | { success: true; message: string }
  | { success: false; error: string }

const LEADS_PATH = path.join(process.cwd(), 'data', 'leads.json')

async function appendLead(entry: Record<string, unknown>) {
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

async function sendLeadEmail(payload: {
  name: string
  phone: string
  service: string
  source?: string
}) {
  const key = process.env.RESEND_API_KEY
  const to = process.env.BUSINESS_EMAIL
  if (!key || !to) return

  const { Resend } = await import('resend')
  const resend = new Resend(key)
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || 'Summit Flooring <onboarding@resend.dev>'
  const lines = [
    `New lead from website`,
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Service: ${payload.service}`,
    payload.source ? `Source: ${payload.source}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  await resend.emails.send({
    from,
    to: [to],
    subject: `Lead: ${payload.name} — ${payload.service}`,
    text: lines,
  })
}

/**
 * Validates HeroLeadForm submissions, appends JSON to data/leads.json, and emails via Resend when configured.
 */
export async function submitLead(formData: FormData): Promise<SubmitLeadState> {
  const sourceRaw = formData.get('source')
  const sourceNormalized =
    typeof sourceRaw === 'string' && SOURCE_VALUES.includes(sourceRaw as (typeof SOURCE_VALUES)[number])
      ? sourceRaw
      : undefined

  const parsed = leadSchema.safeParse({
    name: formData.get('name'),
    phone: formData.get('phone'),
    service: formData.get('service'),
  })

  if (!parsed.success) {
    const msg = parsed.error.flatten().fieldErrors
    const first = Object.values(msg).flat()[0]
    return { success: false, error: first || 'Please check the form and try again.' }
  }

  const { name, phone, service } = parsed.data
  const source = sourceNormalized
  const h = headers()
  const ip =
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    h.get('x-real-ip') ||
    'unknown'

  const entry = {
    id: randomUUID(),
    name,
    phone,
    service,
    source: source ?? null,
    timestamp: new Date().toISOString(),
    ip,
  }

  try {
    await appendLead(entry)
  } catch (e) {
    console.error('appendLead', e)
    return { success: false, error: 'Could not save your request. Please call us or try again later.' }
  }

  try {
    await sendLeadEmail({ name, phone, service, source })
  } catch (e) {
    console.error('sendLeadEmail', e)
    /* lead still saved to file */
  }

  return {
    success: true,
    message: `Thanks ${name}! We'll call you within 2 hours.`,
  }
}
