'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { content } from '@/lib/content'

// ─── SplitText: letters slide in from below ───────────────────────────────────
function SplitText({
  text,
  delay = 0,
  stagger = 0.05,
}: {
  text: string
  delay?: number
  stagger?: number
}) {
  return (
    <span aria-label={text} className="inline-flex flex-wrap">
      {text.split('').map((char, i) => (
        <span key={i} className="overflow-hidden inline-block">
          <motion.span
            className="inline-block"
            initial={{ y: '105%' }}
            animate={{ y: '0%' }}
            transition={{ delay: delay + i * stagger, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            {char === ' ' ? ' ' : char}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

// ─── Ticker ───────────────────────────────────────────────────────────────────
const TICKER_TEXT = 'PRODUCT OPERATIONS · MARKETING · AIGC · CONTENT · GROWTH · '

function Ticker() {
  return (
    <div className="overflow-hidden whitespace-nowrap border-t border-b border-border/50 py-4">
      <div className="inline-flex animate-marquee">
        {[0, 1, 2, 3].map(n => (
          <span key={n} className="font-fraunces text-3xl md:text-4xl text-accent/70 tracking-[0.2em] uppercase">
            {TICKER_TEXT}
          </span>
        ))}
      </div>
    </div>
  )
}

// ─── Main Hero ────────────────────────────────────────────────────────────────
export default function Hero() {
  const { lang } = useLang()
  const c = content.hero
  const bgRef = useRef<HTMLDivElement>(null)

  // Mouse parallax on background image (±15px, smooth lerp via RAF)
  useEffect(() => {
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let rafId: number

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * -30
      targetY = (e.clientY / window.innerHeight - 0.5) * -30
    }

    const tick = () => {
      currentX += (targetX - currentX) * 0.05
      currentY += (targetY - currentY) * 0.05
      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(1.07)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove)
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* ── Background image — parallax ── */}
      <div
        ref={bgRef}
        className="absolute will-change-transform"
        style={{ inset: '-20px', transform: 'translate3d(0,0,0) scale(1.07)' }}
      >
        <Image
          src="/works/work-12.jpg"
          alt="Wang Yuling"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* ── Gradient overlay: top heavy, bottom light ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(240,235,224,0.88) 0%, rgba(240,235,224,0.55) 50%, rgba(240,235,224,0.35) 100%)',
        }}
      />

      {/* ── Foreground content ── */}
      <motion.div
        className="relative z-10 flex-1 flex flex-col px-8 md:px-16 pt-28 pb-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        {/* Micro label */}
        <motion.p
          className="text-[10px] tracking-[0.4em] text-ink uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          WYL · 2026 · CHONGQING
        </motion.p>

        {/* Main title block — center vertically */}
        <div className="flex-1 flex flex-col justify-center py-12">
          <h1 className="font-fraunces leading-[0.88] tracking-tight text-ink" style={{ fontSize: 'clamp(60px, 9vw, 160px)' }}>
            <SplitText text="Wang" delay={0.55} stagger={0.06} />
            <br />
            <SplitText text="Yuling" delay={0.85} stagger={0.06} />
          </h1>

          {/* Chinese name */}
          <motion.h2
            className="font-noto_serif text-ink/50 mt-3 tracking-widest"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.7 }}
          >
            {c.nameZh}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="text-ink/70 mt-5 tracking-wide font-light"
            style={{ fontSize: 'clamp(1rem, 1.4vw, 1.25rem)' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.65, duration: 0.7 }}
          >
            {lang === 'zh' ? c.subtitleZh : c.subtitleEn}
          </motion.p>

          {/* Tagline */}
          <motion.p
            className="text-muted text-sm mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.85, duration: 0.7 }}
          >
            {lang === 'zh' ? c.taglineZh : c.taglineEn}
          </motion.p>
        </div>

        {/* Scroll hint — bottom right */}
        <motion.div
          className="self-end pb-8 flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3, duration: 0.8 }}
        >
          <motion.div
            className="w-6 h-px bg-ink/40"
            animate={{ scaleX: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
          <span className="font-fraunces text-[10px] tracking-[0.3em] text-ink/60 uppercase">
            Scroll to Explore
          </span>
          <span className="text-ink/60 text-sm">↓</span>
        </motion.div>
      </motion.div>

      {/* ── Ticker at bottom ── */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1, duration: 1 }}
      >
        <Ticker />
      </motion.div>
    </section>
  )
}
