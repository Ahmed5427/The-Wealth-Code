'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface Stat {
  value: number
  suffix: string
  prefix?: string
  label: string
}

const stats: Stat[] = [
  { value: 50000, suffix: '+', label: 'Students Educated' },
  { value: 200, suffix: '+', label: 'Videos Created' },
  { value: 0, suffix: '', prefix: '$', label: 'To Start' },
  { value: 30, suffix: '+', label: 'Countries Reached' },
]

function CountUp({ target, suffix, prefix }: { target: number; suffix: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!isInView) return
    if (target === 0) {
      setCount(0)
      return
    }

    let start = 0
    const duration = 2000
    const startTime = performance.now()

    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

    const frame = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easeOut(progress)

      start = Math.floor(easedProgress * target)
      setCount(start)

      if (progress < 1) {
        requestAnimationFrame(frame)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(frame)
  }, [isInView, target])

  const formatted =
    target >= 1000 ? (count / 1000).toFixed(count >= 1000 ? 0 : 1) + 'K' : count.toString()

  return (
    <span ref={ref}>
      {prefix}
      {target >= 1000 ? formatted : count}
      {suffix}
    </span>
  )
}

export default function StatsBar() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true })

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative bg-card-bg border-t border-gold/40 py-12 md:py-16 overflow-hidden"
      aria-label="Statistics"
    >
      {/* Subtle gold top glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-8 bg-gold/10 blur-xl"
        aria-hidden="true"
      />

      <div className="container-xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
              className="flex flex-col items-center text-center gap-2 relative group"
            >
              {/* Vertical divider (except last) */}
              {i < stats.length - 1 && (
                <div
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-gold/10 hidden md:block"
                  aria-hidden="true"
                />
              )}

              <p
                className="font-bebas text-5xl md:text-6xl lg:text-7xl text-gold leading-none group-hover:text-shadow-gold transition-all duration-300"
                aria-label={`${stat.prefix || ''}${stat.value}${stat.suffix} ${stat.label}`}
              >
                <CountUp
                  target={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </p>
              <p className="font-sans text-xs md:text-sm text-muted uppercase tracking-widest">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
