import { ShoppingCart, Star, MessageCircle } from 'lucide-react'

interface Product {
  id: number
  name: string
  description: string
  price: number
  originalPrice: number
  rating: number
  reviews: number
  badge?: string
  emoji: string
  category: string
}

const products: Product[] = [
  {
    id: 1,
    name: '頂級護膚套組',
    description: '採用天然植萃成分，深層滋養肌膚，讓您的肌膚煥發自然光澤。包含洗顏乳、化妝水、乳液三件組。',
    price: 1280,
    originalPrice: 1980,
    rating: 4.9,
    reviews: 328,
    badge: '熱銷第一',
    emoji: '✨',
    category: '美妝保養',
  },
  {
    id: 2,
    name: '智能健康手環',
    description: '全天候監測心率、血氧、睡眠品質，IP68 防水設計，續航長達 14 天，你的健康管家。',
    price: 2490,
    originalPrice: 3200,
    rating: 4.8,
    reviews: 215,
    badge: '新品上市',
    emoji: '⌚',
    category: '科技穿戴',
  },
  {
    id: 3,
    name: '有機咖啡禮盒',
    description: '嚴選衣索比亞單品豆，中深烘焙帶出迷人果香與巧克力餘韻。每盒含 3 種風味，適合送禮。',
    price: 890,
    originalPrice: 1200,
    rating: 4.7,
    reviews: 189,
    badge: '限量供應',
    emoji: '☕',
    category: '食品飲料',
  },
  {
    id: 4,
    name: '多功能瑜珈墊',
    description: '6mm 加厚防滑設計，環保 TPE 材質，附贈收納袋與伸展帶，居家健身好選擇。',
    price: 680,
    originalPrice: 980,
    rating: 4.6,
    reviews: 412,
    emoji: '🧘',
    category: '運動健身',
  },
  {
    id: 5,
    name: '職人手工皮革包',
    description: '義大利植鞣革手工縫製，隨時間使用產生獨特包漿。容量大、夾層多，兼顧美觀與實用。',
    price: 3980,
    originalPrice: 5500,
    rating: 4.9,
    reviews: 97,
    badge: '精品推薦',
    emoji: '👜',
    category: '時尚配件',
  },
  {
    id: 6,
    name: '居家香氛蠟燭組',
    description: '大豆蠟基底、天然精油調香，燃燒時間長達 50 小時。三種療癒香氣：薰衣草、木質調、柑橘。',
    price: 560,
    originalPrice: 800,
    rating: 4.8,
    reviews: 263,
    emoji: '🕯️',
    category: '居家生活',
  },
]

export default function Products() {
  const handleLineShare = (product: Product) => {
    const text = `🛍️ 我發現了一個超棒的產品「${product.name}」！原價 NT$${product.originalPrice}，現在只要 NT$${product.price}，快來搶購！ ${window.location.href}#products`
    window.open(`https://line.me/R/msg/text/${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">精選產品展示</h2>
        <p className="section-subtitle">
          嚴選高品質商品，每件都經過嚴格把關，讓您安心購買
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="card group">
              {/* Product image area */}
              <div className="relative bg-gradient-to-br from-green-50 to-emerald-100 h-52 flex items-center justify-center">
                <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                  {product.emoji}
                </span>
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-line-green text-white text-xs font-bold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
                <span className="absolute top-3 right-3 bg-white text-gray-500 text-xs px-2 py-1 rounded-full border">
                  {product.category}
                </span>
              </div>

              {/* Product info */}
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="text-sm text-gray-500 ml-1">
                    {product.rating} ({product.reviews} 評價)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-5">
                  <span className="text-2xl font-extrabold text-line-green">
                    NT${product.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    NT${product.originalPrice.toLocaleString()}
                  </span>
                  <span className="text-xs bg-red-100 text-red-600 font-bold px-2 py-0.5 rounded-full">
                    省 {Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button className="flex-1 btn-line justify-center py-2.5 text-sm rounded-xl">
                    <ShoppingCart className="w-4 h-4" />
                    加入購物車
                  </button>
                  <button
                    onClick={() => handleLineShare(product)}
                    className="p-2.5 border-2 border-line-green text-line-green hover:bg-line-green hover:text-white rounded-xl transition-all duration-200"
                    aria-label="分享到 LINE"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
