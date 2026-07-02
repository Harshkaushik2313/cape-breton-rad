'use client'

import { useEffect, useRef } from 'react'
import { Building, Check, Handshake } from 'lucide-react'

const features = [
  'Certified Technicians',
  'Same-Day Service',
  'Large Parts Inventory',
  'Warranty on All Work',
  'All Makes & Models',
  'Competitive Pricing',
]

export default function About() {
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

  return (
    <section id="about" className="py-24" ref={sectionRef}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-[70px] items-center">
          {/* Visual */}
          <div className="reveal relative max-w-[600px] mx-auto lg:mx-0 order-1 lg:order-none">
            <div
              className="absolute -top-5 -left-5 w-[120px] h-[120px] rounded-2xl z-[1]"
              style={{ background: '#c0392b', opacity: 0.15 }}
            />
            <div
              className="rounded-[28px] overflow-hidden shadow-lg relative z-[2] min-h-[480px] flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #0c1e3a, #1a3a5c)' }}
            >
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.05' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />
              <div className="relative z-10 text-center p-10 text-white">
                <Handshake size={80} className="text-accent mx-auto mb-6 opacity-90" />
                <h3 className="font-display text-3xl mb-3 uppercase">Trusted Since 1960</h3>
                <p className="text-lg opacity-80 max-w-[300px] mx-auto">
                  Three generations of expertise in auto cooling and fuel systems
                </p>
              </div>
            </div>
            <div
              className="absolute -bottom-8 -right-8 w-[220px] rounded-2xl overflow-hidden shadow-lg z-[3] border-[5px] border-white text-center py-8"
              style={{ background: '#c0392b' }}
            >
              <div className="font-display text-5xl text-white font-bold leading-none">60+</div>
              <div className="text-[0.85rem] text-white/90 mt-1 font-medium">Years of Experience</div>
            </div>
          </div>

          {/* Content */}
          <div className="reveal">
            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <Building size={14} />
              About Us
            </div>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.4rem)] text-primary mb-5 leading-tight">
              Sydney's Most Trusted Auto Cooling Specialists
            </h2>
            <p className="text-[#5a5a6e] mb-5 leading-relaxed text-[1.02rem]">
              Cape Breton Auto-Radiator Co. has been a cornerstone of the Sydney automotive community for over six decades. What started as a small radiator repair shop has grown into Cape Breton's premier destination for cooling system and fuel system services.
            </p>
            <p className="text-[#5a5a6e] mb-5 leading-relaxed text-[1.02rem]">
              Our team of certified technicians brings decades of combined experience to every job. We pride ourselves on honest assessments, fair pricing, and getting you back on the road quickly and safely.
            </p>
            <p className="text-[#5a5a6e] mb-8 leading-relaxed text-[1.02rem]">
              Whether you need a simple radiator flush or a complete cooling system overhaul, we have the expertise and inventory to handle it all often while you wait.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3.5 p-4 bg-gray-50 rounded-xl transition-all hover:bg-white hover:shadow-md hover:translate-x-1 border border-gray-100"
                >
                  <div className="w-7 h-7 rounded-md flex items-center justify-center text-secondary text-sm shrink-0 mt-0.5" style={{ background: 'rgba(192,57,43,0.1)' }}>
                    <Check size={14} />
                  </div>
                  <span className="font-semibold text-[#1a1a2e] text-[0.95rem]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
