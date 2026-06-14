'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { content } from '@/lib/content'

const navItems = [
  { key: 'about', href: '#about', id: 'about' },
  { key: 'experience', href: '#experience', id: 'experience' },
  { key: 'works', href: '#works', id: 'works' },
  { key: 'contact', href: '#contact', id: 'contact' },
] as const

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string>('')
  const { lang, toggle } = useLang()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // IntersectionObserver for active section
  useEffect(() => {
    const sectionIds = navItems.map(i => i.id)
    const observers: IntersectionObserver[] = []

    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id)
        },
        { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 px-8 md:px-16 py-5 flex items-center justify-between transition-all duration-500 ${
        scrolled ? 'bg-cream/90 backdrop-blur-sm border-b border-border' : ''
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 2.6 }}
    >
      <a href="#" className="font-fraunces text-xl tracking-widest text-ink">
        WYL
      </a>
      <nav className="flex items-center gap-8">
        {navItems.map(item => {
          const isActive = activeId === item.id
          return (
            <a
              key={item.key}
              href={item.href}
              className="relative text-sm tracking-wider transition-colors duration-300 group"
              style={{ color: isActive ? '#C4593A' : '' }}
            >
              <span className={isActive ? 'text-accent' : 'text-muted hover:text-ink'}>
                {content.nav[item.key][lang]}
              </span>
              <span
                className="absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300"
                style={{ width: isActive ? '100%' : '0%' }}
              />
            </a>
          )
        })}
        <button
          onClick={toggle}
          className="text-sm tracking-wider text-muted hover:text-ink transition-colors duration-300 border-l border-border pl-6 ml-2"
        >
          {lang === 'zh' ? 'EN' : '中'}
        </button>
      </nav>
    </motion.header>
  )
}
