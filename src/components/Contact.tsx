'use client'
import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { content } from '@/lib/content'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function Contact() {
  const { lang } = useLang()
  const c = content.contact
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" ref={ref} className="px-8 md:px-16 py-32 border-t border-border">
      <motion.p
        className="text-accent text-sm tracking-[0.3em] mb-10"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        custom={0}
        variants={fadeUp}
      >
        {c.sectionLabel[lang]}
      </motion.p>

      <motion.h2
        className="font-fraunces text-[clamp(3rem,8vw,7rem)] leading-none text-ink mb-16"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        custom={1}
        variants={fadeUp}
      >
        {lang === 'zh' ? c.headlineZh : c.headlineEn}
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-12">
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={2} variants={fadeUp}>
          <p className="text-xs tracking-[0.25em] text-muted uppercase mb-3">Email</p>
          <a href={`mailto:${c.email}`} className="text-ink hover:text-accent transition-colors duration-300 text-lg">
            {c.email}
          </a>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={3} variants={fadeUp}>
          <p className="text-xs tracking-[0.25em] text-muted uppercase mb-3">Phone</p>
          <a href={`tel:${c.phone}`} className="text-ink hover:text-accent transition-colors duration-300 text-lg">
            {c.phone}
          </a>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={4} variants={fadeUp}>
          <p className="text-xs tracking-[0.25em] text-muted uppercase mb-3">WeChat</p>
          <div
            className="inline-block"
            style={{
              padding: '8px',
              background: '#F0EBE0',
              boxShadow: '0 4px 24px rgba(30,40,32,0.10)',
            }}
          >
            <Image
              src="/wechat-qr.jpg"
              alt="微信二维码"
              width={200}
              height={200}
              className="block"
            />
          </div>
          <p className="text-muted text-xs mt-3 tracking-wide">
            {c.wechatHint[lang]}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
