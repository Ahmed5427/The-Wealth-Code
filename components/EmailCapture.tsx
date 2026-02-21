'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, ArrowRight, Lock } from 'lucide-react'

export default function EmailCapture() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) return
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <section
      id="newsletter"
      ref={ref}
      className="relative section-padding overflow-hidden"
      aria-label="Newsletter signup"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 70%), #0A0A0A',
      }}
    >
      {/* Edge glows */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-xl mx-auto relative z-10">
        <div className="max-w-2xl mx-auto text-center flex flex-col gap-8">
          {/* Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
            aria-hidden="true"
          >
            <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center">
              <Mail size={28} className="text-gold" />
            </div>
          </motion.div>

          {/* Headline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="section-label justify-center mb-4"
            >
              <span aria-hidden="true">◆</span>
              <span>Free Newsletter</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-playfair font-black text-3xl md:text-4xl lg:text-5xl mb-4"
            >
              Get The Weekly{' '}
              <span className="italic text-gold">Wealth Code</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="font-sans text-muted text-base md:text-lg leading-relaxed"
            >
              Every week: 1 strategy, 1 tool, 1 mindset shift.{' '}
              <span className="text-white">Straight to your inbox.</span>{' '}
              Free forever.
            </motion.p>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                noValidate
                aria-label="Newsletter signup form"
              >
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    aria-label="Email address"
                    aria-required="true"
                    className="w-full px-5 py-3.5 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-muted font-sans text-sm focus:outline-none focus:border-gold/50 focus:bg-white/8 transition-all duration-300 min-h-[48px]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  aria-label="Subscribe to newsletter"
                  className="btn-gold flex-shrink-0 gap-2 disabled:opacity-70 disabled:pointer-events-none"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="animate-spin w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="3"
                          className="opacity-25"
                        />
                        <path
                          d="M4 12a8 8 0 018-8"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                      Joining...
                    </span>
                  ) : (
                    <>
                      Subscribe <ArrowRight size={16} aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 py-4"
              >
                <div className="w-14 h-14 rounded-full bg-green-400/10 border border-green-400/30 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    <svg
                      className="w-6 h-6 text-green-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>
                </div>
                <p className="font-playfair font-bold text-xl text-white">
                  You&rsquo;re in! 🎉
                </p>
                <p className="font-sans text-sm text-muted">
                  Check your inbox for your first wealth secret.
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Trust note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="flex flex-wrap justify-center items-center gap-4 text-muted"
            aria-label="Privacy and trust information"
          >
            <div className="flex items-center gap-1.5">
              <Lock size={12} className="text-gold" aria-hidden="true" />
              <span className="font-sans text-xs">No spam. Ever.</span>
            </div>
            <span className="text-gold/40 hidden sm:block" aria-hidden="true">
              ·
            </span>
            <span className="font-sans text-xs">Unsubscribe anytime</span>
            <span className="text-gold/40 hidden sm:block" aria-hidden="true">
              ·
            </span>
            <span className="font-sans text-xs">
              Join <span className="text-white">50,000+</span> readers
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
