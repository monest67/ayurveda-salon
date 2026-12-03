import { useEffect, useRef } from 'react'

/** Лёгкий параллакс: translateY от scrollY, с ограничением амплитуды. */
export function useParallax<T extends HTMLElement>(factor = 0.05, max = 26) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const update = () => {
      const y = Math.min(max, Math.max(0, window.scrollY * factor))
      el.style.transform = `translate3d(0, ${y}px, 0)`
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [factor, max])

  return ref
}