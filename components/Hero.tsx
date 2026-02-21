'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { TrendingUp, DollarSign, ArrowDown } from 'lucide-react'

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const setSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    setSize()

    const particles: Particle[] = []
    const count = Math.min(100, Math.floor((window.innerWidth * window.innerHeight) / 12000))

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 0.3,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.6 + 0.1,
      })
    }

    let animId: number
    let frameCount = 0

    const animate = () => {
      animId = requestAnimationFrame(animate)
      frameCount++
      if (frameCount % 2 !== 0) return // throttle to ~30fps

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw connecting lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(212, 175, 55, ${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      particles.forEach((p) => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`
        ctx.fill()

        p.x += p.speedX
        p.y += p.speedY

        if (p.x < -5) p.x = canvas.width + 5
        if (p.x > canvas.width + 5) p.x = -5
        if (p.y < -5) p.y = canvas.height + 5
        if (p.y > canvas.height + 5) p.y = -5
      })
    }

    animate()

    const handleResize = () => setSize()
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-70"
      aria-hidden="true"
    />
  )
}

function WealthDashboardCard() {
  const [score, setScore] = useState(0)
  const [income, setIncome] = useState(0)

  useEffect(() => {
    const scoreTimer = setTimeout(() => {
      let s = 0
      const interval = setInterval(() => {
        s += 3
        setScore(s)
        if (s >= 847) clearInterval(interval)
      }, 20)
    }, 800)

    const incomeTimer = setTimeout(() => {
      let i = 0
      const interval = setInterval(() => {
        i += 47
        setIncome(i)
        if (i >= 4720) clearInterval(interval)
      }, 20)
    }, 1000)

    return () => {
      clearTimeout(scoreTimer)
      clearTimeout(incomeTimer)
    }
  }, [])

  const chartBars = [40, 65, 45, 80, 70, 90, 85]

  return (
    <motion.div
      animate={{ y: [0, -16, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-full max-w-[340px] mx-auto"
      aria-label="Wealth dashboard preview"
    >
      {/* Glow effect behind card */}
      <div className="absolute inset-0 bg-gold/10 blur-3xl rounded-3xl transform scale-110" aria-hidden="true" />

      <div className="relative glass-card rounded-2xl p-6 border border-gold/20">
        {/* Card Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-muted text-xs font-sans uppercase tracking-widest mb-1">
              Wealth Score
            </p>
            <p className="font-bebas text-5xl text-gold leading-none">
              {score.toLocaleString()}
            </p>
          </div>
          <div className="w-12 h-12 rounded-full border-2 border-gold/50 flex items-center justify-center bg-gold/10">
            <TrendingUp size={20} className="text-gold" />
          </div>
        </div>

        {/* Mini Bar Chart */}
        <div className="flex items-end gap-1.5 h-12 mb-5" aria-hidden="true">
          {chartBars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.8, delay: i * 0.1 + 0.5, ease: 'easeOut' }}
              className="flex-1 rounded-sm"
              style={{
                backgroundColor:
                  i === chartBars.length - 1
                    ? '#D4AF37'
                    : `rgba(212,175,55,${0.2 + i * 0.1})`,
              }}
            />
          ))}
        </div>

        {/* Divider */}
        <div className="gold-divider mb-4" aria-hidden="true" />

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-muted text-xs uppercase tracking-widest mb-1">
              Monthly Income
            </p>
            <div className="flex items-center gap-1">
              <DollarSign size={14} className="text-gold" />
              <p className="font-bebas text-xl text-white leading-none">
                {income.toLocaleString()}
              </p>
            </div>
          </div>
          <div>
            <p className="text-muted text-xs uppercase tracking-widest mb-1">
              Growth
            </p>
            <p className="font-bebas text-xl text-green-400 leading-none">
              +127%
            </p>
          </div>
        </div>

        {/* Status indicator */}
        <div className="mt-4 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
          <p className="text-xs text-muted">Streams active · 3 sources</p>
        </div>
      </div>
    </motion.div>
  )
}

const headlineWords = ['Crack', 'The', 'Code', 'To', 'Financial', 'Freedom.']

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const yParallax = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  const handleScrollDown = () => {
    const statsSection = document.querySelector('#stats')
    if (statsSection) statsSection.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-black grain-overlay"
      aria-label="Hero section"
    >
      {/* Particle Background */}
      <ParticleCanvas />

      {/* Ambient glow corners */}
      <div
        className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/3 w-64 h-64 bg-gold/3 rounded-full blur-[80px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Content */}
      <motion.div
        style={{ y: yParallax }}
        className="relative z-10 container-xl mx-auto px-4 md:px-8 pt-24 pb-16 md:pt-32 md:pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Content — 3/5 */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="section-label"
              aria-label="Financial Education Reimagined"
            >
              <span aria-hidden="true">◆</span>
              <span>Financial Education Reimagined</span>
            </motion.div>

            {/* Headline */}
            <h1 className="font-playfair font-black leading-[1.05] text-4xl sm:text-5xl md:text-6xl xl:text-7xl">
              {headlineWords.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 * i + 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block mr-3 md:mr-4 ${
                    word === 'Code'
                      ? 'italic text-gold'
                      : word === 'Freedom.'
                      ? 'text-white'
                      : 'text-white'
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="font-sans text-base md:text-lg text-muted max-w-xl leading-relaxed"
            >
              The money secrets schools ignored. Side hustles, passive income,
              and wealth strategies delivered daily —{' '}
              <span className="text-white font-medium">for free.</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#guide"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .querySelector('#guide')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-gold animate-pulse-gold text-sm md:text-base px-8"
                aria-label="Get The Free Guide"
              >
                Get The Free Guide →
              </a>
              <a
                href="#content"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .querySelector('#content')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-gold-outline text-sm md:text-base px-8"
                aria-label="Watch content"
              >
                Watch Content ↓
              </a>
            </motion.div>

            {/* Social Proof Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="flex items-center gap-4 pt-2"
            >
              {/* Avatar stack */}
              <div className="flex -space-x-2" aria-hidden="true">
                {['D4AF37', 'B8971F', 'E8C84A', 'C9A227'].map((color, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-black flex items-center justify-center text-xs font-bold text-black"
                    style={{ backgroundColor: `#${color}` }}
                  >
                    {['O', 'S', 'J', 'Y'][i]}
                  </div>
                ))}
              </div>
              <p className="font-sans text-sm text-muted">
                Join{' '}
                <span className="text-white font-semibold">50,000+</span>{' '}
                students cracking the code
              </p>
            </motion.div>
          </div>

          {/* Right Content — 2/5 */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 flex justify-center lg:justify-end"
          >
            <WealthDashboardCard />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-muted text-xs font-sans tracking-widest uppercase">
          Scroll
        </span>
        <button
          onClick={handleScrollDown}
          className="w-8 h-8 flex items-center justify-center text-gold animate-bounce-scroll"
          aria-label="Scroll down"
        >
          <ArrowDown size={20} />
        </button>
      </motion.div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </section>
  )
}
