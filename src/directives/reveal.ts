import type { Directive, DirectiveBinding } from 'vue'

type RevealEl = HTMLElement & { __revealObserver?: IntersectionObserver }

let observer: IntersectionObserver | null = null

function getObserver(): IntersectionObserver {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-in')
        observer?.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  return observer
}

function applyDelay(el: HTMLElement, delay: number) {
  el.style.setProperty('--reveal-delay', `${delay}ms`)
}

export const reveal: Directive<RevealEl, number | undefined> = {
  mounted(el: RevealEl, binding: DirectiveBinding<number | undefined>) {
    el.classList.add('reveal')
    applyDelay(el, binding.value ?? 0)

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      el.classList.add('is-in')
      return
    }

    getObserver().observe(el)
  },
  unmounted(el: RevealEl) {
    observer?.unobserve(el)
  },
}
