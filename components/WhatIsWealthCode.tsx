'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Unlock, TrendingUp, Laptop } from 'lucide-react'

const bullets = [
  {
    icon: Unlock,
    title: 'Hidden financial strategies',
    desc: 'The wealth plays they kept from public schools.',
  },
  {
    icon: TrendingUp,
    title: 'Real income-building methods',
    desc: 'Tested strategies that generate actual results.',
  },
  {
    icon: Laptop,
    title: 'Build wealth from your laptop',
    desc: 'Location-independent. Zero commute required.',
  },
]

export default function WhatIsWealthCode() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const quoteRef = useRef<HTMLDivElement>(null)
  const quoteInView = useInView(quoteRef, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="relative section-padding bg-black grain-overlay overflow-hidden"
      aria-label="What is The Wealth Code"
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-80 h-80 bg-gold/3 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-xl mx-auto">
        {/* Animated divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="h-px bg-gradient-to-r from-gold/60 via-gold/20 to-transparent mb-16 md:mb-20 origin-left"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            {/* Section label */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="section-label"
            >
              <span aria-hidden="true">◆</span>
              <span>What We Do</span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-playfair font-black text-3xl md:text-4xl lg:text-5xl leading-tight"
            >
              We Crack The{' '}
              <span className="italic text-gold">Code</span> On Money.
            </motion.h2>

            {/* Body text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-muted text-base md:text-lg leading-relaxed max-w-lg"
            >
              The Wealth Code educates young adults on building income online.
              We break down side hustles, passive income streams, and the wealth
              strategies that let people escape the salary trap — no finance
              degree required.
            </motion.p>

            {/* Bullet Points */}
            <div className="flex flex-col gap-5">
              {bullets.map((b, i) => {
                const Icon = b.icon
                return (
                  <motion.div
                    key={b.title}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 group-hover:border-gold/40 transition-all duration-300">
                      <Icon size={18} className="text-gold" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-sans font-semibold text-white mb-1">
                        {b.title}
                      </p>
                      <p className="font-sans text-sm text-muted">{b.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Right Column — Quote */}
          <motion.div
            ref={quoteRef}
            initial={{ opacity: 0, y: 40 }}
            animate={quoteInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            {/* Quote card */}
            <div className="relative p-8 md:p-12 rounded-2xl glass-card border border-gold/20 overflow-hidden">
              {/* Large decorative quote mark */}
              <div
                className="absolute top-4 left-6 font-playfair text-9xl text-gold/10 leading-none select-none pointer-events-none"
                aria-hidden="true"
              >
                &ldquo;
              </div>

              {/* Quote text */}
              <blockquote className="relative z-10">
                <p className="font-playfair italic text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-gold">
                  &ldquo;The best time to learn about money was yesterday.
                </p>
                <p className="font-playfair italic text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-white mt-3">
                  The second best time is right now.&rdquo;
                </p>
              </blockquote>

              <div className="gold-divider mt-8 mb-6" aria-hidden="true" />

              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="text-gold text-xs font-bold">W</span>
                </div>
                <p className="font-sans text-sm text-muted">
                  The Wealth Code — Core Philosophy
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
