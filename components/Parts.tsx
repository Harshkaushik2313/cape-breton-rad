'use client'

import { useEffect, useRef } from 'react'
import { Boxes, Fan, Snowflake, Fuel, Flame, Droplets, Thermometer, Wind, Cog } from 'lucide-react'

const partsList = [
  { icon: Fan, name: 'Radiators', desc: 'All makes & models' },
  { icon: Snowflake, name: 'A/C Compressors', desc: 'New & remanufactured' },
  { icon: Fuel, name: 'Fuel Pumps', desc: 'In-tank & external' },
  { icon: Flame, name: 'Heater Cores', desc: 'OEM & aftermarket' },
  { icon: Droplets, name: 'Water Pumps', desc: 'All vehicle types' },
  { icon: Thermometer, name: 'Thermostats', desc: 'Standard & high-flow' },
  { icon: Wind, name: 'Filler Pipes', desc: 'Radiator & reservoir' },
  { icon: Cog, name: 'Cylinder Heads', desc: 'Remanufactured' },
]

export default function Parts() {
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
    <section id="parts" className="py-24 bg-gray-50" ref={sectionRef}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16 max-w-[700px] mx-auto reveal">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Boxes size={14} />
            Inventory
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,2.8rem)] text-primary mb-4 uppercase tracking-tight leading-tight">
            Parts We Carry
          </h2>
          <p className="text-[#5a5a6e] text-[1.1rem] leading-relaxed">
            Extensive inventory of quality parts ready for immediate installation
          </p>
          <div className="w-[50px] h-1 bg-secondary rounded-sm mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {partsList.map((part) => (
            <div
              key={part.name}
              className="reveal bg-white rounded-xl p-9 text-center shadow-sm border border-gray-100 relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-md group"
            >
              <div
                className="absolute top-0 left-0 right-0 h-[3px] transition-transform duration-400 origin-left scale-x-0 group-hover:scale-x-100"
                style={{ background: 'linear-gradient(90deg, #c0392b, #e67e22)' }}
              />
              <part.icon
                size={36}
                className="text-primary mx-auto mb-4 transition-all group-hover:text-secondary group-hover:scale-110"
                strokeWidth={1.5}
              />
              <h4 className="text-base text-[#1a1a2e] font-semibold">{part.name}</h4>
              <p className="text-[0.82rem] text-[#8a8a9a] mt-1.5">{part.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
