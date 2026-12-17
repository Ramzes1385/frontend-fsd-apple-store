import { ErrorBoundary } from '..'
import { mount } from '@vue/test-utils'
import { errorKey } from '@/shared/services'
import { it, expect, onTestFinished } from 'vitest'
import { h, ref, nextTick, defineComponent } from 'vue'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('изолирует ошибку потомка и повторно создаёт его по запросу', async () => {
  let failed = false

  /** Имитирует ошибку первой отрисовки и успех при повторной попытке. */
  function render() {
    if (!failed) {
      failed = true
      throw new Error('private')
    }
    return h('p', 'Содержимое')
  }

  const page = defineComponent({ render })
  const slots = { default: page }
  const wrapper = mount(ErrorBoundary, { slots })
  onTestFinished(() => wrapper.unmount())
  await nextTick()

  const alert = wrapper.get('[role="alert"]')
  const message = alert.text()
  expect(message).not.toContain('private')
  assertAccessible(wrapper.element)

  const retry = wrapper.get('button')
  await retry.trigger('click')
  expect(wrapper.text()).toBe('Содержимое')
})

it('показывает глобальную ошибку только по флагу и сбрасывает её при навигации', async () => {
  const error = ref<string | null>(null)

  /** Сбрасывает общую ошибку при смене страницы. */
  function clear() {
    error.value = null
  }

  const global = { provide: { [errorKey]: { error, clear } } }
  const props = { global: true, resetKey: 'first' }
  const slots = { default: () => h('p', 'Страница') }
  const wrapper = mount(ErrorBoundary, { global, props, slots })
  const local = mount(ErrorBoundary, { global, slots: { default: 'Виджет' } })
  onTestFinished(() => {
    wrapper.unmount()
    local.unmount()
  })

  error.value = 'Не удалось связаться с сервером.'
  await nextTick()
  expect(wrapper.text()).toContain('Не удалось связаться с сервером.')
  expect(local.text()).toBe('Виджет')

  await wrapper.setProps({ resetKey: 'second' })
  expect(wrapper.text()).toContain('Страница')
  expect(error.value).toBeNull()
})
