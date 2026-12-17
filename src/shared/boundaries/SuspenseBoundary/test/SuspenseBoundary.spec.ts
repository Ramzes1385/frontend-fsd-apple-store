import { SuspenseBoundary } from '..'
import { h, defineComponent } from 'vue'
import { expect, it, onTestFinished } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'

it('показывает резервную разметку до готовности компонента', async () => {
  /** Служит заглушкой до создания промиса загрузки. */
  let finish = () => {}

  const ready = new Promise<void>((resolve) => {
    finish = resolve
  })

  /** Откладывает показ содержимого до завершения загрузки. */
  async function setup() {
    await ready
    return () => h('p', 'Содержимое')
  }

  const page = defineComponent({ setup })
  const slots = { default: page, fallback: 'Подождите' }
  const wrapper = mount(SuspenseBoundary, { slots })
  onTestFinished(() => wrapper.unmount())

  expect(wrapper.text()).toBe('Подождите')
  finish()
  await flushPromises()
  expect(wrapper.text()).toBe('Содержимое')
})
