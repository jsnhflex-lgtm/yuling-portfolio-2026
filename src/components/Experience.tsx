'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { content } from '@/lib/content'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function Experience() {
  const { lang } = useLang()
  const c = content.experience
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" ref={ref} className="px-8 md:px-16 py-28 border-t border-border">
      <motion.p
        className="text-accent text-sm tracking-[0.3em] mb-16"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        custom={0}
        variants={fadeUp}
      >
        {c.sectionLabel[lang]}
      </motion.p>

      <div className="space-y-20">
        {c.items.map((item, i) => (
          <motion.div
            key={i}
            className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-16"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={i + 1}
            variants={fadeUp}
          >
            {/* Left: period */}
            <div>
              <p className="text-muted text-sm tracking-wide font-mono">{item.period}</p>
            </div>

            {/* Right: content */}
            <div>
              <h3 className="font-fraunces text-2xl text-ink mb-1">
                {lang === 'zh' ? item.titleZh : item.titleEn}
              </h3>
              <p className="text-muted text-sm mb-5 tracking-wide">
                {lang === 'zh' ? item.companyZh : item.companyEn}
              </p>
              <ul className="space-y-2">
                {(lang === 'zh' ? item.pointsZh : item.pointsEn).map((pt, j) => (
                  <li key={j} className="text-ink/75 text-base leading-relaxed flex gap-3">
                    <span className="text-accent mt-1.5 shrink-0">—</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              {'links' in item && item.links && (
                <div className="flex gap-4 mt-5">
                  {item.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-accent border-b border-accent/40 hover:border-accent transition-colors duration-200 tracking-wide"
                    >
                      ↗ {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
