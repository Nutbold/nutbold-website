import { useEffect, useRef } from 'react'

export function useReveal<T extends HTMLElement>(once = true) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      el.dataset.shown = 'true'
      delete el.dataset.pending
      return
    }
    el.dataset.pending = 'true'
    const show = () => {
      el.dataset.shown = 'true'
      delete el.dataset.pending
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show()
            if (once) io.disconnect()
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' },
    )
    io.observe(el)
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) show()
    return () => io.disconnect()
  }, [once])

  return ref
}
