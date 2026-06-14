import { content } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="px-8 md:px-16 py-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-muted text-xs tracking-wider">{content.footer.copy}</p>
      <p className="text-muted text-xs tracking-wider">{content.footer.built}</p>
    </footer>
  )
}
