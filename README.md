# LINE Marketing Page

A LINE-integrated marketing page built with **TanStack Start**, React, TypeScript, and Tailwind CSS.

## Features

- 🎟️ Coupon generation and verification
- 📧 Contact form with email notification
- 📬 Email subscription with welcome discount
- 💬 LINE Webhook integration
- 📦 Product listing with filtering & pagination

## Tech Stack

- [TanStack Start](https://tanstack.com/start) — full-stack React framework
- [TanStack Router](https://tanstack.com/router) — file-based routing
- TypeScript
- Tailwind CSS v4
- Zod — schema validation
- Node.js built-in `fs` — file-based JSON storage (replace with a real DB for production)

---

## Getting Started

```bash
cp .env.example .env   # fill in your values
npm install
npm run dev            # http://localhost:3000
```

---

## Backend API Endpoints

All endpoints use TanStack Start's `createServerFn`. They can be called directly from React components via the exported server function, or exposed as HTTP POST/GET routes.

---

### Contact Form — `POST /api/contact`

**Handler:** `src/server/api/contact.ts` → `handleContact`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | ✅ | Sender's name |
| `email` | string | ✅ | Sender's email |
| `phone` | string | ❌ | Optional phone number |
| `message` | string | ✅ | Message content |

**Response:**
```json
{
  "success": true,
  "submissionId": "CONTACT-1721234567890-ABCD1234",
  "message": "Thank you for contacting us. We will get back to you within 24 hours."
}
```

---

### Email Subscription — `POST /api/subscribe`

**Handler:** `src/server/api/subscribe.ts` → `handleSubscribe`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `email` | string | ✅ | Subscriber's email |

**Response:**
```json
{
  "success": true,
  "discountCode": "WELCOMEABC123",
  "discountPercent": 20,
  "discountDetails": "20% off your first order — valid for 1 year",
  "message": "Successfully subscribed! Enjoy your welcome discount."
}
```

---

### Coupon Generation — `POST /api/generate-coupon`

**Handler:** `src/server/api/coupons.ts` → `handleGenerateCoupon`

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `discountPercent` | number 1–100 | ❌ | 15 | Discount percentage |
| `validDays` | number 1–365 | ❌ | 30 | Days until expiry |

**Response:**
```json
{
  "code": "PROMOABCD1234",
  "discountPercent": 15,
  "discountAmount": "15% off",
  "validUntil": "2025-09-30T00:00:00.000Z",
  "createdAt": "2024-09-01T00:00:00.000Z"
}
```

---

### LINE Webhook — `POST /api/webhooks/line`

**Handler:** `src/server/api/line-webhook.ts` → `handleLineWebhook`

Receives LINE platform events (messages, follows, postbacks) and responds via the LINE Messaging API.

Supported event types:
- `follow` — sends a welcome message
- `message` (text) — responds to keywords: 優惠 / discount / coupon / 產品 / product
- `postback` — handles Rich Menu `action=get_coupon` data

Set `LINE_CHANNEL_ACCESS_TOKEN` in your `.env` to enable replies.

---

### Product List — `GET /api/products`

**Handler:** `src/server/api/products.ts` → `handleListProducts`

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `category` | string | ❌ | — | Filter by category slug |
| `minPrice` | number | ❌ | — | Minimum discounted price |
| `maxPrice` | number | ❌ | — | Maximum discounted price |
| `page` | number ≥1 | ❌ | 1 | Page number |
| `limit` | number 1–100 | ❌ | 12 | Items per page |

**Response:**
```json
{
  "products": [...],
  "total": 6,
  "page": 1,
  "totalPages": 1
}
```

---

### Verify Coupon — `POST /api/verify-coupon`

**Handler:** `src/server/api/verify-coupon.ts` → `handleVerifyCoupon`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `code` | string | ✅ | Coupon code (case-insensitive) |
| `orderAmount` | number ≥0 | ✅ | Original order total |

**Response (valid):**
```json
{
  "isValid": true,
  "discountPercent": 20,
  "discountAmount": 200,
  "finalAmount": 800
}
```

**Response (invalid):**
```json
{
  "isValid": false,
  "discountAmount": 0,
  "discountPercent": 0,
  "finalAmount": 1000,
  "errorMessage": "This coupon has expired."
}
```

---

## Environment Variables

See `.env.example` for the full list. Key variables:

| Variable | Description |
|----------|-------------|
| `DATA_DIR` | Directory for JSON data files (default: `./data`) |
| `ADMIN_EMAIL` | Admin email for contact notifications |
| `SMTP_ENDPOINT` | HTTP endpoint for sending emails |
| `LINE_CHANNEL_ID` | LINE channel ID |
| `LINE_CHANNEL_SECRET` | LINE channel secret |
| `LINE_CHANNEL_ACCESS_TOKEN` | LINE channel access token for Messaging API |
| `LINE_WEBHOOK_URL` | Public webhook URL (set in LINE Developers Console) |
| `APP_URL` | Public URL of this application |

---

## Deployment

### Vercel (recommended)

1. Push this repo to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Set environment variables in the Vercel dashboard
4. Deploy — Vercel auto-detects TanStack Start

### LINE Webhook Setup

After deploying, go to **LINE Developers Console → your channel → Messaging API**:

1. Set **Webhook URL** to: `https://your-domain.com/api/webhooks/line`
2. Enable **Use webhook**
3. Disable **Auto-reply messages**

