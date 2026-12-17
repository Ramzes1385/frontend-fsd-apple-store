import { ref, readonly } from 'vue'
import type { ErrorService } from '@/shared/services'

/**
 * Определяет вид ошибки и распознаёт отмену запроса.
 * @param cause - Перехваченная ошибка.
 */
function errorKind(cause: unknown) {
  if (!cause || typeof cause !== 'object') {
    return 'unexpected'
  }

  if ('name' in cause && cause.name === 'AbortError') {
    return 'cancelled'
  }

  if ('code' in cause && cause.code === 'ERR_CANCELED') {
    return 'cancelled'
  }

  if ('kind' in cause) {
    return cause.kind
  }

  return 'unexpected'
}

/**
 * Подбирает сообщение без технических подробностей ошибки.
 * @param kind - Вид ошибки запроса.
 */
function safeMessage(kind: unknown) {
  switch (kind) {
    case 'network':
      return 'Не удалось связаться с сервером.'
    case 'timeout':
      return 'Время ожидания ответа истекло.'
    case 'validation':
      return 'Проверьте введённые данные.'
    case 'http':
      return 'Сервер отклонил запрос.'
    case 'invalid-response':
      return 'Получены некорректные данные.'
    default:
      return 'Не удалось выполнить запрос.'
  }
}

/** Создаёт сервис для хранения последнего сообщения об ошибке. */
export function createErrorService(): ErrorService {
  const message = ref<string | null>(null)
  const error = readonly(message)

  /**
   * Сохраняет сообщение об ошибке и пропускает отменённые запросы.
   * @param cause - Ошибка операции.
   */
  function report(cause: unknown) {
    const kind = errorKind(cause)
    if (kind === 'cancelled') {
      return
    }
    message.value = safeMessage(kind)
  }

  /** Удаляет текущее сообщение об ошибке. */
  function clear() {
    message.value = null
  }

  return { error, report, clear }
}
