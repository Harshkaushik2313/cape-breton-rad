'use client'

import { useEffect, useRef } from 'react'
import { MessageSquare, Star, CheckCircle } from 'lucide-react'

const reviews = [
  {
    stars: 5,
    text: "Had my radiator replaced here last winter. They had the part in stock and had me back on the road the same day. Fair pricing and honest people. Would not go anywhere else in Sydney.",
    name: 'John MacDonald',
    location: 'Sydney, NS',
    initials: 'JM',
  },
  {
    stars: 5,
    text: "My truck's A/C died in the middle of July. Called them in the morning, dropped it off, and picked it up after lunch with ice cold air. These guys know what they are doing.",
    name: 'Sarah Brennan',
    location: 'Glace Bay, NS',
    initials: 'SB',
  },
  {
    stars: 4.5,
    text: 'Been bringing my fleet vehicles here for years. They always have the parts we need and their turnaround time is unbeatable. Great local business that treats you right.',
    name: 'Mike Campbell',
    location: 'North Sydney, NS',
    initials: 'MC',
  },
]

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating)
  const hasHalf = rating % 1 !== 0

  return (
    <div
      className="text-accent text-sm tracking-widest mb-4"
      aria-label={`${rating} out of 5 stars`}
    >
      {[...Array(fullStars)].map((_, i) => (
        <Star key={i} size={16} className="inline fill-accent" />
      ))}
      {hasHalf && <Star size={16} className="inline fill-accent/50" />}
    </div>
  )
}

export default function Testimonials() {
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
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    const elements = sectionRef.current?.querySelectorAll('.reveal')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="testimonials" className="py-24" ref={sectionRef}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16 max-w-[700px] mx-auto reveal">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <MessageSquare size={14} />
            Testimonials
          </div>

          <h2 className="font-display text-[clamp(2rem,4vw,2.8rem)] text-primary mb-4 uppercase tracking-tight leading-tight">
            What Our Customers Say
          </h2>

          <p className="text-[#5a5a6e] text-[1.1rem] leading-relaxed">
            Real reviews from real Cape Breton drivers
          </p>

          <div className="w-[50px] h-1 bg-secondary rounded-sm mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="reveal bg-white rounded-2xl p-10 shadow-sm border border-gray-100 relative transition-all hover:shadow-md hover:-translate-y-1"
            >
              <div className="absolute top-5 right-6 text-6xl text-secondary opacity-[0.08] font-serif leading-none">
                &ldquo;
              </div>

              <StarRating rating={review.stars} />

              <p className="text-[#1a1a2e] italic mb-7 leading-relaxed text-[0.98rem] relative z-10">
                {review.text}
              </p>

              <div className="flex items-center gap-3.5 pt-5 border-t border-gray-100">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                  style={{
                    background:
                      'linear-gradient(135deg, #0c1e3a, #c0392b)',
                  }}
                  aria-hidden="true"
                >
                  {review.initials}
                </div>

                <div>
                  <h4 className="text-base text-primary font-bold">
                    {review.name}
                  </h4>

                  <span className="text-[0.85rem] text-[#8a8a9a]">
                    {review.location}
                  </span>

                  <div className="inline-flex items-center gap-1 text-green-600 text-[0.75rem] font-semibold mt-1">
                    <CheckCircle size={12} />
                    Verified Customer
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}