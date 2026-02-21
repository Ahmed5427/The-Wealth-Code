'use client'

import { Lock } from 'lucide-react'

const links = {
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Content', href: '#content' },
    { label: 'The Guide', href: '#guide' },
    { label: 'About', href: '#about' },
  ],
  resources: [
    { label: 'Free Guide', href: '#guide' },
    { label: 'Newsletter', href: '#newsletter' },
    { label: 'All Platforms', href: '#platforms' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Disclaimer', href: '#' },
  ],
}

export default function Footer() {
  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      const target = document.querySelector(href)
      if (target) target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer
      className="relative bg-black border-t border-gold/30 overflow-hidden"
      aria-label="Site footer"
    >
      {/* Top gold glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-10 bg-gold/5 blur-2xl"
        aria-hidden="true"
      />

      {/* Main Footer Content */}
      <div className="container-xl mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-5 lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('#home')
              }}
              className="flex items-center gap-2 group w-fit"
              aria-label="The Wealth Code - Home"
            >
              <Lock
                size={16}
                className="text-gold flex-shrink-0 group-hover:rotate-12 transition-transform duration-300"
                aria-hidden="true"
              />
              <span className="font-playfair font-bold text-sm tracking-[0.12em] text-white">
                THE WEALTH CODE
              </span>
            </a>

            <p className="font-sans text-sm text-muted leading-relaxed max-w-xs">
              The Money Secrets They Never Taught You.
            </p>

            <p className="font-sans text-xs text-muted/70">
              Cracking the code on money since 2025.
            </p>

            {/* Social Icons Row */}
            <div className="flex items-center gap-3" aria-label="Social media links">
              {[
                {
                  href: '#',
                  label: 'TikTok',
                  path: 'M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.81a8.18 8.18 0 004.79 1.54V6.88a4.85 4.85 0 01-1.02-.19z',
                },
                {
                  href: '#',
                  label: 'Instagram',
                  path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
                },
                {
                  href: '#',
                  label: 'YouTube',
                  path: 'M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={`Follow on ${social.label}`}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-gold hover:border-gold/30 hover:bg-gold/10 transition-all duration-300"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Navigation */}
          <nav aria-label="Navigation links">
            <p className="font-playfair font-bold text-white text-sm mb-5 uppercase tracking-wider">
              Navigate
            </p>
            <ul className="flex flex-col gap-3">
              {links.navigation.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.href)
                    }}
                    className="font-sans text-sm text-muted hover:text-gold transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-gold transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3 — Resources */}
          <nav aria-label="Resource links">
            <p className="font-playfair font-bold text-white text-sm mb-5 uppercase tracking-wider">
              Resources
            </p>
            <ul className="flex flex-col gap-3">
              {links.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.href)
                    }}
                    className="font-sans text-sm text-muted hover:text-gold transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-gold transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 4 — Legal */}
          <nav aria-label="Legal links">
            <p className="font-playfair font-bold text-white text-sm mb-5 uppercase tracking-wider">
              Legal
            </p>
            <ul className="flex flex-col gap-3">
              {links.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-muted hover:text-gold transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-gold transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="container-xl mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-muted text-center md:text-left">
            © 2025 The Wealth Code ·{' '}
            <span className="text-white/50">thewealthcode.online</span>
          </p>
          <p className="font-sans text-xs text-muted/60 text-center max-w-lg leading-relaxed">
            ⚠️ Disclaimer: This is financial education content only, not
            licensed financial advice. Always consult a qualified financial
            advisor before making investment decisions.
          </p>
        </div>
      </div>
    </footer>
  )
}
