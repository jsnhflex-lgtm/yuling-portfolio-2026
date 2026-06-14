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
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function Honors() {
  const { lang } = useLang()
  const c = content.honors
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const cols = [c.national, c.provincial, c.school]

  return (
    <section id="honors" ref={ref} className="px-8 md:px-16 py-28 border-t border-border">
      <motion.p
        className="text-accent text-sm tracking-[0.3em] mb-16"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        custom={0}
        variants={fadeUp}
      >
        {c.sectionLabel[lang]}
      </motion.p>

      <div className="grid md:grid-cols-3 gap-12">
        {cols.map((col, ci) => (
          <motion.div
            key={ci}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={ci + 1}
            variants={fadeUp}
          >
            <h3 className="font-fraunces text-lg text-ink mb-6 pb-4 border-b border-border">
              {lang === 'zh' ? col.titleZh : col.titleEn}
            </h3>
            <ul className="space-y-5">
              {col.items.map((item, ii) => (
                <li key={ii} className="flex gap-4">
                  <span className="text-muted text-xs font-mono mt-0.5 shrink-0">{item.year}</span>
                  <span className="text-ink/80 text-sm leading-relaxed">
                    {lang === 'zh' ? item.textZh : item.textEn}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
