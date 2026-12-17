import type { Ref } from 'vue'

type State<T> = Readonly<Ref<T>>

export interface ErrorService {
  error: State<string | null>
  report(cause: unknown): void
  clear(): void
}

export interface LoaderService {
  active: State<boolean>
  start(): { finish(): void }
}

export type NoticeKind = 'success' | 'error' | 'warning' | 'info'

export interface Notice {
  id: number
  kind: NoticeKind
  message: string
}

export interface NotificationService {
  items: State<readonly Notice[]>
  success(message: string): void
  error(message: string): void
  warning(message: string): void
  info(message: string): void
  dismiss(id: number): void
}

export interface ModalContent {
  title: string
  message: string
}

export interface ModalOptions extends ModalContent {
  name: string
}

export interface ModalService {
  current: State<ModalOptions | null>
  open(name: string, options?: ModalContent): void
  close(name?: string): void
  closeAll(): void
}

export type ThemeName = 'light' | 'dark'

export interface ThemeService {
  current: State<ThemeName>
  set(value: ThemeName): void
  toggle(): void
}
