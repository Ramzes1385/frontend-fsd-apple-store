import { it, expect } from 'vitest'
import { createApp, ref } from 'vue'
import { loaderKey, useLoader } from '..'

it('сообщает об отсутствии AppProviders внутри приложения и вне setup', () => {
  const app = createApp({})

  /** Запрашивает сервис загрузки в приложении без провайдера. */
  const read = () => app.runWithContext(useLoader)

  expect(useLoader).toThrow('AppProviders')
  expect(read).toThrow('AppProviders')
})

it('получает отдельный тестовый сервис через app.provide', () => {
  const app = createApp({})
  const active = ref(false)

  /** Включает тестовый индикатор загрузки. */
  function start() {
    active.value = true

    /** Выключает тестовый индикатор загрузки. */
    function finish() {
      active.value = false
    }

    return { finish }
  }

  const loader = { active, start }
  app.provide(loaderKey, loader)

  const service = app.runWithContext(useLoader)
  expect(service).toBe(loader)
})
