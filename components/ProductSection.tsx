'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, Lock, Download, Shield } from 'lucide-react'

const features = [
  'The 5 income streams that actually work in 2025',
  'Step-by-step side hustle launch plan (day-by-day)',
  'The exact tools we use — all free to start',
  'How to make your first affiliate commission this week',
  'The mindset framework of self-made earners',
]

function EbookMockup() {
  return (
    <div className="relative flex items-center justify-center" aria-label="Wealth Starter Guide ebook preview">
      {/* Glow behind book */}
      <div
        className="absolute inset-0 bg-gold/15 blur-3xl rounded-full scale-75"
        aria-hidden="true"
      />

      {/* Book container - perspective tilt */}
      <div
        className="relative"
        style={{
          transform: 'perspective(800px) rotateY(-12deg) rotateX(3deg)',
          filter: 'drop-shadow(0 40px 60px rgba(0,0,0,0.8)) drop-shadow(0 0 40px rgba(212,175,55,0.2))',
        }}
        aria-hidden="true"
      >
        {/* Book cover */}
        <div
          className="relative w-52 md:w-64 rounded-r-lg overflow-hidden"
          style={{ aspectRatio: '3/4' }}
        >
          {/* Cover background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1400] via-[#0a0a0a] to-[#0d0c00]" />

          {/* Gold diagonal stripe */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(135deg, transparent 40%, rgba(212,175,55,0.4) 50%, transparent 60%)',
            }}
          />

          {/* Padlock icon */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2">
            <div className="w-14 h-14 rounded-full border-2 border-gold/60 flex items-center justify-center bg-gold/10">
              <Lock size={24} className="text-gold" />
            </div>
          </div>

          {/* Title */}
          <div className="absolute inset-x-4 top-28 text-center">
            <p className="font-sans text-xs text-gold uppercase tracking-[0.25em] mb-2">
              The Wealth Code
            </p>
            <p className="font-playfair font-black text-white text-xl leading-tight">
              The Wealth Starter Guide
            </p>
            <div className="h-px bg-gold/40 my-3 mx-4" />
            <p className="font-sans text-muted text-xs leading-relaxed px-2">
              From $0 to your first $1,000 online
            </p>
          </div>

          {/* Bottom badge */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <div className="border border-gold/30 rounded-full px-3 py-1 bg-gold/5">
              <p className="font-sans text-xs text-gold">2025 Edition</p>
            </div>
          </div>

          {/* Cover border */}
          <div className="absolute inset-0 border border-gold/20 rounded-r-lg pointer-events-none" />
        </div>

        {/* Book spine */}
        <div
          className="absolute left-0 top-0 bottom-0 w-5 rounded-l-sm"
          style={{
            background: 'linear-gradient(180deg, #D4AF37 0%, #B8971F 50%, #D4AF37 100%)',
            transform: 'translateX(-100%) scaleX(1)',
            transformOrigin: 'right',
          }}
        >
          <div
            className="h-full flex items-center justify-center"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            <span
              className="font-playfair font-bold text-black text-xs tracking-widest"
              style={{ fontSize: '9px' }}
            >
              THE WEALTH CODE
            </span>
          </div>
        </div>

        {/* Book bottom shadow/thickness */}
        <div
          className="absolute bottom-0 left-5 right-0 h-2 bg-gradient-to-r from-[#2a2000] to-[#1a1400] rounded-b"
          style={{ transform: 'translateY(100%) skewX(-2deg)' }}
        />
      </div>

      {/* Reflection */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-gold/10 blur-2xl"
        aria-hidden="true"
      />
    </div>
  )
}

export default function ProductSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 })
  const btnRef = useRef<HTMLAnchorElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = btnRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25
    setBtnPos({ x, y })
  }

  const handleMouseLeave = () => setBtnPos({ x: 0, y: 0 })

  return (
    <section
      id="guide"
      ref={ref}
      className="relative section-padding bg-black overflow-hidden grain-overlay"
      aria-label="The Wealth Starter Guide product"
    >
      {/* Diagonal gold gradient stripe */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(135deg, transparent 0%, rgba(212,175,55,0.03) 30%, rgba(212,175,55,0.06) 50%, rgba(212,175,55,0.03) 70%, transparent 100%)',
        }}
      />

      <div className="container-xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Ebook Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center py-12"
          >
            <EbookMockup />
          </motion.div>

          {/* Right — Product Info */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="section-label"
            >
              <span aria-hidden="true">◆</span>
              <span>Digital Product</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-playfair font-black text-3xl md:text-4xl lg:text-5xl leading-tight"
            >
              The Wealth{' '}
              <span className="italic text-gold">Starter</span> Guide
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-sans text-muted text-base md:text-lg leading-relaxed"
            >
              Everything you need to go from $0 to your first $1,000 online.
              No fluff, no filler — just the roadmap.
            </motion.p>

            {/* Features List */}
            <motion.ul
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col gap-3"
              aria-label="What's inside the guide"
            >
              {features.map((f, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.35 + i * 0.07 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center mt-0.5">
                    <Check size={10} className="text-gold" aria-hidden="true" />
                  </div>
                  <span className="font-sans text-sm md:text-base text-white/90">
                    {f}
                  </span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Price */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex items-baseline gap-4"
            >
              <span className="font-bebas text-5xl text-gold leading-none">
                $17
              </span>
              <span className="font-sans text-muted text-lg line-through decoration-red-400/70 decoration-2">
                $47
              </span>
              <span className="font-sans text-xs text-green-400 bg-green-400/10 border border-green-400/20 rounded-full px-3 py-1">
                64% OFF
              </span>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <motion.a
                ref={btnRef}
                href="#"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                animate={{ x: btnPos.x, y: btnPos.y }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="btn-gold animate-pulse-gold text-base md:text-lg px-10 inline-flex"
                aria-label="Get Instant Access to the Wealth Starter Guide for $17"
              >
                Get Instant Access →
              </motion.a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="flex flex-wrap items-center gap-4 text-muted"
            >
              <div className="flex items-center gap-1.5">
                <Lock size={13} className="text-gold" aria-hidden="true" />
                <span className="font-sans text-xs">Secure checkout</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Download size={13} className="text-gold" aria-hidden="true" />
                <span className="font-sans text-xs">Instant download</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield size={13} className="text-gold" aria-hidden="true" />
                <span className="font-sans text-xs">30-day guarantee</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
