'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      'I made my first $200 online in 3 weeks following these strategies. Game changer.',
    name: 'Omar R.',
    location: 'UAE',
    initials: 'OR',
  },
  {
    quote:
      'Finally someone explaining money in a way that makes sense for our generation.',
    name: 'Sara M.',
    location: 'UK',
    initials: 'SM',
  },
  {
    quote:
      'The side hustle guide alone was worth 10x the price. Already made it back in week 1.',
    name: 'James T.',
    location: 'USA',
    initials: 'JT',
  },
  {
    quote:
      'I went from $0 to $800/month passive income in 4 months. This community is real.',
    name: 'Yusuf A.',
    location: 'Saudi Arabia',
    initials: 'YA',
  },
  {
    quote:
      'Changed how I think about money completely. The mindset content alone is priceless.',
    name: 'Layla H.',
    location: 'Canada',
    initials: 'LH',
  },
  {
    quote:
      'The content is gold. Literally. I refer back to these videos every single week.',
    name: 'Marcus D.',
    location: 'Australia',
    initials: 'MD',
  },
  {
    quote:
      'Went from paycheck to paycheck to saving 30% monthly. The strategies actually work.',
    name: 'Priya K.',
    location: 'India',
    initials: 'PK',
  },
  {
    quote:
      'Best financial education I\'ve found online. Period. No fluff, just results.',
    name: 'Carlos M.',
    location: 'Spain',
    initials: 'CM',
  },
]

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div
      className="flex-shrink-0 w-72 md:w-80 glass-card rounded-xl p-6 flex flex-col gap-4"
      style={{ cursor: 'default' }}
    >
      {/* Stars */}
      <div className="stars" aria-label="5 star rating">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} fill="#D4AF37" aria-hidden="true" />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="font-sans text-sm md:text-base text-white/85 leading-relaxed flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-gold/10">
        <div
          className="w-9 h-9 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center flex-shrink-0"
          aria-hidden="true"
        >
          <span className="font-sans text-xs font-bold text-gold">
            {testimonial.initials}
          </span>
        </div>
        <div>
          <p className="font-sans text-sm font-semibold text-white">
            {testimonial.name}
          </p>
          <p className="font-sans text-xs text-muted">{testimonial.location}</p>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  // Duplicate for seamless loop
  const row1 = [...testimonials, ...testimonials]
  const row2 = [...testimonials.slice(4), ...testimonials.slice(0, 4), ...testimonials.slice(4), ...testimonials.slice(0, 4)]

  return (
    <section
      ref={ref}
      className="relative section-padding bg-charcoal grain-overlay overflow-hidden"
      aria-label="Student testimonials"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/3 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-xl mx-auto mb-12 md:mb-16">
        {/* Header */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label justify-center mb-4"
          >
            <span aria-hidden="true">◆</span>
            <span>Social Proof</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair font-black text-3xl md:text-4xl lg:text-5xl"
          >
            What Students Are{' '}
            <span className="italic text-gold">Saying</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-px w-24 bg-gold mx-auto mt-6 origin-center"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Marquee Rows */}
      <div className="flex flex-col gap-5 relative" aria-label="Testimonial carousel">
        {/* Fade edges */}
        <div
          className="absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-charcoal to-transparent z-10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-charcoal to-transparent z-10 pointer-events-none"
          aria-hidden="true"
        />

        {/* Row 1 — left */}
        <div className="marquee-wrapper">
          <div className="marquee-track animate-forward gap-5">
            {row1.map((t, i) => (
              <TestimonialCard key={`r1-${i}`} testimonial={t} />
            ))}
          </div>
        </div>

        {/* Row 2 — right (opposite) */}
        <div className="marquee-wrapper">
          <div className="marquee-track animate-backward gap-5">
            {row2.map((t, i) => (
              <TestimonialCard key={`r2-${i}`} testimonial={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
