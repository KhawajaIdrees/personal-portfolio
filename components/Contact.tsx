'use client'

import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [showSuccess, setShowSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      alert('Please fill in all fields')
      return
    }
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email')
      return
    }

    // Show success
    setShowSuccess(true)
    setFormData({ name: '', email: '', message: '' })

    // Hide success after 3 seconds
    setTimeout(() => setShowSuccess(false), 3000)
  }

  return (
    <section id="contact" className="section-shell">
      <div className="section-label">
        <span className="display-face text-[52px] leading-none text-text-secondary md:text-[64px] lg:text-[76px]">06</span>
        <div className="flex items-center gap-4 flex-1">
          <div className="h-px w-12 bg-border-light"></div>
          <h2 className="text-xs font-semibold tracking-widest whitespace-nowrap">LET&apos;S WORK TOGETHER</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 max-md:text-center md:grid-cols-[.9fr_.8fr_1.3fr] md:gap-12">
        <div>
          <h3 className="editorial-face mb-5 text-[32px] leading-tight md:text-[38px]">
            Have a project in mind or want to say hello?
          </h3>
          <p className="text-sm text-text-secondary md:text-base">
            Feel free to reach out. I&apos;ll get back to you soon!
          </p>
        </div>

        <div className="mx-auto space-y-5 text-sm max-md:w-full md:text-base">
          <div className="flex items-start justify-center gap-3 md:justify-start">
            <Mail size={18} className="mt-1 opacity-70 flex-shrink-0" />
            <span>khwajaidrees22@gmail.com</span>
          </div>
          <div className="flex items-start justify-center gap-3 md:justify-start">
            <Phone size={18} className="mt-1 opacity-70 flex-shrink-0" />
            <span>+92 312 4567890</span>
          </div>
          <div className="flex items-start justify-center gap-3 md:justify-start">
            <MapPin size={18} className="mt-1 opacity-70 flex-shrink-0" />
            <span>Based, Pakistan</span>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-border-light bg-white/30 px-4 py-4 text-sm transition-smooth placeholder:text-text-secondary/70 focus:border-text-primary focus:outline-none md:text-base"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-border-light bg-white/30 px-4 py-4 text-sm transition-smooth placeholder:text-text-secondary/70 focus:border-text-primary focus:outline-none md:text-base"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full resize-none border border-border-light bg-white/30 px-4 py-4 text-sm transition-smooth placeholder:text-text-secondary/70 focus:border-text-primary focus:outline-none md:text-base"
            ></textarea>
            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 bg-text-primary px-6 py-4 text-xs font-bold text-cream transition-smooth hover:-translate-y-1 md:text-sm"
            >
              SEND MESSAGE
              <ArrowRight size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed left-1/2 top-1/2 z-50 max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 rounded bg-text-primary px-6 py-8 text-center text-cream animate-slideIn md:px-12">
          <p className="text-sm font-semibold">Message sent successfully! I&apos;ll get back to you soon.</p>
        </div>
      )}
    </section>
  )
}
