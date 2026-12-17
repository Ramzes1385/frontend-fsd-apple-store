import { inject, hasInjectionContext, type InjectionKey } from 'vue'
import { apiKey, errorKey, loaderKey, modalKey, notificationKey, themeKey } from './services.keys'

/**
 * Получает сервис из контекста Vue и сообщает об отсутствии провайдера.
 * @param key - Ключ зарегистрированного сервиса.
 */
function useService<T>(key: InjectionKey<T>) {
  let service: T | null = null

  if (hasInjectionContext()) {
    service = inject<T | null>(key, null)
  }

  if (service === null) {
    throw new Error(`${key.description} требует AppProviders или app.provide`)
  }

  return service
}

/** Возвращает клиент API текущего приложения. */
export function useApi() {
  return useService(apiKey)
}

/** Предоставляет общее сообщение об ошибке и команды его изменения. */
export function useError() {
  return useService(errorKey)
}

/** Возвращает состояние загрузки и функцию регистрации операций. */
export function useLoader() {
  return useService(loaderKey)
}

/** Предоставляет текущее модальное окно и команды управления окнами. */
export function useModal() {
  return useService(modalKey)
}

/** Предоставляет список уведомлений и команды для работы с ним. */
export function useNotification() {
  return useService(notificationKey)
}

/** Возвращает текущую тему и команды её переключения. */
export function useTheme() {
  return useService(themeKey)
}
