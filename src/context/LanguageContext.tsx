'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

type Lang = 'zh' | 'en'
const LanguageContext = createContext<{ lang: Lang; toggle: () => void }>({
  lang: 'zh',
  toggle: () => {},
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('zh')
  const toggle = () => setLang(l => (l === 'zh' ? 'en' : 'zh'))
  return (
    <LanguageContext.Provider value={{ lang, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLang = () => useContext(LanguageContext)
