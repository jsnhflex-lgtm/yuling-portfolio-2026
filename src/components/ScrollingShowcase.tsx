'use client'
import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, useScroll, AnimatePresence } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'

// ─── Frame data ───────────────────────────────────────────────────────────────
const FRAMES = [
  {
    key: 'VISION',
    bg: 'VISION',
    mainImg: '/works/work-12.jpg',
    subImg: '/works/work-19.jpg',
    titleEn: 'VISION',
    titleZh: '视野',
    bodyEn:
      'From AIGC workflows to brand campaigns, I see content as a system of perception — every image is a perspective.',
    bodyZh:
      '从 AIGC 工作流到品牌商单，我把内容视作一种感知系统——每一张图都是一种视角。',
  },
  {
    key: 'CRAFT',
    bg: 'CRAFT',
    mainImg: '/works/work-17.jpg',
    subImg: '/works/work-08.jpg',
    titleEn: 'CRAFT',
    titleZh: '工艺',
    bodyEn:
      'Midjourney, ComfyUI, prompt engineering — tools are instruments. The craft is knowing which note to play.',
    bodyZh:
      'Midjourney、ComfyUI、Prompt 工程——工具只是乐器。手艺，是知道该奏哪个音。',
  },
  {
    key: 'MOTION',
    bg: 'MOTION',
    mainVideo: '/hero-video.mp4',
    subImg: '/works/work-15.jpg',
    titleEn: 'MOTION',
    titleZh: '动态',
    bodyEn: 'Static frames tell a story. Motion tells a feeling.',
    bodyZh: '静止的画面在讲故事。动态的画面在传递感受。',
  },
  {
    key: 'CULTURE',
    bg: 'CULTURE',
    mainImg: '/works/work-16.jpg',
    subImg: '/works/work-20.jpg',
    titleEn: 'CULTURE',
    titleZh: '文化',
    bodyEn:
      "I'm drawn to stories that live in the texture of culture — folk, festival, region, ritual.",
    bodyZh: '我热爱栖息在文化肌理中的故事——民俗、节庆、地域、仪轨。',
  },
  {
    key: 'STORY',
    bg: 'STORY',
    mainImg: '/works/work-21.jpg',
    subImg: '/works/work-14.jpg',
    titleEn: 'STORY',
    titleZh: '故事',
    bodyEn:
      "Behind every campaign there's a person, a place, a moment. Operations is storytelling at scale.",
    bodyZh:
      '每一次品牌商单背后，都有人、有地点、有时刻。运营，是把故事放大的艺术。',
  },
]

// ─── SplitText for title ─────────────────────────────────────────────────────
function SplitTitle({ text, animKey }: { text: string; animKey: string }) {
  return (
    <span aria-label={text} className="inline-flex flex-wrap">
      {text.split('').map((char, i) => (
        <span key={`${animKey}-${i}`} className="overflow-hidden inline-block">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', rotateX: 40 }}
            animate={{ y: '0%', rotateX: 0 }}
            exit={{ y: '-110%', rotateX: -40 }}
            transition={{
              delay: i * 0.04,
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {char === ' ' ? ' ' : char}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

// ─── Main image slot (clip-path reveal) ──────────────────────────────────────
function MainSlot({ frame }: { frame: (typeof FRAMES)[0] }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  // Auto-play control for the video frame
  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    el.play().catch(() => {})
    return () => el.pause()
  }, [frame.key])

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={frame.key + '-main'}
        className="absolute inset-0 overflow-hidden"
        initial={{ clipPath: 'inset(50% 50% 50% 50%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        exit={{ clipPath: 'inset(0% 50% 100% 50%)' }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      >
        {frame.mainVideo ? (
          <video
            ref={videoRef}
            src={frame.mainVideo}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <Image
            src={frame.mainImg!}
            alt={frame.titleEn}
            fill
            className="object-cover"
            sizes="30vw"
            priority
          />
        )}
      </motion.div>
    </AnimatePresence>
  )
}

// ─── Sub image slot (fade + slide from right) ─────────────────────────────────
function SubSlot({ frame }: { frame: (typeof FRAMES)[0] }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={frame.key + '-sub'}
        className="absolute inset-0 overflow-hidden"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -16 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <Image
          src={frame.subImg}
          alt={frame.titleEn + ' secondary'}
          fill
          className="object-cover"
          sizes="20vw"
        />
      </motion.div>
    </AnimatePresence>
  )
}

// ─── Main export ─────────────────────────────────────────────────────────────
export default function ScrollingShowcase() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    return scrollYProgress.on('change', v => {
      const next = Math.min(FRAMES.length - 1, Math.floor(v * FRAMES.length))
      setActiveIndex(next)
    })
  }, [scrollYProgress])

  const frame = FRAMES[activeIndex]

  return (
    <div ref={containerRef} style={{ height: '500vh' }}>
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{
          background: 'linear-gradient(to bottom, #1E2820 0%, #243029 100%)',
        }}
      >
        {/* ── Giant background word ── */}
        <AnimatePresence mode="wait">
          <motion.span
            key={frame.bg}
            className="absolute inset-0 flex items-center justify-center font-fraunces leading-none tracking-tighter select-none pointer-events-none"
            style={{
              fontSize: '30vw',
              color: 'rgba(255,255,255,0.04)',
              zIndex: 0,
            }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.6 }}
          >
            {frame.bg}
          </motion.span>
        </AnimatePresence>

        {/* ── Layout grid ── */}
        <div className="relative z-10 h-full flex">
          {/* LEFT 50% — main image */}
          <div className="w-1/2 flex items-center justify-center pl-12 pr-6">
            <div
              className="relative w-full"
              style={{ height: '60vh', maxWidth: '420px' }}
            >
              <MainSlot frame={frame} />
            </div>
          </div>

          {/* RIGHT 50% — sub image + text */}
          <div className="w-1/2 flex flex-col justify-center pl-6 pr-12 gap-10">
            {/* Sub image — horizontal, pushed right */}
            <div className="flex justify-end">
              <div
                className="relative"
                style={{ width: '72%', height: '26vh' }}
              >
                <SubSlot frame={frame} />
              </div>
            </div>

            {/* Text block */}
            <div className="space-y-4">
              {/* Title */}
              <div style={{ perspective: '600px' }}>
                <AnimatePresence mode="wait">
                  <div key={frame.key + '-title'}>
                    <h2 className="font-fraunces text-cream text-5xl leading-none tracking-wide">
                      <SplitTitle text={frame.titleEn} animKey={frame.key + '-en'} />
                    </h2>
                    <h3 className="font-noto_serif text-cream/60 text-2xl mt-1 tracking-widest">
                      <SplitTitle text={frame.titleZh} animKey={frame.key + '-zh'} />
                    </h3>
                  </div>
                </AnimatePresence>
              </div>

              {/* Brick-red divider */}
              <div className="w-10 h-px bg-accent" />

              {/* Body text */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={frame.key + '-body'}
                  className="text-[15px] leading-[1.8] max-w-sm"
                  style={{ color: 'rgba(240,235,224,0.7)' }}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                >
                  <Lang frame={frame} />
                </motion.p>
              </AnimatePresence>

              {/* Micro line under sub-image */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={frame.key + '-micro'}
                  className="text-[10px] tracking-[0.35em] uppercase"
                  style={{ color: 'rgba(240,235,224,0.25)' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  — {String(activeIndex + 1).padStart(2, '0')}/05 · {frame.bg}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ── Dot indicators (right edge) ── */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20">
          {FRAMES.map((_, i) => (
            <div
              key={i}
              className="w-1 rounded-full transition-all duration-500"
              style={{
                height: i === activeIndex ? 24 : 8,
                background: i === activeIndex ? '#C4593A' : 'rgba(255,255,255,0.25)',
              }}
            />
          ))}
        </div>

        {/* ── Page counter (bottom-left) ── */}
        <div className="absolute left-10 bottom-10 z-20">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeIndex}
              className="font-fraunces text-lg tracking-widest"
              style={{ color: 'rgba(240,235,224,0.5)' }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              {String(activeIndex + 1).padStart(2, '0')} / {String(FRAMES.length).padStart(2, '0')}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* ── Small top label ── */}
        <p
          className="absolute top-8 left-10 z-20 text-[10px] tracking-[0.4em] uppercase"
          style={{ color: 'rgba(240,235,224,0.3)' }}
        >
          // Selected Works
        </p>
      </div>
    </div>
  )
}

// ─── Helper: language-aware body text ────────────────────────────────────────
function Lang({ frame }: { frame: (typeof FRAMES)[0] }) {
  const { lang } = useLang()
  return <>{lang === 'zh' ? frame.bodyZh : frame.bodyEn}</>
}
