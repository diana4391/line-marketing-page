# LINE 行銷網頁

一個整合 LINE 分享功能的完整行銷網頁，包含產品展示、聯絡表單、優惠券系統、電子報訂閱等功能。

## 功能特色

- **Hero 主視覺** — 吸睛的首頁橫幅，含統計數字與 LINE 分享按鈕
- **產品展示** — 精選商品卡片，含評分、折扣計算與 LINE 分享
- **優惠券系統** — 多張折扣券，支援一鍵複製與 LINE 分享
- **聯絡表單** — 客戶留言表單，含前端驗證與送出狀態
- **電子報訂閱** — 訂閱後立即顯示折扣碼，並連結 LINE 官方帳號
- **FAQ 常見問題** — 可展開的問答介面
- **響應式導覽列** — 含行動裝置漢堡選單
- **Footer** — 站點地圖 + LINE 加好友與分享按鈕

## 技術棧

- **React 18** + **TypeScript**
- **Vite** — 快速開發伺服器與打包工具
- **Tailwind CSS** — Utility-first CSS 框架
- **lucide-react** — 圖示庫

## 本地開發

### 前置需求

- Node.js 18 以上
- npm 9 以上

### 安裝與啟動

```bash
# 安裝套件
npm install

# 啟動開發伺服器
npm run dev
```

開啟瀏覽器前往 [http://localhost:5173](http://localhost:5173)

### 打包部署

```bash
# 建置生產版本
npm run build

# 預覽打包結果
npm run preview
```

打包後的檔案位於 `dist/` 目錄，可直接部署至任何靜態網站主機。

## LINE 整合說明

本專案使用 **LINE Social Plugins** 的 URL Scheme 實現分享功能，無需申請 API Key：

```
https://line.me/R/msg/text/{encoded_text}
```

點擊分享按鈕後，LINE App 會自動開啟訊息編輯畫面，用戶可直接發送給好友或社群。

### 設定 LINE 官方帳號

1. 前往 [LINE Official Account Manager](https://manager.line.biz/)
2. 建立官方帳號
3. 將 `href="https://line.me"` 替換為您的帳號連結，例如：
   ```
   https://line.me/ti/p/~your-account-id
   ```

## 部署建議

| 平台 | 說明 |
|------|------|
| [Vercel](https://vercel.com) | 推薦，自動偵測 Vite 設定 |
| [Netlify](https://netlify.com) | 拖放 `dist/` 資料夾即可 |
| [GitHub Pages](https://pages.github.com) | 需設定 `base` 於 `vite.config.ts` |

## 授權

MIT
