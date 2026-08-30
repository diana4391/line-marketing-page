import { useState } from 'react'
import { Copy, Check, Tag, MessageCircle } from 'lucide-react'

interface Coupon {
  id: string
  code: string
  discount: string
  description: string
  expiry: string
  minPurchase: number
  color: string
}

const coupons: Coupon[] = [
  {
    id: '1',
    code: 'LINE2024',
    discount: '85折',
    description: '全館商品限時折扣',
    expiry: '2024-12-31',
    minPurchase: 0,
    color: 'from-line-green to-emerald-500',
  },
  {
    id: '2',
    code: 'NEWUSER200',
    discount: 'NT$200',
    description: '新會員首購折扣券',
    expiry: '2024-12-31',
    minPurchase: 1000,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: '3',
    code: 'LINESHARE',
    discount: '9折',
    description: '分享 LINE 好友折扣',
    expiry: '2024-12-31',
    minPurchase: 500,
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: '4',
    code: 'VIP500',
    discount: 'NT$500',
    description: 'VIP 會員專屬折扣',
    expiry: '2024-12-31',
    minPurchase: 3000,
    color: 'from-amber-500 to-orange-500',
  },
]

function CouponCard({ coupon }: { coupon: Coupon }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleLineShare = () => {
    const text = `🎫 我有一張優惠券「${coupon.code}」，折扣 ${coupon.discount}！${coupon.minPurchase > 0 ? `消費滿 NT$${coupon.minPurchase} 可用。` : ''} 快來使用！ ${window.location.href}#coupons`
    window.open(`https://line.me/R/msg/text/${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <div className="card overflow-hidden">
      {/* Coupon header */}
      <div className={`bg-gradient-to-r ${coupon.color} p-6 text-white relative`}>
        <div className="flex items-center justify-between mb-2">
          <Tag className="w-5 h-5 opacity-80" />
          <span className="text-xs opacity-75 font-medium">有效期至 {coupon.expiry}</span>
        </div>
        <div className="text-4xl font-extrabold mb-1">{coupon.discount}</div>
        <p className="text-sm opacity-90">{coupon.description}</p>
        {coupon.minPurchase > 0 && (
          <p className="text-xs opacity-75 mt-1">滿 NT${coupon.minPurchase} 可用</p>
        )}
        {/* Decorative circles for ticket effect */}
        <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-gray-50 rounded-full" />
        <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-gray-50 rounded-full" />
      </div>

      {/* Coupon code */}
      <div className="p-4 border-t-2 border-dashed border-gray-200">
        <div className="flex items-center gap-3">
          <code className="flex-1 text-center font-mono text-xl font-bold tracking-widest text-gray-800 bg-gray-100 rounded-xl py-3 px-4">
            {coupon.code}
          </code>
          <button
            onClick={handleCopy}
            className={`p-3 rounded-xl transition-all duration-200 ${
              copied
                ? 'bg-line-green text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-line-green hover:text-white'
            }`}
            aria-label="複製優惠碼"
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>
        <button
          onClick={handleLineShare}
          className="mt-3 w-full flex items-center justify-center gap-2 text-line-green border-2 border-line-green hover:bg-line-green hover:text-white rounded-xl py-2.5 font-semibold transition-all duration-200 text-sm"
        >
          <MessageCircle className="w-4 h-4" />
          分享到 LINE
        </button>
      </div>
    </div>
  )
}

export default function Coupons() {
  return (
    <section id="coupons" className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">專屬優惠券</h2>
        <p className="section-subtitle">
          點擊即可複製優惠碼，或分享到 LINE 讓好友也能享受折扣
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coupons.map((coupon) => (
            <CouponCard key={coupon.id} coupon={coupon} />
          ))}
        </div>
      </div>
    </section>
  )
}
