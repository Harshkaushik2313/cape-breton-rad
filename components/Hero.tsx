'use client'

import { useEffect } from 'react'
import { Phone, ClipboardList, Award, Zap, Shield, Car } from 'lucide-react'

export default function Hero() {
  useEffect(() => {
    const elements = document.querySelectorAll('.hero-animate')
    elements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('hero-visible')
      }, 200 + i * 200)
    })
  }, [])

  const cards = [
    { icon: Zap, title: 'Same-Day Service', desc: 'Large inventory of parts in stock. Most repairs completed the same day.' },
    { icon: Shield, title: 'Warranty on All Work', desc: 'Every repair backed by our quality guarantee.', link: { text: 'Learn more', href: '#contact' } },
    { icon: Car, title: 'All Makes & Models', desc: 'Cars, trucks, SUVs, and heavy equipment. Domestic and import vehicles.' },
  ]

  return (
    <header className="relative min-h-[92vh] flex items-center overflow-hidden" style={{ background: '#0c1e3a' }}>
      {/* Background pattern */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'linear-gradient(135deg, #0c1e3a 0%, #1a3a5c 50%, #0f2438 100%)',
        }}
      />
      <div
        className="absolute inset-0 z-[1] opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background: 'linear-gradient(135deg, rgba(12,30,58,0.95) 0%, rgba(12,30,58,0.85) 40%, rgba(12,30,58,0.7) 100%)',
        }}
      />

      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center relative z-[3] w-full">
        <div>
          <div className="hero-animate inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full text-[0.88rem] font-semibold mb-7 border border-white/15 text-white/90">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <Award size={16} className="text-accent" />
            BBB A+ Rated Business
          </div>
          <h2 className="hero-animate font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] mb-6 text-white uppercase tracking-tight">
            Cape Breton's Trusted <span className="text-accent">Auto Cooling</span> Specialists
          </h2>
          <p className="hero-animate text-[1.15rem] text-white/75 mb-9 max-w-[520px] leading-relaxed">
            Family-owned and operated for over 60 years in Sydney, Nova Scotia. We specialize in radiators, air conditioning, cooling systems, and fuel systems for all makes and models with same-day service available.
          </p>
          <div className="hero-animate flex gap-4 flex-wrap">
            <a
              href="tel:9025646362"
              className="inline-flex items-center gap-2.5 px-9 py-4 rounded-lg font-bold text-base tracking-wide relative overflow-hidden bg-secondary text-white transition-all hover:-translate-y-1 hover:shadow-xl"
              style={{ boxShadow: '0 4px 20px rgba(192,57,43,0.35)' }}
              aria-label="Call us now at (902) 564-6362"
            >
              <Phone size={18} />
              <span>Call (902) 564-6362</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2.5 px-9 py-4 rounded-lg font-bold text-base tracking-wide relative overflow-hidden border-2 border-white/25 text-white transition-all hover:bg-white/10 hover:border-white/50 hover:-translate-y-1"
              aria-label="Request a free quote"
            >
              <ClipboardList size={18} />
              <span>Request Quote</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-5 max-w-[500px] mx-auto lg:mx-0">
          {cards.map((card, i) => (
            <div
              key={card.title}
              className="hero-animate bg-white/8 backdrop-blur-xl border border-white/12 rounded-2xl p-7 flex items-center gap-5 transition-all hover:bg-white/12 hover:-translate-x-1"
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-accent text-2xl shrink-0" style={{ background: 'rgba(230,126,34,0.2)' }}>
                <card.icon size={24} />
              </div>
              <div>
                <h4 className="text-white text-[1.05rem] font-bold mb-1">{card.title}</h4>
                <p className="text-white/60 text-[0.9rem] leading-relaxed">
                  {card.desc}
                  {card.link && (
                    <>
                      {' '}
                      <a
                        href={card.link.href}
                        onClick={(e) => {
                          e.preventDefault()
                          document.querySelector(card.link!.href)?.scrollIntoView({ behavior: 'smooth' })
                        }}
                        className="text-accent font-semibold transition-colors hover:text-accent-light"
                      >
                        {card.link.text} &rarr;
                      </a>
                    </>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .hero-animate {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .hero-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </header>
  )
}
