import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'

export default function ContactForm() {
  const [data, setData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e = {}
    if (!data.name.trim() || data.name.length > 100) e.name = 'Please enter your name (1–100 chars).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Enter a valid email.'
    if (data.message.trim().length < 10 || data.message.length > 1000) e.message = 'Message must be 10–1000 chars.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setSent(true)
    setData({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const field = (k) => (
    <input
      value={data[k]} onChange={e => setData({...data, [k]: e.target.value})}
      placeholder={k[0].toUpperCase() + k.slice(1)}
      className={`w-full px-4 py-3 rounded-xl bg-white border ${errors[k] ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:border-brand-primary`}
    />
  )

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {field('name')}
      {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
      {field('email')}
      {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
      <textarea
        value={data.message} onChange={e => setData({...data, message: e.target.value})}
        rows={5} placeholder="Your message"
        className={`w-full px-4 py-3 rounded-xl bg-white border ${errors.message ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:border-brand-primary`}
      />
      {errors.message && <p className="text-red-500 text-xs">{errors.message}</p>}
      <button type="submit" className="btn-primary w-full">
        {sent ? <><CheckCircle2 className="w-4 h-4" /> Sent! We'll be in touch.</> : <>Send Message <Send className="w-4 h-4" /></>}
      </button>
    </form>
  )
}
