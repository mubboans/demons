import { useEffect } from 'react'

export default function useInView(selector = '.reveal') {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(selector))
    if (!elements.length) return

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )

    elements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [selector])
}

