'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#parts', label: 'Parts' },
  { href: '#testimonials', label: 'Reviews' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.pushState(null, '', href)
    }
  }

  return (
    <nav
      className={`sticky top-0 z-[1000] transition-all duration-300 ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
      style={{
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 flex justify-between items-center h-20">
        <a href="#" className="flex items-center gap-3.5" aria-label="Cape Breton Auto-Radiator Co. - Home">
          <div
            className="w-12 h-12 rounded-lg flex items-center justify-center text-accent text-2xl font-extrabold font-display shadow-sm border-2"
            style={{
              background: 'linear-gradient(135deg, #0c1e3a, #1a3a5c)',
              borderColor: 'rgba(230,126,34,0.3)',
            }}
          >
            CB
          </div>
          <div>
            <h1 className="font-display text-[1.3rem] text-primary leading-tight tracking-tight font-bold">
              Cape Breton Auto-Radiator
            </h1>
            <span className="text-[0.72rem] text-[#8a8a9a] font-medium tracking-wider uppercase">
              Serving Cape Breton Since 1960
            </span>
          </div>
        </a>

        <ul className="hidden md:flex gap-9 items-center">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-[0.9rem] font-semibold text-[#1a1a2e] py-2 transition-colors hover:text-secondary group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2.5px] bg-secondary rounded-sm transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="bg-secondary text-white px-7 py-3 rounded-lg font-bold text-[0.9rem] tracking-wide transition-all hover:bg-secondary-hover hover:-translate-y-0.5 shadow-lg"
              style={{ boxShadow: '0 4px 15px rgba(192,57,43,0.3)' }}
            >
              Get a Free Quote
            </a>
          </li>
        </ul>

        <button
          className="md:hidden p-2 rounded-lg transition-colors hover:bg-gray-100"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle mobile menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} className="text-primary" /> : <Menu size={24} className="text-primary" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white px-6 pb-6 shadow-lg rounded-b-xl">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block text-[0.95rem] font-semibold text-[#1a1a2e] py-2 transition-colors hover:text-secondary"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="block bg-secondary text-white px-7 py-3 rounded-lg font-bold text-center text-[0.9rem] tracking-wide transition-all hover:bg-secondary-hover"
              >
                Get a Free Quote
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
