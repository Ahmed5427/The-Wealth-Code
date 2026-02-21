'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, X, Menu } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Content', href: '#content' },
  { label: 'The Guide', href: '#guide' },
  { label: 'About', href: '#about' },
  { label: 'Join Free', href: '#newsletter' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const logoLetters = 'THE WEALTH CODE'.split('')

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/90 backdrop-blur-xl border-b border-gold/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container-xl px-4 md:px-8 mx-auto">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('#home')
              }}
              className="flex items-center gap-2 group"
              aria-label="The Wealth Code - Home"
            >
              <Lock
                size={18}
                className="text-gold flex-shrink-0 group-hover:rotate-12 transition-transform duration-300"
                aria-hidden="true"
              />
              <div className="flex overflow-hidden">
                {logoLetters.map((letter, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.05 * i + 0.3,
                      ease: 'easeOut',
                    }}
                    className={`font-playfair font-bold text-sm md:text-base tracking-[0.12em] ${
                      letter === ' ' ? 'mr-1' : ''
                    } text-white`}
                  >
                    {letter === ' ' ? '\u00A0' : letter}
                  </motion.span>
                ))}
              </div>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Site links">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  className="font-sans text-sm text-muted hover:text-white transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="#guide"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick('#guide')
                }}
                className="btn-gold text-sm"
                aria-label="Get The Guide"
              >
                Get The Guide →
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden p-2 text-white hover:text-gold transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/98 backdrop-blur-xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {/* Decorative gold lines */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="absolute top-20 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent origin-left"
            />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: 'easeInOut' }}
              className="absolute bottom-20 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent origin-left"
            />

            {/* Close Button */}
            <div className="flex justify-between items-center px-6 py-5">
              <div className="flex items-center gap-2">
                <Lock size={18} className="text-gold" />
                <span className="font-playfair font-bold text-sm tracking-[0.12em]">
                  THE WEALTH CODE
                </span>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 text-muted hover:text-gold transition-colors"
                aria-label="Close navigation menu"
              >
                <X size={24} />
              </button>
            </div>

            {/* Nav Links */}
            <div className="flex flex-col items-center justify-center flex-1 gap-8 px-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: 0.05 * i + 0.15 }}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  className="font-playfair text-3xl md:text-4xl font-bold text-white hover:text-gold transition-colors duration-200"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#guide"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick('#guide')
                }}
                className="btn-gold mt-4 text-base px-8"
                aria-label="Get The Guide"
              >
                Get The Guide →
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
