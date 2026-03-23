import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const SELECTOR = 'a, button, [role="button"], input, textarea, select, label'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const handleMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      dot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
    }

    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12
      ring.style.transform = `translate(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px)`
      rafRef.current = requestAnimationFrame(animate)
    }

    const handleEnter = () => {
      ring.classList.add('scale-150', 'border-primary')
      ring.classList.remove('border-white/30')
    }
    const handleLeave = () => {
      ring.classList.remove('scale-150', 'border-primary')
      ring.classList.add('border-white/30')
    }

    const nodes = document.querySelectorAll(SELECTOR)
    nodes.forEach((el) => {
      el.addEventListener('mouseenter', handleEnter)
      el.addEventListener('mouseleave', handleLeave)
    })

    document.addEventListener('mousemove', handleMove)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(rafRef.current)
      nodes.forEach((el) => {
        el.removeEventListener('mouseenter', handleEnter)
        el.removeEventListener('mouseleave', handleLeave)
      })
    }
  }, [location.pathname])

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor hidden md:block w-2 h-2 rounded-full bg-white"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={ringRef}
        className="custom-cursor hidden md:block w-10 h-10 rounded-full border border-white/30 transition-all duration-200"
        style={{ willChange: 'transform' }}
      />
    </>
  )
}
