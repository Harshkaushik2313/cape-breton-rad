'use client'
import { Phone, Mail, MapPin, Clock, ChevronRight, Facebook, Instagram } from 'lucide-react'

const quickLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#parts', label: 'Parts' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

const serviceLinks = [
  'Radiator Repair',
  'A/C Service',
  'Cooling Systems',
  'Fuel Systems',
  'Diagnostics',
]

export default function Footer() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#0a0a0a] text-white pt-[70px] pb-8 px-6">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.2fr] gap-12 mb-12">
        {/* Brand */}
        <div>
          <h3 className="font-display text-[1.4rem] mb-4 text-white flex items-center gap-3">
            <span
              className="w-10 h-10 rounded-lg flex items-center justify-center text-accent text-xl font-extrabold font-display"
              style={{ background: 'linear-gradient(135deg, #0c1e3a, #1a3a5c)' }}
            >
              CB
            </span>
            Cape Breton Auto-Radiator Co.
          </h3>
          <p className="text-white/55 text-[0.95rem] leading-relaxed max-w-[320px]">
            Serving Cape Breton Island for over 60 years with expert radiator, cooling system, and fuel system services. Family-owned, community-trusted, and committed to quality.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display text-[1.05rem] mb-6 text-accent uppercase tracking-wider">Quick Links</h4>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.href} className="mb-3">
                <a
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className="text-white/55 text-[0.95rem] transition-all hover:text-accent hover:pl-1 inline-flex items-center gap-2"
                >
                  <ChevronRight size={12} className="opacity-50" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display text-[1.05rem] mb-6 text-accent uppercase tracking-wider">Services</h4>
          <ul>
            {serviceLinks.map((service) => (
              <li key={service} className="mb-3">
                <a
                  href="#services"
                  onClick={(e) => handleClick(e, '#services')}
                  className="text-white/55 text-[0.95rem] transition-all hover:text-accent hover:pl-1 inline-flex items-center gap-2"
                >
                  <ChevronRight size={12} className="opacity-50" />
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-[1.05rem] mb-6 text-accent uppercase tracking-wider">Contact</h4>
          <div className="flex items-start gap-3 mb-4">
            <Phone size={16} className="text-accent mt-1 shrink-0" />
            <a href="tel:9025646362" className="text-white/55 text-[0.95rem] transition-colors hover:text-accent">(902) 564-6362</a>
          </div>
          <div className="flex items-start gap-3 mb-4">
            <Mail size={16} className="text-accent mt-1 shrink-0" />
            <a href="mailto:info@capebretonrad.com" className="text-white/55 text-[0.95rem] transition-colors hover:text-accent">info@capebretonrad.com</a>
          </div>
          <div className="flex items-start gap-3 mb-4">
            <MapPin size={16} className="text-accent mt-1 shrink-0" />
            <span className="text-white/55 text-[0.95rem]">518 Grand Lake Rd<br />Sydney, NS B1P 5T4</span>
          </div>
          <div className="flex items-start gap-3">
            <Clock size={16} className="text-accent mt-1 shrink-0" />
            <span className="text-white/55 text-[0.95rem]">Mon - Fri: 8:00 AM - 4:30 PM</span>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-[1280px] mx-auto pt-8 border-t border-white/10 flex flex-wrap justify-between items-center gap-4">
        <p className="text-white/35 text-[0.88rem]">&copy; 2026 Cape Breton Auto-Radiator Co. Ltd. All rights reserved.</p>
        <div className="flex gap-2.5">
          <a href="#" aria-label="Facebook" className="w-[42px] h-[42px] bg-white/8 rounded-full flex items-center justify-center text-white/60 transition-all hover:bg-accent hover:text-[#0a0a0a] hover:-translate-y-0.5">
            <Facebook size={18} />
          </a>
          <a href="#" aria-label="Instagram" className="w-[42px] h-[42px] bg-white/8 rounded-full flex items-center justify-center text-white/60 transition-all hover:bg-accent hover:text-[#0a0a0a] hover:-translate-y-0.5">
            <Instagram size={18} />
          </a>
          <a href="#" aria-label="Google Business" className="w-[42px] h-[42px] bg-white/8 rounded-full flex items-center justify-center text-white/60 transition-all hover:bg-accent hover:text-[#0a0a0a] hover:-translate-y-0.5">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
