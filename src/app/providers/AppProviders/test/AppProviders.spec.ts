import { string } from 'yup'
import { AppProviders } from '..'
import { mount } from '@vue/test-utils'
import * as apiModule from '@/shared/api'
import { renderToString } from 'vue/server-renderer'
import { h, defineComponent, createSSRApp } from 'vue'
import { it, vi, expect, onTestFinished } from 'vitest'
import { useApi, useError, useLoader, useModal, useNotification, useTheme } from '@/shared/services'

/**
 * Получает сервис из отдельного экземпляра AppProviders.
 * @param read - Функция доступа к сервису из дочернего компонента.
 */
function provided<T>(read: () => T): T {
  let service: T | undefined

  /** Сохраняет полученный от провайдера сервис для проверки. */
  function setup() {
    service = read()
    return () => h('span', 'Содержимое')
  }

  const consumer = defineComponent({ setup })
  const slots = { default: consumer }
  const wrapper = mount(AppProviders, { slots })
  onTestFinished(() => wrapper.unmount())
  expect(wrapper.text()).toBe('Содержимое')

  if (!service) {
    throw new Error('Сервис недоступен')
  }
  return service
}

it('снимает загрузку после завершения всех операций', () => {
  const loader = provided(useLoader)
  expect(loader.active.value).toBe(false)

  const first = loader.start()
  const second = loader.start()
  first.finish()
  first.finish()
  expect(loader.active.value).toBe(true)

  second.finish()
  expect(loader.active.value).toBe(false)
})

it('скрывает исходные ошибки и пропускает отменённые запросы', () => {
  const errors = provided(useError)
  const cause = new Error('private')
  errors.report(cause)
  expect(errors.error.value).toBeTruthy()
  expect(errors.error.value).not.toContain('private')

  errors.report({ kind: 'network', message: 'private' })
  expect(errors.error.value).toBe('Не удалось связаться с сервером.')
  errors.report({ kind: 'cancelled' })
  expect(errors.error.value).toBe('Не удалось связаться с сервером.')

  errors.clear()
  errors.report({ name: 'AbortError' })
  expect(errors.error.value).toBeNull()
})

it('изолирует уведомления, ошибки и тему экземпляров приложения', () => {
  const first = provided(useNotification)
  const second = provided(useNotification)
  first.success('Сохранено')
  first.error('Не сохранено')
  first.warning('Внимание')
  first.info('Обновлено')

  const kinds = first.items.value.map((notice) => notice.kind)
  expect(kinds).toEqual(['success', 'error', 'warning', 'info'])
  const saved = first.items.value[0]
  if (!saved) {
    throw new Error('Уведомление не создано')
  }
  first.dismiss(saved.id)
  expect(first.items.value).toHaveLength(3)
  expect(second.items.value).toHaveLength(0)

  const errors = provided(useError)
  const other = provided(useError)
  errors.report('private')
  expect(other.error.value).toBeNull()

  const theme = provided(useTheme)
  const next = provided(useTheme)
  expect(theme).not.toBe(next)
})

it('закрывает выбранный диалог и очищает все открытые окна', () => {
  const modal = provided(useModal)
  const options = { title: 'Удалить проект?', message: 'Подтвердите действие.' }
  modal.open('project')
  modal.open('confirm', options)
  modal.close('missing')
  expect(modal.current.value?.title).toBe(options.title)
  expect(modal.current.value?.message).toBe(options.message)

  modal.close('confirm')
  expect(modal.current.value?.name).toBe('project')
  modal.open('help')
  modal.closeAll()
  expect(modal.current.value).toBeNull()
})

it('создаёт один клиент при одновременных первых запросах', async () => {
  const original = apiModule.createApiClient
  const factory = vi.spyOn(apiModule, 'createApiClient')
  onTestFinished(() => factory.mockRestore())

  factory.mockImplementation((options) => {
    const settings = { ...options }

    settings.adapter = async (config) => {
      return { data: config.url, status: 200, statusText: 'OK', headers: {}, config }
    }

    return original(settings)
  })

  const api = provided(useApi)
  expect(factory).not.toHaveBeenCalled()
  const schema = string().required()
  const first = api({ url: '/one' }, schema)
  const second = api({ url: '/two' }, schema)
  const pending = [first, second]
  const results = await Promise.all(pending)
  expect(results).toEqual([
    { ok: true, data: '/one' },
    { ok: true, data: '/two' },
  ])
  expect(factory).toHaveBeenCalledTimes(1)
})

it('создаёт независимый API и сохраняет отмену через AbortSignal', async () => {
  const api = provided(useApi)
  const second = provided(useApi)
  expect(api).not.toBe(second)

  const controller = new AbortController()
  controller.abort()
  const request = { url: '/projects', signal: controller.signal }
  const schema = string().required()
  const result = await api(request, schema)
  expect(result).toMatchObject({ ok: false, error: { kind: 'cancelled' } })
})

/**
 * Формирует HTML отдельного серверного запроса с уведомлением.
 * @param message - Текст уведомления для этого запроса.
 */
function renderRequest(message: string) {
  /** Отправляет уведомление и выводит первое сообщение из списка. */
  function setup() {
    const notifications = useNotification()
    notifications.info(message)
    return () => h('span', notifications.items.value[0]?.message)
  }

  const consumer = defineComponent({ setup })
  const slots = { default: () => h(consumer) }
  const root = {
    /** Оборачивает потребителя уведомлений в провайдеры текущего запроса. */
    render: () => h(AppProviders, null, slots),
  }

  const app = createSSRApp(root)
  return renderToString(app)
}

it('не передаёт уведомления между параллельными SSR-запросами', async () => {
  const requests = [renderRequest('Первый'), renderRequest('Второй')]
  const [first, second] = await Promise.all(requests)
  expect(first).toContain('Первый')
  expect(second).toContain('Второй')
})
