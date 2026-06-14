import type { Metadata } from 'next'
import { Fraunces, Noto_Serif_SC, Inter, Noto_Sans_SC } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'
import LenisProvider from '@/components/LenisProvider'
import CustomCursor from '@/components/CustomCursor'
import ScrollProgress from '@/components/ScrollProgress'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces-var',
  display: 'swap',
})
const notoSerifSC = Noto_Serif_SC({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-noto-serif-sc',
  display: 'swap',
})
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter-var',
  display: 'swap',
})
const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-noto-sans-sc',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Wang Yuling — Portfolio',
  description: '王钰玲 · 产品运营 / 市场运营实习生',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="zh"
      className={`${fraunces.variable} ${notoSerifSC.variable} ${inter.variable} ${notoSansSC.variable}`}
    >
      <body className="bg-cream text-ink antialiased">
        <LanguageProvider>
          <LenisProvider>
            <CustomCursor />
            <ScrollProgress />
            {children}
          </LenisProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
