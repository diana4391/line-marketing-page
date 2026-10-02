import { MessageCircle, ChevronDown, Share2 } from 'lucide-react'

export default function Hero() {
  const lineShareUrl = `https://line.me/R/msg/text/${encodeURIComponent(
    '🎉 發現超棒的好物！快來看看這個精彩的行銷網頁，有獨家優惠等你來搶！ ' + window.location.href
  )}`

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-50 pt-16"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-line-green/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-line-green/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-line-green/10 text-line-green border border-line-green/20 rounded-full px-4 py-2 text-sm font-semibold mb-8">
          <MessageCircle className="w-4 h-4" />
          LINE 獨家優惠活動
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
          探索優質產品
          <br />
          <span className="text-line-green">享受 LINE 專屬折扣</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          精選好物一次掌握，透過 LINE 分享給好友，
          <br className="hidden sm:block" />
          一起享受獨家優惠與驚喜折扣！
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#products" className="btn-line text-lg py-4 px-8 rounded-full">
            <MessageCircle className="w-5 h-5" />
            立即探索產品
          </a>
          <a
            href={lineShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-4 px-8 rounded-full border-2 border-gray-200 hover:border-line-green transition-all duration-200 text-lg shadow-md hover:shadow-lg"
          >
            <Share2 className="w-5 h-5" />
            分享到 LINE
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
          {[
            { value: '10,000+', label: '滿意客戶' },
            { value: '500+', label: '精選產品' },
            { value: '98%', label: '好評率' },
            { value: '24/7', label: '客服服務' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-extrabold text-line-green">{stat.value}</div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="mt-16 flex justify-center animate-bounce">
          <a href="#products" aria-label="向下捲動">
            <ChevronDown className="w-8 h-8 text-gray-400" />
          </a>
        </div>
      </div>
    </section>
  )
}
