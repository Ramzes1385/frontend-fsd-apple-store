import { LoaderHost } from '..'
import { mount } from '@vue/test-utils'
import { useLoader } from '@/shared/services'
import { AppProviders } from '@/app/providers'
import { h, nextTick, defineComponent } from 'vue'
import { expect, it, onTestFinished } from 'vitest'

it('сохраняет сообщение до завершения последней операции', async () => {
  /** Служит заглушкой до регистрации первой операции. */
  let first = () => {}

  /** Служит заглушкой до регистрации второй операции. */
  let second = () => {}

  /** Запускает две операции и показывает общий индикатор загрузки. */
  function setup() {
    const loader = useLoader()
    const upload = loader.start()
    const save = loader.start()
    first = upload.finish
    second = save.finish
    return () => h(LoaderHost, { loadingText: 'Сохраняем' })
  }

  const page = defineComponent({ setup })
  const slots = { default: page }
  const wrapper = mount(AppProviders, { slots })
  onTestFinished(() => wrapper.unmount())
  const status = wrapper.get('[role="status"]')
  expect(status.text()).toBe('Сохраняем')

  first()
  await nextTick()
  expect(status.text()).toBe('Сохраняем')

  second()
  await nextTick()
  expect(status.text()).toBe('')
})
