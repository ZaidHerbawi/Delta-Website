import { useState } from 'react'
import { MapPin, Mail, Phone, Send } from 'lucide-react'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-royal to-primary-900 text-white">
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl opacity-0 animate-slide-up [animation-fill-mode:forwards]">
            Contact Us
          </h1>
          <p className="mt-4 max-w-xl text-lg text-primary-100 opacity-0 animate-slide-up [animation-fill-mode:forwards] [animation-delay:0.1s]">
            Get in touch for quotes, technical support, or partnership inquiries.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm opacity-0 animate-slide-up [animation-fill-mode:forwards]">
            <h2 className="text-xl font-bold text-slate-900">Send a message</h2>
            {submitted ? (
              <p className="mt-4 rounded-lg bg-primary-50 p-4 text-primary-royal font-medium">
                Thank you. We’ll get back to you soon.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary-royal px-6 py-3 font-semibold text-white shadow transition hover:bg-primary-800"
                >
                  <Send size={18} />
                  Send message
                </button>
              </form>
            )}
          </div>

          {/* Location & contact info */}
          <div className="space-y-8 opacity-0 animate-slide-up [animation-fill-mode:forwards] [animation-delay:0.1s]">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Location & details</h2>
              <p className="mt-2 text-slate-600">
                Visit our office or reach us by phone and email. We’re here to help with orders and technical questions.
              </p>
            </div>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-royal">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Address</p>
                  <p className="text-slate-600">
                    123 Industrial Ave, Building 4<br />
                    City, State 12345
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-royal">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Email</p>
                  <a href="mailto:info@deltacement.com" className="text-primary-royal hover:underline">
                    info@deltacement.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-royal">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Phone</p>
                  <a href="tel:+1234567890" className="text-primary-royal hover:underline">
                    +1 (234) 567-890
                  </a>
                </div>
              </li>
            </ul>
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-video max-w-lg">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=300&fit=crop"
                alt="Office location - add your map embed here"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="text-sm text-slate-500">
              You can replace this image with a Google Maps iframe or Mapbox embed for your address.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
