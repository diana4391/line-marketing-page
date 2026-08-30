import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  message: z.string().min(1, 'Message is required').max(2000),
})

export type ContactInput = z.infer<typeof contactSchema>

export interface ContactResponse {
  success: boolean
  submissionId: string
  message: string
}

function getDbPath() {
  const dir = process.env.DATA_DIR ?? './data'
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  return path.join(dir, 'contacts.json')
}

function loadContacts(): unknown[] {
  const dbPath = getDbPath()
  if (!fs.existsSync(dbPath)) return []
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'))
  } catch {
    return []
  }
}

function saveContact(record: unknown) {
  const contacts = loadContacts()
  contacts.push(record)
  fs.writeFileSync(getDbPath(), JSON.stringify(contacts, null, 2))
}

async function sendEmailNotification(data: ContactInput, submissionId: string) {
  const adminEmail = process.env.ADMIN_EMAIL
  const smtpEndpoint = process.env.SMTP_ENDPOINT

  if (!adminEmail || !smtpEndpoint) {
    console.info('[contact] Email notification skipped (ADMIN_EMAIL or SMTP_ENDPOINT not set)')
    return
  }

  const payload = {
    to: adminEmail,
    subject: `New Contact Form Submission [${submissionId}]`,
    text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone ?? 'N/A'}\nMessage: ${data.message}`,
  }

  await fetch(smtpEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export const handleContact = createServerFn({ method: 'POST' })
  .validator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }): Promise<ContactResponse> => {
    const submissionId = `CONTACT-${Date.now()}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`
    const record = { ...data, submissionId, submittedAt: new Date().toISOString() }

    saveContact(record)

    await sendEmailNotification(data, submissionId)

    return {
      success: true,
      submissionId,
      message: 'Thank you for contacting us. We will get back to you within 24 hours.',
    }
  })
