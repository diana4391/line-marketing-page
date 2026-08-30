import { useState, type FormEvent } from 'react'
import { Send, User, Mail, Phone, MessageSquare, CheckCircle } from 'lucide-react'

interface FormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

const initialForm: FormData = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {}
    if (!form.name.trim()) newErrors.name = '請輸入您的姓名'
    if (!form.email.trim()) newErrors.email = '請輸入電子郵件'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = '電子郵件格式不正確'
    if (!form.message.trim()) newErrors.message = '請輸入留言內容'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  const handleChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  if (submitted) {
    return (
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <CheckCircle className="w-20 h-20 text-line-green mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">感謝您的留言！</h2>
          <p className="text-gray-500 text-lg mb-8">
            我們已收到您的訊息，將在 24 小時內透過 LINE 或電子郵件與您聯繫。
          </p>
          <button
            onClick={() => { setSubmitted(false); setForm(initialForm) }}
            className="btn-line"
          >
            再次留言
          </button>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left side info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">聯絡我們</h2>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
              有任何問題或建議，歡迎填寫表單與我們聯繫。我們重視每一位客戶的意見！
            </p>

            <div className="space-y-6">
              {[
                { icon: '📱', title: 'LINE 官方帳號', desc: '@line-marketing', sub: '最快速的聯繫方式' },
                { icon: '✉️', title: '電子郵件', desc: 'hello@line-marketing.com', sub: '工作日 24 小時內回覆' },
                { icon: '📞', title: '客服電話', desc: '0800-123-456', sub: '週一至週五 09:00-18:00' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="text-3xl">{item.icon}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-line-green font-medium">{item.desc}</p>
                    <p className="text-gray-400 text-sm">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-gray-50 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">填寫留言表單</h3>
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <span className="text-red-500">*</span> 姓名
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="請輸入您的姓名"
                    className={`w-full pl-10 pr-4 py-3 border rounded-xl bg-white outline-none transition-colors ${
                      errors.name ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-line-green'
                    }`}
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <span className="text-red-500">*</span> 電子郵件
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="your@email.com"
                    className={`w-full pl-10 pr-4 py-3 border rounded-xl bg-white outline-none transition-colors ${
                      errors.email ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-line-green'
                    }`}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">聯絡電話</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    placeholder="0912-345-678"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 focus:border-line-green rounded-xl bg-white outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">詢問主題</label>
                <select
                  value={form.subject}
                  onChange={handleChange('subject')}
                  className="w-full px-4 py-3 border border-gray-200 focus:border-line-green rounded-xl bg-white outline-none transition-colors"
                >
                  <option value="">請選擇詢問主題</option>
                  <option value="product">產品詢問</option>
                  <option value="order">訂單問題</option>
                  <option value="coupon">優惠券使用</option>
                  <option value="partnership">合作洽談</option>
                  <option value="other">其他</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <span className="text-red-500">*</span> 留言內容
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                  <textarea
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="請輸入您的問題或留言..."
                    rows={4}
                    className={`w-full pl-10 pr-4 py-3 border rounded-xl bg-white outline-none transition-colors resize-none ${
                      errors.message ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-line-green'
                    }`}
                  />
                </div>
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-line w-full justify-center py-3.5 rounded-xl disabled:opacity-70"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    送出中...
                  </span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    送出留言
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
