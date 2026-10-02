import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  q: string
  a: string
}

const faqs: FAQItem[] = [
  {
    q: '如何使用優惠券折扣碼？',
    a: '在結帳頁面找到「優惠碼」欄位，輸入您的折扣碼後點擊「套用」即可。每個優惠碼都有使用條件，請確認訂單金額是否符合最低消費門檻。',
  },
  {
    q: '如何加入 LINE 官方帳號？',
    a: '掃描頁面上的 QR Code，或點擊「加入 LINE 官方帳號」按鈕，即可透過 LINE App 加入。加入後可即時接收最新活動與優惠通知。',
  },
  {
    q: '訂單可以退換貨嗎？',
    a: '收到商品後 7 天內如有品質問題，可申請退換貨。請聯繫我們的客服，並提供訂單編號與問題說明，我們會盡快處理。',
  },
  {
    q: '訂閱電子報後多久會收到折扣碼？',
    a: '訂閱成功後，折扣碼會立即顯示在頁面上，同時也會發送至您的電子信箱。若未收到，請檢查垃圾郵件夾。',
  },
  {
    q: '支援哪些付款方式？',
    a: '我們支援信用卡（Visa/Mastercard/JCB）、LINE Pay、Apple Pay、超商代碼繳費等多種付款方式，讓您購物更便利。',
  },
  {
    q: '商品何時出貨？',
    a: '訂單確認付款後，一般於 1-2 個工作天出貨，全台約 3-5 個工作天送達。偏遠地區可能需要額外 1-2 天。',
  },
  {
    q: '如何追蹤訂單狀態？',
    a: '訂單出貨後，您會收到物流追蹤連結的電子郵件，或加入 LINE 官方帳號後可直接查詢訂單狀態。',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">常見問題</h2>
        <p className="section-subtitle">找不到您的問題？歡迎透過 LINE 或聯絡表單詢問我們</p>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-800 pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180 text-line-green' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
