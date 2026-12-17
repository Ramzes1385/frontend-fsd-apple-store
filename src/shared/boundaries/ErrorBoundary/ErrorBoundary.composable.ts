import { useError } from '@/shared/services'
import { ref, watch, computed, onErrorCaptured } from 'vue'
import type { ErrorBoundaryProps } from './ErrorBoundary.types'

/**
 * Показывает сообщение об ошибке и позволяет повторить отрисовку.
 * @param props - Режим обработки ошибок и ключ сброса.
 */
export function useErrorBoundary(props: ErrorBoundaryProps) {
  const failed = ref(false)
  const errors = props.global ? useError() : undefined

  const message = computed(() => {
    if (failed.value) {
      return 'Не удалось отобразить содержимое.'
    }
    return errors?.error.value
  })

  /** Сбрасывает ошибку перед повторной отрисовкой содержимого. */
  function retry() {
    failed.value = false
    errors?.clear()
  }

  onErrorCaptured(() => {
    failed.value = true
    return false
  })

  watch(() => props.resetKey, retry)

  return { message, retry }
}
