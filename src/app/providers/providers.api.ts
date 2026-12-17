import type { ApiClient, ApiError } from '@/shared/api'

/** Возвращает ошибку загрузки клиента API. */
function unavailable(): ApiError {
  return { kind: 'network', message: 'Не удалось загрузить клиент API.' }
}

/** Обозначает отмену запроса без сообщения для пользователя. */
function cancelled(): ApiError {
  return { kind: 'cancelled', message: '' }
}

/**
 * Создаёт обёртку, которая загружает клиент API при первом запросе.
 * @param baseURL - Базовый адрес API.
 */
export function createApi(baseURL: string): ApiClient {
  let client: ApiClient | undefined

  /**
   * Загружает клиент при необходимости и передаёт ему параметры запроса.
   * @param config - Параметры запроса и сигнал отмены.
   * @param schema - Схема проверки ответа.
   */
  const request: ApiClient = async (config, schema) => {
    if (config.signal?.aborted) {
      return { ok: false, error: cancelled() }
    }

    if (!client) {
      try {
        const { createApiClient } = await import('@/shared/api')
        client ??= createApiClient({ baseURL })
      } catch {
        const error = config.signal?.aborted ? cancelled() : unavailable()
        return { ok: false, error }
      }
    }

    return client(config, schema)
  }

  return request
}
