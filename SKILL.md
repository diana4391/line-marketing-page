---
name: LINE Marketing Page
title: LINE 行銷網頁
description: 完整的 LINE 整合行銷網頁，包含前端展示和後端 API
author: Diana
version: 1.0.0
---

# LINE 行銷網頁技能包

完整的 LINE 整合行銷網頁，包含前端展示和後端 API。

## 📋 功能概述

### 前端功能
- **產品展示** - 精選商品卡片、評分、折扣
- **LINE 分享** - 一鍵分享到 LINE
- **聯絡表單** - 收集客戶資訊
- **優惠券系統** - 生成和顯示折扣碼
- **電子報訂閱** - 訂閱並獲得歡迎碼
- **常見問題** - FAQ 手風琴展開
- **響應式設計** - 行動裝置最佳化

### 後端 API
- `POST /api/contact` - 聯絡表單提交
- `POST /api/subscribe` - 電子報訂閱
- `POST /api/generate-coupon` - 生成優惠券
- `GET /api/products` - 取得產品列表
- `POST /api/verify-coupon` - 驗證優惠券
- `POST /api/webhooks/line` - LINE Webhook 處理

## 🛠 技術棧

- **前端**: React 18 + TypeScript + Tailwind CSS
- **後端**: TanStack Start + Node.js
- **打包**: Vite
- **圖示**: lucide-react
- **API**: RESTful with JSON

## 📦 安裝

```bash
# 安裝依賴
npm install

# 開發模式
npm run dev

# 生產打包
npm run build

# 預覽打包結果
npm run preview
```

## 🚀 部署

### Vercel (推薦)
```bash
npm install -g vercel
vercel
```

### Netlify
將 `dist/` 資料夾拖放到 Netlify

### GitHub Pages
需要在 `vite.config.ts` 設定 `base` 屬性

## 🔧 環境變數配置

建立 `.env.local` 檔案：

```env
# LINE 官方帳號設定
VITE_LINE_CHANNEL_ID=your-channel-id
VITE_LINE_CHANNEL_SECRET=your-channel-secret

# API 端點
VITE_API_BASE_URL=http://localhost:3000

# 郵件服務 (Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# 數據庫
DATABASE_URL=sqlite:./data.db

# LINE Webhook 密鑰
LINE_WEBHOOK_SECRET=your-webhook-secret
```

## 📁 專案結構

```
line-marketing-page/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx           # 導覽列
│   │   ├── Hero.tsx             # 主視覺
│   │   ├── Products.tsx         # 產品展示
│   │   ├── Coupons.tsx          # 優惠券
│   │   ├── ContactForm.tsx      # 聯絡表單
│   │   ├── Subscription.tsx     # 電子報訂閱
│   │   ├── FAQ.tsx              # 常見問題
│   │   └── Footer.tsx           # 頁腳
│   ├── server/
│   │   └── api/
│   │       ├── contact.ts       # 聯絡 API
│   │       ├── subscribe.ts     # 訂閱 API
│   │       ├── coupons.ts       # 優惠券 API
│   │       ├── products.ts      # 產品 API
│   │       ├── verify-coupon.ts # 驗證 API
│   │       └── line-webhook.ts  # LINE Webhook
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── index.html
├── SKILL.md                     # 此文件
├── .env.example
└── README.md
```

## 🔗 API 文檔

### 聯絡表單 API
```
POST /api/contact
Content-Type: application/json

{
  "name": "用戶名",
  "email": "user@example.com",
  "phone": "09xxxxxxxx",
  "message": "我的留言"
}

Response:
{
  "success": true,
  "message": "感謝您的留言，我們會盡快回覆",
  "submissionId": "sub_123456"
}
```

### 電子報訂閱 API
```
POST /api/subscribe
Content-Type: application/json

{
  "email": "user@example.com"
}

Response:
{
  "success": true,
  "message": "訂閱成功！",
  "couponCode": "WELCOME20",
  "discount": "20%",
  "validUntil": "2024-12-31"
}
```

### 優惠券生成 API
```
POST /api/generate-coupon
Content-Type: application/json

{
  "discount": 15,
  "expiryDays": 30
}

Response:
{
  "success": true,
  "couponCode": "SAVE15XXXX",
  "discount": 15,
  "validUntil": "2024-12-31"
}
```

### 產品列表 API
```
GET /api/products?limit=10&offset=0

Response:
{
  "success": true,
  "data": [
    {
      "id": "prod_1",
      "name": "產品名稱",
      "price": 999,
      "originalPrice": 1299,
      "discount": 23,
      "rating": 4.5,
      "reviews": 128,
      "image": "https://...",
      "category": "美妝保養"
    }
  ],
  "total": 24
}
```

### 驗證優惠券 API
```
POST /api/verify-coupon
Content-Type: application/json

{
  "couponCode": "WELCOME20",
  "orderAmount": 1000
}

Response:
{
  "valid": true,
  "discount": 200,
  "finalAmount": 800,
  "message": "優惠券有效，享有 20% 折扣"
}
```

### LINE Webhook API
```
POST /api/webhooks/line
X-Line-Signature: signature
Content-Type: application/json

{
  "events": [
    {
      "type": "message",
      "message": {
        "type": "text",
        "text": "用戶輸入的訊息"
      },
      "source": {
        "userId": "U..."
      }
    }
  ]
}

Response:
{
  "success": true
}
```

## 🎨 自訂配置

### 修改 LINE 品牌顏色
編輯 `tailwind.config.js`:
```javascript
colors: {
  'line-green': '#06C755',      // LINE 綠色
  'line-dark': '#00B900',       // 深綠色
}
```

### 修改產品數據
編輯 `src/components/Products.tsx` 中的 `products` 陣列

### 修改優惠券
編輯 `src/components/Coupons.tsx` 中的 `coupons` 陣列

### 修改 FAQ
編輯 `src/components/FAQ.tsx` 中的 `faqs` 陣列

## 📝 常見問題

**Q: 如何連接 LINE 官方帳號？**
A: 更新 `.env.local` 中的 `VITE_LINE_CHANNEL_ID`，然後在 Footer 和 Hero 中更新帳號連結。

**Q: 如何設置郵件服務？**
A: 使用 Nodemailer，配置 SMTP_* 環境變數。支援 Gmail, Outlook 等服務。

**Q: 可以使用數據庫嗎？**
A: 是的，可以使用 SQLite（內置）或連接外部數據庫（PostgreSQL, MySQL 等）。

**Q: 如何自訂折扣碼格式？**
A: 編輯 `src/server/api/coupons.ts` 中的 `generateCouponCode()` 函數。

## 🚀 快速開始步驟

1. **Clone 倉庫**
   ```bash
   git clone https://github.com/diana4391/line-marketing-page.git
   cd line-marketing-page
   ```

2. **安裝依賴**
   ```bash
   npm install
   ```

3. **配置環境變數**
   ```bash
   cp .env.example .env.local
   # 編輯 .env.local 填入您的設定
   ```

4. **啟動開發伺服器**
   ```bash
   npm run dev
   ```

5. **訪問應用**
   打開瀏覽器: http://localhost:5173

6. **連接 Lovable**
   - 在 Lovable 編輯器中導入此倉庫
   - 開始自訂和部署！

## 📚 相關連結

- [LINE Developers](https://developers.line.biz/)
- [TanStack Start Docs](https://tanstack.com/start/latest)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [React Docs](https://react.dev/)

## 📄 授權

MIT License - 自由使用和修改

## 💡 提示

- 使用 Vercel 部署可自動優化 TanStack Start
- 所有敏感資訊（API Key、密碼）請存放在環境變數中
- 定期更新依賴: `npm update`
- 建議使用 Node.js 18+

---

**最後更新**: 2026-08-30
**版本**: 1.0.0
