import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

// ── Generate Coupon ────────────────────────────────────────────────────────────

const generateCouponSchema = z.object({
  discountPercent: z.number().min(1).max(100).optional().default(15),
  validDays: z.number().min(1).max(365).optional().default(30),
})

export type GenerateCouponInput = z.infer<typeof generateCouponSchema>

export interface Coupon {
  code: string
  discountPercent: number
  discountAmount: string
  validUntil: string
  createdAt: string
}

function getDbPath() {
  const dir = process.env.DATA_DIR ?? './data'
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  return path.join(dir, 'coupons.json')
}

function loadCoupons(): Coupon[] {
  const dbPath = getDbPath()
  if (!fs.existsSync(dbPath)) return []
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'))
  } catch {
    return []
  }
}

function saveCoupons(coupons: Coupon[]) {
  fs.writeFileSync(getDbPath(), JSON.stringify(coupons, null, 2))
}

function generateCode(): string {
  return `PROMO${crypto.randomBytes(4).toString('hex').toUpperCase()}`
}

export const handleGenerateCoupon = createServerFn({ method: 'POST' })
  .validator((data: unknown) => generateCouponSchema.parse(data ?? {}))
  .handler(async ({ data }): Promise<Coupon> => {
    const code = generateCode()
    const validUntil = new Date()
    validUntil.setDate(validUntil.getDate() + data.validDays)

    const coupon: Coupon = {
      code,
      discountPercent: data.discountPercent,
      discountAmount: `${data.discountPercent}% off`,
      validUntil: validUntil.toISOString(),
      createdAt: new Date().toISOString(),
    }

    const coupons = loadCoupons()
    coupons.push(coupon)
    saveCoupons(coupons)

    return coupon
  })

// ── List Coupons ───────────────────────────────────────────────────────────────

export const handleListCoupons = createServerFn({ method: 'GET' }).handler(
  async (): Promise<Coupon[]> => loadCoupons(),
)
