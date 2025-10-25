import { ref, onMounted, onUnmounted, Ref } from 'vue'

export function useLazyLoad(): { isVisible: Ref<boolean>; element: Ref<HTMLElement | null> } {
  const isVisible = ref(false)
  const element = ref<HTMLElement | null>(null)

  let observer: IntersectionObserver

  onMounted(() => {
    if (!element.value) return

    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry.isIntersecting) {
          isVisible.value = true
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.2 } // 20% visible triggers reveal
    )

    observer.observe(element.value)
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { isVisible, element }
}
