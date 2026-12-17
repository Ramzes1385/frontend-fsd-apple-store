import { ValidationError, type Schema } from 'yup'
import axios, { type AxiosRequestConfig } from 'axios'

type ClientOptions = Pick<AxiosRequestConfig, 'headers' | 'timeout' | 'adapter'> & {
  baseURL: string
}

type RequestOptions = Pick<AxiosRequestConfig<unknown>, 'method' | 'params' | 'data'> & {
  url: string
  signal?: AbortSignal
}

export type ApiError =
  | { kind: 'http' | 'validation'; status: number; message: string }
  | {
      kind: 'cancelled' | 'network' | 'timeout' | 'invalid-response' | 'unexpected'
      message: string
    }

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiError }
export type ApiClient = <T>(config: RequestOptions, schema: Schema<T>) => Promise<ApiResult<T>>

/**
 * Отличает ошибку проверки данных от других ошибок HTTP.
 * @param status - Код ответа сервера.
 */
function httpError(status: number): ApiError {
  if (status === 422) {
    return { kind: 'validation', status, message: 'Проверьте введённые данные.' }
  }
  return { kind: 'http', status, message: 'Сервер отклонил запрос.' }
}

/**
 * Преобразует сбой запроса или проверки ответа в безопасную ошибку API.
 * @param cause - Перехваченная ошибка.
 * @param signal - Сигнал отмены запроса.
 */
function normalizeError(cause: unknown, signal?: AbortSignal): ApiError {
  if (signal?.aborted || axios.isCancel(cause)) {
    return { kind: 'cancelled', message: '' }
  }

  if (cause instanceof ValidationError) {
    return { kind: 'invalid-response', message: 'Получены некорректные данные.' }
  }

  if (axios.isAxiosError(cause)) {
    if (cause.response) {
      return httpError(cause.response.status)
    }

    if (cause.code === 'ECONNABORTED' || cause.code === 'ETIMEDOUT') {
      return { kind: 'timeout', message: 'Время ожидания ответа истекло.' }
    }

    if (cause.request || cause.code === 'ERR_NETWORK' || cause.code === 'ECONNREFUSED') {
      return { kind: 'network', message: 'Не удалось связаться с сервером.' }
    }
  }
  return { kind: 'unexpected', message: 'Не удалось выполнить запрос.' }
}

/**
 * Создаёт клиент API со строгой проверкой ответов сервера.
 * @param options - Базовый адрес и настройки HTTP-клиента.
 */
export function createApiClient(options: ClientOptions): ApiClient {
  const config = { timeout: 10000, ...options, allowAbsoluteUrls: false }
  const client = axios.create(config)

  /**
   * Отправляет запрос и проверяет ответ до передачи данных в приложение.
   * @param config - Параметры запроса и сигнал отмены.
   * @param schema - Схема проверки ответа сервера.
   */
  async function request<T>(config: RequestOptions, schema: Schema<T>): Promise<ApiResult<T>> {
    try {
      const response = await client.request<unknown>(config)
      const data = await schema.validate(response.data, { strict: true })
      config.signal?.throwIfAborted()
      return { ok: true, data }
    } catch (cause) {
      return { ok: false, error: normalizeError(cause, config.signal) }
    }
  }

  return request
}
