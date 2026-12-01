'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export function ScrollRevealObserver() {
  const pathname = usePathname()

  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    const observeTargets = (node: Node) => {
      if (!(node instanceof Element)) return
      if (node.matches('[data-scroll-reveal]')) observer.observe(node)
      node.querySelectorAll<HTMLElement>('[data-scroll-reveal]').forEach((target) => observer.observe(target))
    }

    document.documentElement.classList.add('has-scroll-reveal')
    document.querySelectorAll<HTMLElement>('[data-scroll-reveal]').forEach((target) => observer.observe(target))

    const mutationObserver = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach(observeTargets)
      }
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      mutationObserver.disconnect()
      observer.disconnect()
      document.documentElement.classList.remove('has-scroll-reveal')
    }
  }, [pathname])

  return null
}
