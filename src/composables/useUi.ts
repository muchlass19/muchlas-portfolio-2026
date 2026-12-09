import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Menandai link navigasi yang sedang aktif berdasarkan posisi scroll.
 */
export function useScrollSpy(ids: string[], offset = '-45% 0px -50% 0px') {
  const active = ref(ids[0] ?? '')
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (!('IntersectionObserver' in window)) return

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) active.value = visible.target.id
      },
      { rootMargin: offset, threshold: [0, 0.15, 0.4] },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { active }
}

/** Jam lokal (WIB) yang diperbarui tiap 20 detik. */
export function useLocalTime(timeZone = 'Asia/Jakarta') {
  const time = ref('')

  function refresh() {
    try {
      time.value = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone,
        hour12: false,
      }).format(new Date())
    } catch {
      time.value = ''
    }
  }

  let timer: ReturnType<typeof setInterval> | undefined

  onMounted(() => {
    refresh()
    timer = setInterval(refresh, 20_000)
  })

  onBeforeUnmount(() => {
    if (timer) clearInterval(timer)
  })

  return { time }
}
