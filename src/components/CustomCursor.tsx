'use client'
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let isHovering = false
    let rafId: number

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      // Inner dot: zero-lag, direct DOM write
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }
    }

    // Detect interactive elements for hover state
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      isHovering = !!target.closest('a, button, img, video, [data-cursor]')
    }

    // Outer ring: RAF lerp
    const tick = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      if (ringRef.current) {
        const scale = isHovering ? 1.8 : 1
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`
        ringRef.current.style.borderColor = isHovering
          ? 'rgba(196, 89, 58, 0.7)'
          : 'rgba(30, 40, 32, 0.4)'
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      {/* Inner dot — instant follow */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] will-change-transform"
        style={{
          background: '#1E2820',
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
        }}
      />
      {/* Outer ring — lerp follow */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full pointer-events-none z-[9998] will-change-transform"
        style={{
          border: '1px solid rgba(30, 40, 32, 0.4)',
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
          transition: 'border-color 0.25s, transform 0s',
        }}
      />
    </>
  )
}
