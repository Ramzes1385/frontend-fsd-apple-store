import { watch, provide } from 'vue'
import { createTheme } from '@/app/themes'
import { createApi } from '../providers.api'
import { createModal } from '../providers.modal'
import { createLoader } from '../providers.loader'
import { createErrorService } from '../providers.error'
import type { AppProvidersProps } from './AppProviders.types'
import { createNotification } from '../providers.notification'
import { apiKey, errorKey, loaderKey, modalKey, notificationKey, themeKey } from '@/shared/services'

/**
 * Создаёт сервисы приложения и передаёт их дочерним компонентам.
 * @param props - Базовый адрес API и ключ сброса ошибки.
 */
export function useAppProviders(props: AppProvidersProps) {
  const baseURL = props.apiBaseUrl ?? '/api'
  const api = createApi(baseURL)
  const errors = createErrorService()
  const loader = createLoader()
  const modal = createModal()
  const notifications = createNotification()
  const theme = createTheme()

  watch(() => props.resetKey, errors.clear)

  provide(apiKey, api)
  provide(errorKey, errors)
  provide(loaderKey, loader)
  provide(modalKey, modal)
  provide(notificationKey, notifications)
  provide(themeKey, theme)
}
