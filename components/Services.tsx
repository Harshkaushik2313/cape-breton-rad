'use client'

import { useEffect, useRef } from 'react'
import { Wrench, Fan, Snowflake, Thermometer, Fuel, Flame, Search, ArrowRight } from 'lucide-react'

const servicesList = [
  {
    icon: Fan,
    title: 'Radiator Repair & Replacement',
    desc: 'Complete radiator services including recoring, cleaning, pressure testing, and full replacements. We handle all makes and models with quick turnaround times.',
    tag: 'Same Day',
  },
  {
    icon: Snowflake,
    title: 'Air Conditioning Service',
    desc: 'Full A/C diagnostics, recharge, leak detection, compressor replacement, and complete system overhauls to keep you cool all summer long.',
    tag: 'Same Day',
  },
  {
    icon: Thermometer,
    title: 'Cooling System Repairs',
    desc: 'Water pump replacement, thermostat service, heater core repair, hose replacement, and complete cooling system flushes and inspections.',
    tag: 'Same Day',
  },
  {
    icon: Fuel,
    title: 'Fuel System Service',
    desc: 'Fuel pump replacement, fuel line repair, fuel tank service, injector cleaning, and complete fuel system diagnostics and repairs.',
    tag: 'Same Day',
  },
  {
    icon: Flame,
    title: 'Heater Core & HVAC',
    desc: 'Heater core replacement, blower motor repair, and complete HVAC system service to ensure comfort in every season.',
    tag: 'Same Day',
  },
  {
    icon: Search,
    title: 'Diagnostics & Inspection',
    desc: 'Professional cooling system pressure testing, thermal imaging, and comprehensive diagnostics to identify issues before they become costly repairs.',
    tag: 'Same Day',
  },
]

export default function Services() {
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
    <section id="services" className="py-24 bg-gray-50" ref={sectionRef}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16 max-w-[700px] mx-auto reveal">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Wrench size={14} />
            What We Do
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,2.8rem)] text-primary mb-4 uppercase tracking-tight leading-tight">
            Our Services
          </h2>
          <p className="text-[#5a5a6e] text-[1.1rem] leading-relaxed">
            Complete cooling system and fuel system solutions for cars, trucks, and heavy equipment across Cape Breton
          </p>
          <div className="w-[50px] h-1 bg-secondary rounded-sm mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {servicesList.map((service) => (
            <article
              key={service.title}
              className="reveal bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 transition-all hover:-translate-y-2 hover:shadow-xl hover:border-secondary/15 group"
            >
              <div className="h-[200px] relative overflow-hidden flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-90"
                  style={{ background: 'linear-gradient(135deg, #0c1e3a, #1a3a5c)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
                <service.icon
                  size={56}
                  className="relative z-10 text-white/90 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-5"
                  strokeWidth={1.5}
                />
              </div>
              <div className="p-7 pt-0">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-white text-2xl -mt-7 relative z-10 mb-5 border-4 border-white shadow-lg"
                  style={{
                    background: 'linear-gradient(135deg, #0c1e3a, #1a3a5c)',
                  }}
                >
                  <service.icon size={24} />
                </div>
                <h3 className="font-display text-[1.25rem] text-primary mb-3 font-semibold">
                  {service.title}
                </h3>
                <p className="text-[#5a5a6e] text-[0.95rem] leading-relaxed mb-5">
                  {service.desc}
                </p>
                <div className="flex justify-between items-center">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-secondary font-bold text-[0.9rem] inline-flex items-center gap-1.5 transition-all hover:gap-2.5"
                    aria-label={`Get a quote for ${service.title}`}
                  >
                    Get Quote <ArrowRight size={14} />
                  </a>
                  <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-[0.75rem] font-bold">
                    {service.tag}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
