import { useEffect } from 'react'

export default function useParallax(selector = '[data-parallax]') {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(selector))
    if (!nodes.length) return
    let ticking = false

    const update = () => {
      const scrollY = window.scrollY
      nodes.forEach(node => {
        const speed = parseFloat(node.getAttribute('data-parallax') || '0.1')
        const y = Math.round(scrollY * speed)
        node.style.transform = `translate3d(0, ${y}px, 0)`
      })
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()

    return () => window.removeEventListener('scroll', onScroll)
  }, [selector])
}

