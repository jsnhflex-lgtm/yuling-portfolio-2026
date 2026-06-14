'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { content } from '@/lib/content'

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [displayed, setDisplayed] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 2.2,
      ease: 'easeOut',
      onUpdate: (v) => {
        // Flash accent at ~50% progress
        if (ref.current) {
          const progress = v / value
          ref.current.style.color =
            progress >= 0.44 && progress <= 0.56 ? '#C4593A' : '#1E2820'
        }
        setDisplayed(value < 10 ? Math.round(v * 100) / 100 : Math.round(v))
      },
    })
    return controls.stop
  }, [inView, value])

  const display = value < 10 ? displayed.toFixed(2) : displayed.toLocaleString()

  return (
    <span
      ref={ref}
      className="font-fraunces font-[200] text-[clamp(2.5rem,6vw,5rem)] text-ink tabular-nums transition-colors duration-75"
    >
      {display}{suffix}
    </span>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function About() {
  const { lang } = useLang()
  const c = content.about
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="px-8 md:px-16 py-28 border-t border-border">
      <motion.p
        className="text-accent text-sm tracking-[0.3em] mb-12"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        custom={0}
        variants={fadeUp}
      >
        {c.sectionLabel[lang]}
      </motion.p>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Bio */}
        <motion.p
          className="text-ink/80 text-lg leading-relaxed"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={1}
          variants={fadeUp}
        >
          {c.bio[lang]}
        </motion.p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10">
          {c.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={i + 2}
              variants={fadeUp}
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <div className="h-px w-10 bg-border mt-2 mb-1" />
              <p className="text-muted text-sm tracking-wide">
                {lang === 'zh' ? stat.labelZh : stat.labelEn}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
