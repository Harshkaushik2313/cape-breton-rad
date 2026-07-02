'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Send,
  MapPin,
  Phone,
  Mail,
  Clock,
  Lock,
  CheckCircle,
  CircleAlert,
  Loader2,
} from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const elements = sectionRef.current?.querySelectorAll('.reveal')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const name = (formData.get('name') as string)?.trim()
    const phone = (formData.get('phone') as string)?.trim()
    const service = formData.get('service') as string

    if (!name || !phone || !service) {
      setFormState('error')
      setTimeout(() => setFormState('idle'), 4000)
      return
    }

    setFormState('submitting')

    const email = (formData.get('email') as string)?.trim() || 'Not provided'
    const vehicle = (formData.get('vehicle') as string)?.trim() || 'Not provided'
    const message = (formData.get('message') as string)?.trim() || 'None'

    const subject = encodeURIComponent(`Quote Request from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email}\n` +
      `Vehicle: ${vehicle}\n` +
      `Service: ${service}\n` +
      `Message: ${message}\n\n` +
      `Submitted from: capebretonrad.com`
    )

    // Open mailto
    window.location.href = `mailto:info@capebretonrad.com?subject=${subject}&body=${body}`

    setFormState('success')
    form.reset()
    setTimeout(() => setFormState('idle'), 5000)
  }

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0c1e3a 0%, #1a3a5c 100%)' }}
      ref={sectionRef}
    >
      <div
        className="absolute -top-24 -right-24 w-[400px] h-[400px] rounded-full"
        style={{ background: 'rgba(230,126,34,0.05)' }}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative">
        <div className="text-center mb-16 max-w-[700px] mx-auto reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4" style={{ background: 'rgba(230,126,34,0.15)', color: '#e67e22' }}>
            <Send size={14} />
            Contact
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,2.8rem)] text-white mb-4 uppercase tracking-tight leading-tight">
            Get In Touch
          </h2>
          <p className="text-white/75 text-[1.1rem] leading-relaxed">
            Visit us, call us, or send a message. We are here to help get you back on the road.
          </p>
          <div className="w-[50px] h-1 bg-accent rounded-sm mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 items-start">
          {/* Contact Info */}
          <div className="reveal rounded-[28px] p-11 relative overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #e67e22, #c0392b)' }} />
            <h3 className="font-display text-[1.6rem] text-white mb-8">Contact Information</h3>

            <div className="flex items-start gap-4.5 mb-7 pb-7 border-b border-white/10">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-accent text-lg shrink-0" style={{ background: 'rgba(230,126,34,0.2)' }}>
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-[0.82rem] text-white/60 mb-1.5 uppercase tracking-wider font-semibold">Address</h4>
                <p className="text-white text-[1.05rem] font-semibold">518 Grand Lake Road<br />Sydney, NS B1P 5T4</p>
              </div>
            </div>

            <div className="flex items-start gap-4.5 mb-7 pb-7 border-b border-white/10">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-accent text-lg shrink-0" style={{ background: 'rgba(230,126,34,0.2)' }}>
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-[0.82rem] text-white/60 mb-1.5 uppercase tracking-wider font-semibold">Phone</h4>
                <a href="tel:9025646362" className="text-white text-[1.05rem] font-semibold transition-colors hover:text-accent">(902) 564-6362</a>
              </div>
            </div>

            <div className="flex items-start gap-4.5 mb-7 pb-7 border-b border-white/10">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-accent text-lg shrink-0" style={{ background: 'rgba(230,126,34,0.2)' }}>
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-[0.82rem] text-white/60 mb-1.5 uppercase tracking-wider font-semibold">Email</h4>
                <a href="mailto:info@capebretonrad.com" className="text-white text-[1.05rem] font-semibold transition-colors hover:text-accent">info@capebretonrad.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4.5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-accent text-lg shrink-0" style={{ background: 'rgba(230,126,34,0.2)' }}>
                <Clock size={20} />
              </div>
              <div>
                <h4 className="text-[0.82rem] text-white/60 mb-1.5 uppercase tracking-wider font-semibold">Business Hours</h4>
                <table className="w-full mt-1.5">
                  <tbody>
                    <tr className="border-b border-white/5">
                      <td className="py-2.5 text-[0.95rem] text-accent font-bold">Monday - Friday</td>
                      <td className="py-2.5 text-[0.95rem] text-white/80 font-semibold text-right">8:00 AM - 4:30 PM</td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="py-2.5 text-[0.95rem]">Saturday</td>
                      <td className="py-2.5 text-[0.95rem] text-white/40 font-semibold text-right">Closed</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-[0.95rem]">Sunday</td>
                      <td className="py-2.5 text-[0.95rem] text-white/40 font-semibold text-right">Closed</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal bg-white rounded-[28px] p-11 shadow-lg relative">
            <h3 className="font-display text-[1.5rem] text-primary mb-2">Request a Free Quote</h3>
            <p className="text-[#8a8a9a] text-[0.95rem] mb-7">Fill out the form below and we will get back to you within 24 hours.</p>

            {formState === 'success' && (
              <div className="bg-green-50 text-green-800 p-4 rounded-lg mb-5 flex items-center gap-2.5 font-semibold" role="alert">
                <CheckCircle size={20} className="text-green-600 shrink-0" />
                <span>Thank you! Your request has been sent. We will contact you shortly.</span>
              </div>
            )}

            {formState === 'error' && (
              <div className="bg-red-50 text-red-800 p-4 rounded-lg mb-5 flex items-center gap-2.5 font-semibold" role="alert">
                <CircleAlert size={20} className="text-red-600 shrink-0" />
                <span>Please fill in all required fields.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="mb-5">
                  <label htmlFor="name" className="block text-[0.85rem] font-semibold mb-2 text-[#1a1a2e]">
                    Full Name <span className="text-secondary" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Smith"
                    required
                    autoComplete="name"
                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-[0.95rem] transition-all bg-gray-50 focus:outline-none focus:border-primary focus:bg-white focus:shadow-[0_0_0_4px_rgba(12,30,58,0.08)]"
                  />
                </div>
                <div className="mb-5">
                  <label htmlFor="phone" className="block text-[0.85rem] font-semibold mb-2 text-[#1a1a2e]">
                    Phone Number <span className="text-secondary" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="(902) 555-1234"
                    required
                    autoComplete="tel"
                    pattern="[\(]?[0-9]{3}[\)]?[-\s]?[0-9]{3}[-\s]?[0-9]{4}"
                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-[0.95rem] transition-all bg-gray-50 focus:outline-none focus:border-primary focus:bg-white focus:shadow-[0_0_0_4px_rgba(12,30,58,0.08)]"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="email" className="block text-[0.85rem] font-semibold mb-2 text-[#1a1a2e]">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@email.com"
                  autoComplete="email"
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-[0.95rem] transition-all bg-gray-50 focus:outline-none focus:border-primary focus:bg-white focus:shadow-[0_0_0_4px_rgba(12,30,58,0.08)]"
                />
              </div>

              <div className="mb-5">
                <label htmlFor="vehicle" className="block text-[0.85rem] font-semibold mb-2 text-[#1a1a2e]">Vehicle Info (Year/Make/Model)</label>
                <input
                  type="text"
                  id="vehicle"
                  name="vehicle"
                  placeholder="e.g., 2018 Ford F-150"
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-[0.95rem] transition-all bg-gray-50 focus:outline-none focus:border-primary focus:bg-white focus:shadow-[0_0_0_4px_rgba(12,30,58,0.08)]"
                />
              </div>

              <div className="mb-5">
                <label htmlFor="service" className="block text-[0.85rem] font-semibold mb-2 text-[#1a1a2e]">
                  Service Needed <span className="text-secondary" aria-hidden="true">*</span>
                </label>
                <div className="relative">
                  <select
                    id="service"
                    name="service"
                    required
                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-[0.95rem] transition-all bg-gray-50 focus:outline-none focus:border-primary focus:bg-white focus:shadow-[0_0_0_4px_rgba(12,30,58,0.08)] appearance-none cursor-pointer pr-10"
                  >
                    <option value="">Select a service...</option>
                    <option value="radiator">Radiator Repair/Replacement</option>
                    <option value="ac">Air Conditioning Service</option>
                    <option value="cooling">Cooling System Repair</option>
                    <option value="fuel">Fuel System Service</option>
                    <option value="heater">Heater Core/HVAC</option>
                    <option value="diagnostic">Diagnostics</option>
                    <option value="parts">Parts Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#5a5a6e]">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 8L1 3h10L6 8z" fill="currentColor"/></svg>
                  </div>
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="message" className="block text-[0.85rem] font-semibold mb-2 text-[#1a1a2e]">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your vehicle and what you need..."
                  rows={4}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-[0.95rem] transition-all bg-gray-50 focus:outline-none focus:border-primary focus:bg-white focus:shadow-[0_0_0_4px_rgba(12,30,58,0.08)] resize-y min-h-[120px]"
                />
              </div>

              <button
                type="submit"
                disabled={formState === 'submitting'}
                className="w-full bg-secondary text-white border-none py-4.5 rounded-lg text-base font-bold tracking-wide transition-all hover:bg-secondary-hover hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2.5"
                style={{ boxShadow: '0 4px 15px rgba(192,57,43,0.3)' }}
              >
                {formState === 'submitting' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Request</span>
                  </>
                )}
              </button>

              <p className="text-center text-[0.82rem] text-[#8a8a9a] mt-4 flex items-center justify-center gap-1.5">
                <Lock size={14} className="text-green-600" />
                Your information is secure and never shared.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
