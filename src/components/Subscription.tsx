import { useState, type FormEvent } from 'react'
import { Mail, CheckCircle, MessageCircle } from 'lucide-react'

export default function Subscription() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) { setError('請輸入電子郵件地址'); return }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('電子郵件格式不正確'); return }
    setError('')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubscribed(true)
    }, 1000)
  }

  return (
    <section id="subscription" className="py-20 bg-gradient-to-br from-line-green to-emerald-600 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Mail className="w-8 h-8 text-white" />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          訂閱電子報，掌握最新優惠
        </h2>
        <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
          訂閱後即可獲得 <span className="font-bold text-white">NT$100 折扣碼</span>，
          並透過 LINE 即時接收最新活動通知與獨家優惠！
        </p>

        {subscribed ? (
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto">
            <CheckCircle className="w-12 h-12 text-white mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">訂閱成功！</h3>
            <p className="text-white/80 mb-4">感謝您的訂閱，折扣碼已發送至您的信箱。</p>
            <div className="bg-white/20 rounded-xl py-3 px-6 font-mono font-bold text-white text-lg tracking-widest">
              WELCOME100
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError('') }}
                  placeholder="輸入您的電子郵件地址"
                  className={`w-full px-5 py-4 rounded-2xl bg-white/20 backdrop-blur-sm text-white placeholder-white/60 border-2 outline-none transition-colors ${
                    error ? 'border-red-300' : 'border-white/20 focus:border-white/60'
                  }`}
                />
                {error && <p className="text-red-200 text-sm mt-1 text-left">{error}</p>}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-white text-line-green font-bold py-4 px-8 rounded-2xl hover:bg-gray-50 transition-all duration-200 whitespace-nowrap shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-70"
              >
                {loading ? '訂閱中...' : '立即訂閱'}
              </button>
            </div>
          </form>
        )}

        {/* Benefits */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: '🎁', title: '新訂戶禮', desc: '立即獲得 NT$100 折扣碼' },
            { icon: '📱', title: 'LINE 通知', desc: '第一時間接收活動消息' },
            { icon: '🔒', title: '隱私保護', desc: '資料加密，絕不外洩' },
          ].map((item) => (
            <div key={item.title} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h4 className="font-bold text-white mb-1">{item.title}</h4>
              <p className="text-white/70 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* LINE add friend */}
        <div className="mt-10">
          <a
            href="https://line.me"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-line-green font-bold py-3 px-8 rounded-full hover:bg-gray-50 transition-all duration-200 shadow-lg"
          >
            <MessageCircle className="w-5 h-5" />
            加入 LINE 官方帳號接收最新消息
          </a>
        </div>
      </div>
    </section>
  )
}
