import { MessageCircle, Share2, Heart } from 'lucide-react'

const footerLinks = {
  產品: [
    { label: '美妝保養', href: '#products' },
    { label: '科技穿戴', href: '#products' },
    { label: '食品飲料', href: '#products' },
    { label: '運動健身', href: '#products' },
  ],
  服務: [
    { label: '聯絡我們', href: '#contact' },
    { label: '訂閱電子報', href: '#subscription' },
    { label: '優惠券', href: '#coupons' },
    { label: '常見問題', href: '#faq' },
  ],
  關於: [
    { label: '品牌故事', href: '#hero' },
    { label: '退換貨政策', href: '#faq' },
    { label: '隱私權政策', href: '#' },
    { label: '服務條款', href: '#' },
  ],
}

export default function Footer() {
  const lineShareUrl = `https://line.me/R/msg/text/${encodeURIComponent(
    '🛍️ 推薦給你這個超棒的行銷網頁！有很多優質產品和獨家優惠，快來看看！ ' + window.location.href
  )}`

  return (
    <footer className="bg-gray-900 text-gray-400">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#hero" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-line-green rounded-xl flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">LINE 行銷</span>
            </a>
            <p className="text-gray-400 leading-relaxed mb-6">
              專注於提供最優質的產品與服務，透過 LINE 平台讓您的購物體驗更便捷、更有趣。
            </p>

            {/* Social/LINE buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://line.me"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-line-green hover:bg-line-dark text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                加入 LINE
              </a>
              <a
                href={lineShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              >
                <Share2 className="w-4 h-4" />
                分享網頁
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-line-green transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} LINE 行銷. 保留所有權利。
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            用 <Heart className="w-3 h-3 text-red-400 fill-red-400" /> 打造，透過 LINE 連結世界
          </p>
        </div>
      </div>
    </footer>
  )
}
