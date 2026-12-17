import { ref, computed } from 'vue'
import type { LoaderService } from '@/shared/services'

/** Управляет общим индикатором загрузки для параллельных операций. */
export function createLoader(): LoaderService {
  const count = ref(0)
  const active = computed(() => count.value > 0)

  /** Регистрирует загрузку и возвращает функцию её завершения. */
  function start() {
    count.value += 1
    let finished = false

    /** Уменьшает число активных загрузок только при первом вызове. */
    function finish() {
      if (finished) {
        return
      }
      finished = true
      count.value -= 1
    }

    return { finish }
  }

  return { active, start }
}
