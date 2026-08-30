import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import fs from 'node:fs'
import path from 'node:path'

// ── Types ──────────────────────────────────────────────────────────────────────

export interface LineEvent {
  type: string
  replyToken?: string
  source?: { userId?: string; groupId?: string; roomId?: string; type: string }
  message?: { type: string; id: string; text?: string }
  postback?: { data: string }
}

export interface LineWebhookBody {
  destination: string
  events: LineEvent[]
}

const webhookSchema = z.object({
  destination: z.string(),
  events: z.array(z.unknown()),
})

// ── Helpers ────────────────────────────────────────────────────────────────────

async function replyMessage(replyToken: string, messages: unknown[]) {
  const channelToken = process.env.LINE_CHANNEL_ACCESS_TOKEN
  if (!channelToken) {
    console.warn('[line-webhook] LINE_CHANNEL_ACCESS_TOKEN not set — skipping reply')
    return
  }

  const authHeader = 'Bearer ' + channelToken

  await fetch('https://api.line.me/v2/bot/message/reply', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: authHeader,
    },
    body: JSON.stringify({ replyToken, messages }),
  })
}

function getLogPath() {
  const dir = process.env.DATA_DIR ?? './data'
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  return path.join(dir, 'line-events.json')
}

function logEvent(event: unknown) {
  const logPath = getLogPath()
  const events: unknown[] = fs.existsSync(logPath)
    ? (() => { try { return JSON.parse(fs.readFileSync(logPath, 'utf-8')) } catch { return [] } })()
    : []
  events.push({ ...((event as object) ?? {}), receivedAt: new Date().toISOString() })
  fs.writeFileSync(logPath, JSON.stringify(events, null, 2))
}

// ── Handler ────────────────────────────────────────────────────────────────────

export const handleLineWebhook = createServerFn({ method: 'POST' })
  .validator((data: unknown) => webhookSchema.parse(data))
  .handler(async ({ data }) => {
    const body = data as LineWebhookBody

    for (const rawEvent of body.events) {
      const event = rawEvent as LineEvent
      logEvent(event)

      switch (event.type) {
        case 'follow': {
          if (event.replyToken) {
            await replyMessage(event.replyToken, [
              {
                type: 'text',
                text: '感謝您加入！🎉 歡迎使用我們的服務。輸入 "優惠" 獲取專屬折扣碼。',
              },
            ])
          }
          break
        }

        case 'message': {
          if (event.message?.type === 'text' && event.replyToken) {
            const text = event.message.text?.trim().toLowerCase() ?? ''

            if (text.includes('優惠') || text.includes('discount') || text.includes('coupon')) {
              await replyMessage(event.replyToken, [
                {
                  type: 'text',
                  text: '🎟️ 您的專屬折扣碼：WELCOME20\n立即享受 20% 折扣！',
                },
              ])
            } else if (text.includes('產品') || text.includes('product')) {
              await replyMessage(event.replyToken, [
                {
                  type: 'text',
                  text: '📦 查看我們的精選產品：\nhttps://your-site.com/products',
                },
              ])
            } else {
              await replyMessage(event.replyToken, [
                {
                  type: 'text',
                  text: '您好！感謝您的訊息。\n輸入 "優惠" 獲取折扣碼，或輸入 "產品" 查看商品。',
                },
              ])
            }
          }
          break
        }

        case 'postback': {
          if (event.postback?.data && event.replyToken) {
            const postbackData = event.postback.data

            if (postbackData === 'action=get_coupon') {
              await replyMessage(event.replyToken, [
                {
                  type: 'text',
                  text: '🎟️ 您的專屬折扣碼：WELCOME20\n有效期限：30天',
                },
              ])
            }
          }
          break
        }

        default:
          break
      }
    }

    return { status: 'ok', processed: body.events.length }
  })
