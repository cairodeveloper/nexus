import { useEffect, useRef } from 'react'

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up', // up | left | right | none
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const getInitialTransform = () => {
      switch (direction) {
        case 'up': return 'translateY(32px)'
        case 'left': return 'translateX(-32px)'
        case 'right': return 'translateX(32px)'
        default: return 'translateY(0)'
      }
    }

    el.style.opacity = '0'
    el.style.transform = getInitialTransform()
    el.style.transition = `opacity 0.65s ease-out ${delay}ms, transform 0.65s ease-out ${delay}ms`

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'translate(0)'
          observer.unobserve(el)
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay, direction])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
