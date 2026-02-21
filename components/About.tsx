'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function CircuitPattern() {
  return (
    <div
      className="relative w-full max-w-md mx-auto aspect-square"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Circuit board paths */}
        <g stroke="#D4AF37" strokeWidth="1.5" opacity="0.4">
          {/* Main grid lines */}
          <line x1="50" y1="200" x2="160" y2="200" />
          <line x1="240" y1="200" x2="350" y2="200" />
          <line x1="200" y1="50" x2="200" y2="160" />
          <line x1="200" y1="240" x2="200" y2="350" />

          {/* Branch paths */}
          <path d="M 160 200 L 160 120 L 280 120 L 280 200" />
          <path d="M 160 200 L 160 280 L 280 280 L 280 200" />
          <path d="M 100 200 L 100 100 L 200 100" />
          <path d="M 300 200 L 300 300 L 200 300" />
          <path d="M 100 200 L 100 300 L 150 300" />
          <path d="M 300 200 L 300 100 L 250 100" />

          {/* Small branch lines */}
          <line x1="160" y1="150" x2="130" y2="150" />
          <line x1="280" y1="150" x2="310" y2="150" />
          <line x1="160" y1="250" x2="130" y2="250" />
          <line x1="280" y1="250" x2="310" y2="250" />
          <line x1="150" y1="120" x2="150" y2="90" />
          <line x1="250" y1="120" x2="250" y2="90" />
          <line x1="150" y1="280" x2="150" y2="310" />
          <line x1="250" y1="280" x2="250" y2="310" />
        </g>

        {/* Circuit nodes (dots) */}
        <g fill="#D4AF37">
          <circle cx="200" cy="200" r="8" opacity="0.9" />
          <circle cx="160" cy="200" r="5" opacity="0.7" />
          <circle cx="240" cy="200" r="5" opacity="0.7" />
          <circle cx="200" cy="160" r="5" opacity="0.7" />
          <circle cx="200" cy="240" r="5" opacity="0.7" />
          <circle cx="160" cy="120" r="4" opacity="0.5" />
          <circle cx="280" cy="120" r="4" opacity="0.5" />
          <circle cx="160" cy="280" r="4" opacity="0.5" />
          <circle cx="280" cy="280" r="4" opacity="0.5" />
          <circle cx="100" cy="200" r="4" opacity="0.5" />
          <circle cx="300" cy="200" r="4" opacity="0.5" />
          <circle cx="130" cy="150" r="3" opacity="0.4" />
          <circle cx="310" cy="150" r="3" opacity="0.4" />
          <circle cx="130" cy="250" r="3" opacity="0.4" />
          <circle cx="310" cy="250" r="3" opacity="0.4" />
          <circle cx="100" cy="100" r="3" opacity="0.4" />
          <circle cx="300" cy="300" r="3" opacity="0.4" />
          <circle cx="100" cy="300" r="3" opacity="0.4" />
          <circle cx="300" cy="100" r="3" opacity="0.4" />
          <circle cx="150" cy="90" r="3" opacity="0.3" />
          <circle cx="250" cy="90" r="3" opacity="0.3" />
          <circle cx="150" cy="310" r="3" opacity="0.3" />
          <circle cx="250" cy="310" r="3" opacity="0.3" />
        </g>

        {/* Center glow */}
        <circle cx="200" cy="200" r="16" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.3" />
        <circle cx="200" cy="200" r="28" fill="none" stroke="#D4AF37" strokeWidth="0.5" opacity="0.15" />

        {/* Lock symbol in center */}
        <g transform="translate(200, 200)" fill="#D4AF37" opacity="0.95">
          <path d="M-6,-8 L-6,-3 C-6,-1.3 -4.7,0 -3,0 L3,0 C4.7,0 6,-1.3 6,-3 L6,-8 C6,-9.7 4.7,-11 3,-11 L-3,-11 C-4.7,-11 -6,-9.7 -6,-8 Z" />
          <rect x="-7" y="0" width="14" height="11" rx="2" />
          <circle cx="0" cy="5.5" r="2" fill="#0A0A0A" />
        </g>

        {/* Animated pulse rings - rendered via CSS */}
        <circle cx="200" cy="200" r="40" fill="none" stroke="#D4AF37" strokeWidth="0.5" opacity="0.1">
          <animate attributeName="r" values="30;60;30" dur="4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.2;0;0.2" dur="4s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 w-6 h-6 border-l border-t border-gold/30" />
      <div className="absolute top-4 right-4 w-6 h-6 border-r border-t border-gold/30" />
      <div className="absolute bottom-4 left-4 w-6 h-6 border-l border-b border-gold/30" />
      <div className="absolute bottom-4 right-4 w-6 h-6 border-r border-b border-gold/30" />
    </div>
  )
}

const missionStats = [
  { label: 'Daily Content', value: '7 days/week' },
  { label: 'Global Community', value: '30+ countries' },
]

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="about"
      ref={ref}
      className="relative section-padding bg-black grain-overlay overflow-hidden"
      aria-label="About The Wealth Code"
    >
      {/* Decorative elements */}
      <div
        className="absolute bottom-0 left-0 w-80 h-80 bg-gold/3 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-xl mx-auto">
        {/* Animated divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-16 md:mb-20 origin-center"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Circuit SVG */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <CircuitPattern />
          </motion.div>

          {/* Right — Mission Text */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="section-label"
            >
              <span aria-hidden="true">◆</span>
              <span>Our Mission</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-playfair font-black text-3xl md:text-4xl lg:text-5xl leading-tight"
            >
              Wealth Knowledge{' '}
              <span className="italic text-gold">For Everyone.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-muted text-base md:text-lg leading-relaxed max-w-lg"
            >
              The Wealth Code exists because financial education was gatekept
              for too long. We break it down — no jargon, no gatekeeping, no
              degree required. Just real strategies for real people ready to
              change their lives.
            </motion.p>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-gradient-to-r from-gold/40 to-transparent origin-left"
              aria-hidden="true"
            />

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-6"
              aria-label="Mission statistics"
            >
              {missionStats.map((stat, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <p className="font-bebas text-3xl md:text-4xl text-gold">
                    {stat.value}
                  </p>
                  <p className="font-sans text-xs text-muted uppercase tracking-widest">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
