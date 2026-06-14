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

export default function Skills() {
  const { lang } = useLang()
  const c = content.skills
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} className="px-8 md:px-16 py-28 border-t border-border">
      <motion.p
        className="text-accent text-sm tracking-[0.3em] mb-16"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        custom={0}
        variants={fadeUp}
      >
        {c.sectionLabel[lang]}
      </motion.p>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        {c.groups.map((group, gi) => (
          <motion.div
            key={gi}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={gi + 1}
            variants={fadeUp}
          >
            <h3 className="text-xs tracking-[0.25em] text-muted uppercase mb-5">
              {lang === 'zh' ? group.titleZh : group.titleEn}
            </h3>
            <ul className="space-y-2">
              {group.items.map((item, ii) => (
                <li key={ii} className="text-ink/80 text-sm py-1.5 border-b border-border/50 last:border-0">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
