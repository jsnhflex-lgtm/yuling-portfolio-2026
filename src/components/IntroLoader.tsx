'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const CHARS = ['W', '·', 'Y', '·', 'L']

export default function IntroLoader() {
  const [phase, setPhase] = useState<'hidden' | 'show' | 'exit' | 'done'>('hidden')

  useEffect(() => {
    if (typeof sessionStorage === 'undefined') return
    if (sessionStorage.getItem('wyl-intro-shown')) {
      setPhase('done')
      return
    }
    sessionStorage.setItem('wyl-intro-shown', '1')
    setPhase('show')
    const t1 = setTimeout(() => setPhase('exit'), 2000)
    const t2 = setTimeout(() => setPhase('done'), 3000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (phase === 'hidden' || phase === 'done') return null

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-ink flex items-center justify-center"
      animate={phase === 'exit' ? { y: '-100%' } : { y: 0 }}
      transition={
        phase === 'exit'
          ? { duration: 0.9, ease: [0.76, 0, 0.24, 1] }
          : { duration: 0 }
      }
    >
      {/* Letters */}
      <motion.div
        className="flex items-center gap-1"
        animate={phase === 'exit' ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        {CHARS.map((char, i) => (
          <motion.span
            key={i}
            className="font-fraunces text-cream text-6xl md:text-8xl tracking-[0.15em]"
            initial={{ opacity: 0, y: 40 }}
            animate={phase === 'show' ? { opacity: 1, y: 0 } : {}}
            transition={{
              delay: 0.25 + i * 0.12,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {char}
          </motion.span>
        ))}
      </motion.div>

      {/* Bottom thin line progress */}
      <motion.div
        className="absolute bottom-0 left-0 h-[1px] bg-cream/30"
        initial={{ width: '0%' }}
        animate={phase === 'show' ? { width: '100%' } : {}}
        transition={{ delay: 0.4, duration: 1.4, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}
