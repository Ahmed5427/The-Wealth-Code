'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const pillars = [
  {
    emoji: '💰',
    title: 'The Money Mindset Code',
    description:
      'Reprogram how you think about money before you try to make it. The foundation of every wealthy person.',
    href: '#',
    color: 'from-gold/5 to-transparent',
  },
  {
    emoji: '📱',
    title: 'The Side Hustle Code',
    description:
      'The exact methods people use to earn $500–$5,000/month on the side — no special skills required.',
    href: '#',
    color: 'from-gold/5 to-transparent',
  },
  {
    emoji: '📊',
    title: 'The Passive Income Code',
    description:
      'Build income streams that pay you while you sleep, travel, and live life on your terms.',
    href: '#',
    color: 'from-gold/5 to-transparent',
  },
  {
    emoji: '🚀',
    title: 'The Freedom Code',
    description:
      'Escape the salary trap and design a life on your own terms. Financial independence, redefined.',
    href: '#',
    color: 'from-gold/5 to-transparent',
  },
]

export default function ContentPillars() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="relative section-padding bg-charcoal grain-overlay overflow-hidden"
      aria-label="Content pillars - What we teach"
    >
      {/* Grain overlay needs z-index fix */}
      <style jsx>{`
        section.grain-overlay::after {
          z-index: 0;
        }
      `}</style>

      {/* Background decorations */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(212,175,55,0.03) 0%, transparent 60%), radial-gradient(circle at 80% 50%, rgba(212,175,55,0.03) 0%, transparent 60%)',
        }}
      />

      <div className="container-xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label justify-center mb-4"
          >
            <span aria-hidden="true">◆</span>
            <span>Our Curriculum</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair font-black text-3xl md:text-4xl lg:text-5xl mb-4"
          >
            The 4 <span className="italic text-gold">Codes</span> We Teach
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-muted text-base md:text-lg"
          >
            Master these 4 areas and money stops being a mystery.
          </motion.p>

          {/* Animated divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: 'easeInOut' }}
            className="h-px w-24 bg-gold mx-auto mt-6 origin-center"
            aria-hidden="true"
          />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.1 * i + 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a
                href={pillar.href}
                className="group glass-card rounded-2xl p-8 flex flex-col gap-5 h-full block"
                aria-label={pillar.title}
              >
                {/* Icon */}
                <div className="text-4xl" aria-hidden="true">
                  {pillar.emoji}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-playfair font-bold text-xl md:text-2xl text-white mb-3 group-hover:text-gold transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-muted text-sm md:text-base leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                {/* CTA */}
                <div className="flex items-center gap-2 text-gold font-sans text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                  <span>Explore</span>
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                    aria-hidden="true"
                  />
                </div>

                {/* Bottom gold line */}
                <motion.div
                  className="h-px bg-gradient-to-r from-gold/60 to-transparent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
