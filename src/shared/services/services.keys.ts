import type { ApiClient } from '../api'
import type { InjectionKey } from 'vue'
import type {
  ErrorService,
  LoaderService,
  ModalService,
  NotificationService,
  ThemeService,
} from './services.types'

export const apiKey: InjectionKey<ApiClient> = Symbol('useApi')
export const errorKey: InjectionKey<ErrorService> = Symbol('useError')
export const loaderKey: InjectionKey<LoaderService> = Symbol('useLoader')
export const modalKey: InjectionKey<ModalService> = Symbol('useModal')
export const notificationKey: InjectionKey<NotificationService> = Symbol('useNotification')
export const themeKey: InjectionKey<ThemeService> = Symbol('useTheme')
