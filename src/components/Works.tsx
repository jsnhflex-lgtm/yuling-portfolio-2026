'use client'
import { useRef, useState, useCallback } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import useEmblaCarousel from 'embla-carousel-react'
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures'
import { useLang } from '@/context/LanguageContext'
import { content } from '@/lib/content'

// ─── Horizontal scroll strip (embla) ─────────────────────────────────────────
function HorizontalStrip({
  images,
  onOpen,
}: {
  images: string[]
  onOpen: (src: string) => void
}) {
  const [emblaRef] = useEmblaCarousel(
    { align: 'start', dragFree: true, containScroll: 'trimSnaps' },
    [WheelGesturesPlugin()],
  )

  const heights = ['h-[420px]', 'h-[320px]', 'h-[480px]', 'h-[360px]', 'h-[440px]', 'h-[300px]', 'h-[460px]']
  const aspectRatios = ['3/4', '2/3', '4/5']

  return (
    <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing">
      <div className="flex gap-3">
        {images.map((src, i) => (
          <div
            key={src}
            className={`relative shrink-0 overflow-hidden group ${heights[i % heights.length]}`}
            style={{ aspectRatio: aspectRatios[i % 3] }}
            onClick={() => onOpen(src)}
            data-cursor
          >
            <Image
              src={src}
              alt={`Featured ${i + 1}`}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="400px"
            />
            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/25 transition-all duration-500" />
            <span className="absolute bottom-4 left-4 font-fraunces text-cream text-sm tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Masonry grid — CSS columns (SSR-stable) + per-item whileInView ──────────
function MasonryGrid({
  images,
  onOpen,
  offset,
}: {
  images: string[]
  onOpen: (globalIndex: number) => void
  offset: number
}) {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    // CSS columns: stable between SSR and client, no hydration mismatch
    <div className="columns-1 md:columns-2 lg:columns-3 gap-3">
      {images.map((src, i) => {
        const isHovered = hovered === i
        const isDimmed = hovered !== null && !isHovered

        return (
          // motion.div: entrance animation per item
          <motion.div
            key={src}
            className="break-inside-avoid mb-3 relative cursor-pointer"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              delay: Math.min(i * 0.05, 0.45),
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onOpen(offset + i)}
            data-cursor
          >
            {/* Inner div: hover scale + dim (separate from FM opacity) */}
            <div
              className="overflow-hidden"
              style={{
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                filter: isDimmed ? 'saturate(50%) brightness(0.85)' : 'none',
                opacity: isDimmed ? 0.4 : 1,
                transition: 'transform 0.6s ease-out, filter 0.6s ease-out, opacity 0.6s ease-out',
              }}
            >
              <Image
                src={src}
                alt={`Work ${offset + i + 1}`}
                width={800}
                height={600}
                className="w-full h-auto object-cover block"
                loading="lazy"
              />
            </div>
            {/* Number overlay — outside overflow-hidden so it's not clipped */}
            <span
              className="absolute top-3 left-3 font-fraunces text-cream text-xs tracking-widest pointer-events-none"
              style={{
                textShadow: '0 1px 4px rgba(0,0,0,0.6)',
                opacity: isHovered ? 1 : 0,
                transform: isHovered ? 'translateY(0)' : 'translateY(-4px)',
                transition: 'opacity 0.3s, transform 0.3s',
              }}
            >
              {String(offset + i + 1).padStart(2, '0')}
            </span>
          </motion.div>
        )
      })}
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function Works() {
  const { lang } = useLang()
  const c = content.works
  const [lightboxIndex, setLightboxIndex] = useState(-1)
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-80px' })

  const slides = c.images.map(src => ({ src }))

  const openByIndex = useCallback((i: number) => setLightboxIndex(i), [])
  const openBySrc = useCallback(
    (src: string) => {
      const i = c.images.indexOf(src)
      if (i >= 0) setLightboxIndex(i)
    },
    [c.images],
  )

  return (
    <section
      id="works"
      ref={ref as React.RefObject<HTMLElement>}
      className="px-8 md:px-16 py-28 border-t border-border"
    >
      <motion.p
        className="text-accent text-sm tracking-[0.3em] mb-8"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        custom={0}
        variants={fadeUp}
      >
        {c.sectionLabel[lang]}
      </motion.p>

      {/* ── Layer 1: Horizontal featured strip ── */}
      <motion.div
        className="mb-16"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        custom={1}
        variants={fadeUp}
      >
        <p className="text-xs tracking-[0.3em] text-muted uppercase mb-5">
          {lang === 'zh' ? '精选' : 'Featured'}
        </p>
        <HorizontalStrip images={c.featured} onOpen={openBySrc} />
        <p className="text-[10px] text-muted/50 tracking-widest mt-3 text-right">
          {lang === 'zh' ? '← 滚动浏览 →' : '← scroll to explore →'}
        </p>
      </motion.div>

      {/* ── Divider ── */}
      <div className="flex items-center gap-6 mb-12">
        <div className="h-px flex-1 bg-border" />
        <span className="text-[10px] tracking-[0.4em] text-muted uppercase">
          {lang === 'zh' ? '全部作品' : 'All Works'}
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* ── Layer 2: Full masonry (all 21) ── */}
      <MasonryGrid images={c.images} onOpen={openByIndex} offset={0} />

      {/* ── Project link cards ── */}
      <div className="grid md:grid-cols-2 gap-6 mt-16">
        {c.projects.map((proj, i) => (
          <motion.a
            key={proj.url}
            href={proj.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-border p-8 flex justify-between items-end hover:border-ink transition-colors duration-300"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={i + 4}
            variants={fadeUp}
          >
            <div>
              <h3 className="font-fraunces text-xl text-ink mb-2">
                {lang === 'zh' ? proj.titleZh : proj.titleEn}
              </h3>
              <p className="text-muted text-sm">{lang === 'zh' ? proj.descZh : proj.descEn}</p>
            </div>
            <span className="text-2xl text-muted group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
              ↗
            </span>
          </motion.a>
        ))}
      </div>

      {/* ── Lightbox ── */}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={slides}
        styles={{ container: { backgroundColor: 'rgba(30,40,32,0.96)' } }}
      />
    </section>
  )
}
