import { Calendar, Smile, Boxes, Star } from 'lucide-react'

const stats = [
  { icon: Calendar, number: '60+', label: 'Years in Business' },
  { icon: Smile, number: '10K+', label: 'Happy Customers' },
  { icon: Boxes, number: '500+', label: 'Parts in Stock' },
  { icon: Star, number: '4.8', label: 'Average Rating' },
]

export default function StatsBar() {
  return (
    <div className="bg-transparent relative z-10 -mt-12">
      <div className="max-w-[1200px] mx-auto grid grid-cols-2 lg:grid-cols-4 bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="text-center py-10 px-6 relative transition-colors hover:bg-gray-50"
          >
            {i < stats.length - 1 && (
              <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-1/2 bg-gray-200" />
            )}
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 text-white text-xl"
              style={{
                background: 'linear-gradient(135deg, #0c1e3a, #1a3a5c)',
                boxShadow: '0 4px 15px rgba(12,30,58,0.2)',
              }}
            >
              <stat.icon size={22} />
            </div>
            <div className="font-display text-[2.6rem] text-primary leading-none font-bold">
              {stat.number.split('+')[0]}
              {stat.number.includes('+') && <span className="text-secondary text-2xl">+</span>}
            </div>
            <div className="text-[0.88rem] text-[#8a8a9a] mt-1.5 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
