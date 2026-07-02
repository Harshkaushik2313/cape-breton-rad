'use client'

import { Phone, Mail, Clock, MapPin } from 'lucide-react'

export default function TopBar() {
  return (
    <div className="bg-primary text-white/85 py-2.5 text-[0.82rem] font-medium border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 flex justify-between items-center flex-wrap gap-2">
        <div className="flex gap-5 items-center flex-wrap">
          <a
            href="tel:9025646362"
            className="inline-flex items-center gap-1.5 transition-all hover:text-accent"
            aria-label="Call us at (902) 564-6362"
          >
            <Phone size={14} className="text-accent" />
            (902) 564-6362
          </a>
          <a
            href="mailto:info@capebretonrad.com"
            className="inline-flex items-center gap-1.5 transition-all hover:text-accent"
            aria-label="Email us at info@capebretonrad.com"
          >
            <Mail size={14} className="text-accent" />
            info@capebretonrad.com
          </a>
        </div>
        <div className="flex gap-4 items-center flex-wrap">
          <span className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-[0.75rem] font-semibold tracking-wider">
            <Clock size={12} className="text-accent" />
            Mon-Fri: 8:00 AM - 4:30 PM
          </span>
          <span className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-[0.75rem] font-semibold tracking-wider">
            <MapPin size={12} className="text-accent" />
            518 Grand Lake Rd, Sydney, NS
          </span>
        </div>
      </div>
    </div>
  )
}
