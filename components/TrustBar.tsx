import { Award, Shield, Clock, MapPin } from 'lucide-react'

const items = [
  { icon: Award, title: 'BBB A+ Rated', desc: 'Accredited Business' },
  { icon: Shield, title: 'Warranty Included', desc: 'On All Repairs' },
  { icon: Clock, title: 'Same-Day Service', desc: 'Most Jobs Completed' },
  { icon: MapPin, title: 'Local & Family-Owned', desc: 'Sydney, NS Since 1960' },
]

export default function TrustBar() {
  return (
    <div className="bg-primary py-12">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-wrap justify-center items-center gap-8 md:gap-16">
        {items.map((item) => (
          <div key={item.title} className="flex items-center gap-3 text-white/80">
            <item.icon size={28} className="text-accent shrink-0" />
            <div>
              <h4 className="text-white text-base font-bold">{item.title}</h4>
              <p className="text-[0.85rem] opacity-70">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
