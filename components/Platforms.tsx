'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const platforms = [
  {
    name: 'TikTok',
    handle: '@thewealthcode',
    followers: '28.4K',
    description: 'Daily money secrets in 60 seconds or less.',
    href: '#',
    color: '#69C9D0',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.81a8.18 8.18 0 004.79 1.54V6.88a4.85 4.85 0 01-1.02-.19z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    handle: '@thewealthcode',
    followers: '14.2K',
    description: 'Visual money strategies and reels.',
    href: '#',
    color: '#E1306C',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    handle: '@TheWealthCode',
    followers: '8.9K',
    description: 'Deep-dive wealth strategy videos.',
    href: '#',
    color: '#FF0000',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: 'X / Twitter',
    handle: '@thewealthcode',
    followers: '6.1K',
    description: 'Real-time money thoughts & threads.',
    href: '#',
    color: '#FFFFFF',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'Newsletter',
    handle: 'thewealthcode.online',
    followers: '50K+',
    description: 'Weekly wealth secrets in your inbox.',
    href: '#newsletter',
    color: '#D4AF37',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8" aria-hidden="true">
        <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
        <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
      </svg>
    ),
  },
]

export default function Platforms() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="relative section-padding bg-charcoal grain-overlay overflow-hidden"
      aria-label="Social media platforms"
    >
      <div className="container-xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label justify-center mb-4"
          >
            <span aria-hidden="true">◆</span>
            <span>Stay Connected</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair font-black text-3xl md:text-4xl lg:text-5xl mb-3"
          >
            Follow The{' '}
            <span className="italic text-gold">Code</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-sans text-muted"
          >
            Daily wealth secrets on all platforms. Pick yours.
          </motion.p>
        </div>

        {/* Platform Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {platforms.map((platform, i) => (
            <motion.a
              key={platform.name}
              href={platform.href}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.1 * i + 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="platform-card group flex flex-col items-center text-center gap-4 relative overflow-hidden"
              aria-label={`Follow on ${platform.name} - ${platform.followers} followers`}
            >
              {/* Hover glow bg */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{
                  background: `radial-gradient(circle at 50% 30%, ${platform.color}08 0%, transparent 70%)`,
                }}
                aria-hidden="true"
              />

              {/* Icon */}
              <div
                className="relative w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  color: platform.color,
                  backgroundColor: `${platform.color}15`,
                  border: `1px solid ${platform.color}30`,
                }}
              >
                {platform.icon}
              </div>

              {/* Name */}
              <div>
                <p className="font-playfair font-bold text-base text-white group-hover:text-gold transition-colors duration-300">
                  {platform.name}
                </p>
                <p className="font-sans text-xs text-muted mt-0.5">
                  {platform.handle}
                </p>
              </div>

              {/* Followers */}
              <p
                className="font-bebas text-3xl leading-none"
                style={{ color: platform.color }}
                aria-label={`${platform.followers} followers`}
              >
                {platform.followers}
              </p>

              {/* Description */}
              <p className="font-sans text-xs text-muted leading-relaxed">
                {platform.description}
              </p>

              {/* Follow link */}
              <div className="flex items-center gap-1 text-gold text-xs font-sans font-semibold mt-auto group-hover:gap-2 transition-all duration-300">
                <span>Follow</span>
                <ArrowUpRight
                  size={12}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                  aria-hidden="true"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
