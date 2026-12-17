import { MissingWidget } from '..'
import { it, expect } from 'vitest'
import { createPinia } from 'pinia'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('проверяет MissingWidget при открытии', async () => {
  localStorage.clear()
  const pinia = createPinia()
  const global = { plugins: [pinia], stubs: { RouterLink: RouterLinkStub } }

  const props = {}
  const wrapper = mount(MissingWidget, { props, global })
  assertAccessible(wrapper.element)
  expect(wrapper.text()).toContain('Ошибка 404')

  wrapper.unmount()
})
