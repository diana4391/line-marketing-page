import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import fs from 'node:fs'
import path from 'node:path'

const verifyCouponSchema = z.object({
  code: z.string().min(1, 'Coupon code is required').toUpperCase(),
  orderAmount: z.number().min(0, 'Order amount must be non-negative'),
})

export type VerifyCouponInput = z.infer<typeof verifyCouponSchema>

export interface VerifyCouponResponse {
  isValid: boolean
  discountAmount: number
  discountPercent: number
  finalAmount: number
  errorMessage?: string
}

interface StoredCoupon {
  code: string
  discountPercent: number
  validUntil: string
  usedCount?: number
  maxUses?: number
}

// Built-in coupons (always available)
const BUILT_IN_COUPONS: Record<string, { discountPercent: number; validDays: number }> = {
  WELCOME20: { discountPercent: 20, validDays: 365 },
  SAVE10: { discountPercent: 10, validDays: 180 },
  PROMO15: { discountPercent: 15, validDays: 90 },
}

function loadStoredCoupons(): StoredCoupon[] {
  const dir = process.env.DATA_DIR ?? './data'
  const dbPath = path.join(dir, 'coupons.json')
  if (!fs.existsSync(dbPath)) return []
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'))
  } catch {
    return []
  }
}

export const handleVerifyCoupon = createServerFn({ method: 'POST' })
  .validator((data: unknown) => verifyCouponSchema.parse(data))
  .handler(async ({ data }): Promise<VerifyCouponResponse> => {
    const { code, orderAmount } = data
    const now = new Date()

    // Check built-in coupons
    const builtIn = BUILT_IN_COUPONS[code]
    if (builtIn) {
      const discountAmount = Math.round((orderAmount * builtIn.discountPercent) / 100)
      return {
        isValid: true,
        discountPercent: builtIn.discountPercent,
        discountAmount,
        finalAmount: orderAmount - discountAmount,
      }
    }

    // Check stored coupons
    const stored = loadStoredCoupons()
    const coupon = stored.find((c) => c.code === code)

    if (!coupon) {
      return {
        isValid: false,
        discountAmount: 0,
        discountPercent: 0,
        finalAmount: orderAmount,
        errorMessage: 'Coupon code not found.',
      }
    }

    if (new Date(coupon.validUntil) < now) {
      return {
        isValid: false,
        discountAmount: 0,
        discountPercent: 0,
        finalAmount: orderAmount,
        errorMessage: 'This coupon has expired.',
      }
    }

    if (coupon.maxUses !== undefined && (coupon.usedCount ?? 0) >= coupon.maxUses) {
      return {
        isValid: false,
        discountAmount: 0,
        discountPercent: 0,
        finalAmount: orderAmount,
        errorMessage: 'This coupon has reached its maximum usage limit.',
      }
    }

    const discountAmount = Math.round((orderAmount * coupon.discountPercent) / 100)
    return {
      isValid: true,
      discountPercent: coupon.discountPercent,
      discountAmount,
      finalAmount: orderAmount - discountAmount,
    }
  })
