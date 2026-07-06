import { ref, watch } from 'vue'

const STAGGER_STEP = 70
const STAGGER_CAP = 8

export function getStaggerDelay(index) {
  return `${Math.min(index, STAGGER_CAP) * STAGGER_STEP}ms`
}

export function setGridItemDelay(el, index) {
  el.style.setProperty('--enter-delay', getStaggerDelay(index))
}

export const gridTransitionHooks = {
  beforeEnter(el) {
    setGridItemDelay(el, Number(el.dataset.index) || 0)
  },
  beforeAppear(el) {
    setGridItemDelay(el, Number(el.dataset.index) || 0)
  },
  afterEnter(el) {
    el.style.willChange = 'auto'
  },
  afterAppear(el) {
    el.style.willChange = 'auto'
  },
}

export function useFilterPulse(watchSources, options = {}) {
  const { duration = 500, skipIfLoading = () => false } = options
  const isUpdating = ref(false)
  let timer = null

  watch(watchSources, () => {
    if (skipIfLoading()) return
    isUpdating.value = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      isUpdating.value = false
    }, duration)
  })

  return { isUpdating }
}
