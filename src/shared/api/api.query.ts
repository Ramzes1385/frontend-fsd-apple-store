import type { ApiError, ApiResult } from './api.client.ts'
import { onScopeDispose, shallowReadonly, shallowRef } from 'vue'

export type QueryState<T> =
  | { status: 'idle' | 'loading' }
  | { status: 'success' | 'empty'; data: T }
  | { status: 'error'; error: ApiError }

/**
 * Управляет загрузкой данных и принимает результат только последнего запроса.
 * @param load - Функция загрузки с поддержкой отмены.
 * @param isEmpty - Проверка результата на отсутствие данных.
 */
export function useLatestQuery<Input, Data>(
  load: (input: Input, signal: AbortSignal) => Promise<ApiResult<Data>>,
  isEmpty: (data: Data) => boolean = () => false,
) {
  const state = shallowRef<QueryState<Data>>({ status: 'idle' })
  let active: AbortController | undefined

  /** Отменяет текущий запрос и переводит загрузку в состояние ожидания. */
  function cancel() {
    active?.abort()
    active = undefined
    state.value = { status: 'idle' }
  }

  /**
   * Отменяет предыдущую загрузку и запускает новую.
   * @param input - Данные для запроса.
   */
  async function execute(input: Input) {
    active?.abort()
    active = new AbortController()
    const { signal } = active
    state.value = { status: 'loading' }
    try {
      const result = await load(input, signal)
      if (signal.aborted) {
        return
      }

      if (result.ok) {
        state.value = { status: isEmpty(result.data) ? 'empty' : 'success', data: result.data }
      } else {
        state.value =
          result.error.kind === 'cancelled'
            ? { status: 'idle' }
            : { status: 'error', error: result.error }
      }
    } catch {
      if (!signal.aborted) {
        state.value = {
          status: 'error',
          error: { kind: 'unexpected', message: 'Не удалось загрузить данные.' },
        }
      }
    } finally {
      if (!signal.aborted) {
        active = undefined
      }
    }
  }

  onScopeDispose(cancel)
  return { state: shallowReadonly(state), execute, cancel }
}
