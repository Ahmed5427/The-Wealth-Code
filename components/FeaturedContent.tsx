'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Play, Eye, ArrowRight } from 'lucide-react'

const videos = [
  {
    title: '5 Side Hustles That Earned Me $5K Last Month',
    platform: 'TikTok',
    platformColor: '#69C9D0',
    views: '2.4M',
    duration: '0:58',
    gradient: 'from-[#1a1a1a] to-[#0f0f0f]',
  },
  {
    title: 'The Passive Income Blueprint: Zero to $3K/Month',
    platform: 'YouTube',
    platformColor: '#FF0000',
    views: '1.8M',
    duration: '12:47',
    gradient: 'from-[#1a1a1a] to-[#0d0d0d]',
  },
  {
    title: 'Stop Saving. Start Investing. Here\'s Why.',
    platform: 'Instagram',
    platformColor: '#E1306C',
    views: '980K',
    duration: '1:00',
    gradient: 'from-[#181818] to-[#0a0a0a]',
  },
  {
    title: 'The $0 Business Model Nobody Talks About',
    platform: 'TikTok',
    platformColor: '#69C9D0',
    views: '3.1M',
    duration: '0:45',
    gradient: 'from-[#161616] to-[#0e0e0e]',
  },
]

function PlatformIcon({ platform, color }: { platform: string; color: string }) {
  if (platform === 'TikTok') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill={color} aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.81a8.18 8.18 0 004.79 1.54V6.88a4.85 4.85 0 01-1.02-.19z" />
      </svg>
    )
  }
  if (platform === 'YouTube') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill={color} aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    )
  }
  // Instagram
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

export default function FeaturedContent() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="content"
      ref={ref}
      className="relative section-padding bg-black grain-overlay overflow-hidden"
      aria-label="Featured content"
    >
      <div className="container-xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="section-label mb-3"
            >
              <span aria-hidden="true">◆</span>
              <span>Fresh Content</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-playfair font-black text-3xl md:text-4xl lg:text-5xl"
            >
              Latest From The <span className="italic text-gold">Code</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-sans text-muted mt-2"
            >
              New wealth secrets dropped daily across all platforms.
            </motion.p>
          </div>
        </div>

        {/* Horizontal Scroll Row */}
        <div className="overflow-x-auto hide-scrollbar -mx-4 px-4 md:-mx-8 md:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex gap-5 pb-4"
            style={{ width: 'max-content' }}
          >
            {videos.map((video, i) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i + 0.35 }}
                className="group flex-shrink-0 w-52 md:w-60"
              >
                {/* Thumbnail — 9:16 aspect */}
                <div
                  className={`relative bg-gradient-to-b ${video.gradient} rounded-xl overflow-hidden border border-white/5 group-hover:border-gold/30 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-gold`}
                  style={{ aspectRatio: '9/16' }}
                >
                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center backdrop-blur-sm group-hover:bg-gold/40 group-hover:scale-110 transition-all duration-300">
                      <Play size={20} className="text-gold ml-1" fill="#D4AF37" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Duration badge */}
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm rounded px-2 py-0.5">
                    <span className="font-sans text-xs text-white">{video.duration}</span>
                  </div>

                  {/* Platform badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/70 backdrop-blur-sm rounded-full px-2.5 py-1">
                    <PlatformIcon platform={video.platform} color={video.platformColor} />
                    <span className="font-sans text-xs text-white">{video.platform}</span>
                  </div>

                  {/* Decorative scan lines */}
                  <div
                    className="absolute inset-0 opacity-5"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(212,175,55,0.5) 2px, rgba(212,175,55,0.5) 3px)',
                    }}
                    aria-hidden="true"
                  />
                </div>

                {/* Video Info */}
                <div className="mt-3 px-1">
                  <p className="font-sans text-sm text-white font-medium leading-snug line-clamp-2 group-hover:text-gold transition-colors duration-200">
                    {video.title}
                  </p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <Eye size={12} className="text-muted" aria-hidden="true" />
                    <span className="font-sans text-xs text-muted">
                      {video.views} views
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* See All Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="flex-shrink-0 w-52 md:w-60"
            >
              <a
                href="#"
                className="group flex flex-col items-center justify-center h-full rounded-xl border border-gold/20 hover:border-gold/50 bg-gold/5 hover:bg-gold/10 transition-all duration-300 gap-4 p-6 hover:-translate-y-2"
                style={{ minHeight: '14rem' }}
                aria-label="See all content"
              >
                <div className="w-14 h-14 rounded-full border border-gold/40 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                  <ArrowRight size={20} className="text-gold group-hover:translate-x-1 transition-transform duration-300" aria-hidden="true" />
                </div>
                <p className="font-playfair font-bold text-gold text-center text-sm leading-snug">
                  See All Content →
                </p>
                <p className="font-sans text-xs text-muted text-center">
                  Follow us across all platforms
                </p>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
