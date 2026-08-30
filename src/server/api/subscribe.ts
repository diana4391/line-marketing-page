import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const subscribeSchema = z.object({
  email: z.string().email('Invalid email address'),
})

export type SubscribeInput = z.infer<typeof subscribeSchema>

export interface SubscribeResponse {
  success: boolean
  discountCode: string
  discountPercent: number
  discountDetails: string
  message: string
}

function getDbPath() {
  const dir = process.env.DATA_DIR ?? './data'
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  return path.join(dir, 'subscriptions.json')
}

function loadSubscriptions(): Record<string, unknown>[] {
  const dbPath = getDbPath()
  if (!fs.existsSync(dbPath)) return []
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'))
  } catch {
    return []
  }
}

function generateDiscountCode(): string {
  const prefix = 'WELCOME'
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase()
  return `${prefix}${suffix}`
}

export const handleSubscribe = createServerFn({ method: 'POST' })
  .validator((data: unknown) => subscribeSchema.parse(data))
  .handler(async ({ data }): Promise<SubscribeResponse> => {
    const subscriptions = loadSubscriptions()
    const existing = subscriptions.find((s) => s['email'] === data.email)

    if (existing) {
      return {
        success: true,
        discountCode: existing['discountCode'] as string,
        discountPercent: 20,
        discountDetails: '20% off your first order',
        message: 'You are already subscribed! Use your discount code below.',
      }
    }

    const discountCode = generateDiscountCode()
    const expiryDate = new Date()
    expiryDate.setFullYear(expiryDate.getFullYear() + 1)

    const record = {
      email: data.email,
      discountCode,
      discountPercent: 20,
      subscribedAt: new Date().toISOString(),
      expiresAt: expiryDate.toISOString(),
    }

    subscriptions.push(record)
    const dir = process.env.DATA_DIR ?? './data'
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, 'subscriptions.json'), JSON.stringify(subscriptions, null, 2))

    return {
      success: true,
      discountCode,
      discountPercent: 20,
      discountDetails: '20% off your first order — valid for 1 year',
      message: 'Successfully subscribed! Enjoy your welcome discount.',
    }
  })
