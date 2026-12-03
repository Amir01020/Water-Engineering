// v-reveal — добавляет класс .is-in, когда элемент появляется во вьюпорте.
// Модификаторы задаются значением: v-reveal="'up'" | "'blueprint'" | "'line'" | "'fade'"
export const reveal = {
  mounted(el, binding) {
    const type = binding.value || 'up'
    el.classList.add('rv', `rv--${type}`)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('is-in')
            io.disconnect()
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    el.__rvIO = io
  },
  unmounted(el) {
    el.__rvIO?.disconnect()
  },
}
