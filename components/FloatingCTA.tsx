'use client'

import { Phone, Navigation } from 'lucide-react'

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-3" role="complementary" aria-label="Quick actions">
      <a
        href="tel:9025646362"
        className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl shadow-lg transition-all hover:scale-110 bg-secondary hover:bg-secondary-hover relative group"
        aria-label="Call us now"
      >
        <Phone size={22} />
        <span className="absolute right-16 bg-[#0a0a0a] text-white px-3.5 py-2 rounded-lg text-[0.85rem] font-semibold whitespace-nowrap opacity-0 pointer-events-none transition-all group-hover:opacity-100 group-hover:-translate-x-1">
          Call Now
        </span>
      </a>
      <a
        href="https://maps.google.com/?q=518+Grand+Lake+Rd+Sydney+NS+B1P+5T4"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl shadow-lg transition-all hover:scale-110 bg-primary hover:bg-primary-light relative group"
        aria-label="Get directions on Google Maps"
      >
        <Navigation size={22} />
        <span className="absolute right-16 bg-[#0a0a0a] text-white px-3.5 py-2 rounded-lg text-[0.85rem] font-semibold whitespace-nowrap opacity-0 pointer-events-none transition-all group-hover:opacity-100 group-hover:-translate-x-1">
          Get Directions
        </span>
      </a>
    </div>
  )
}
