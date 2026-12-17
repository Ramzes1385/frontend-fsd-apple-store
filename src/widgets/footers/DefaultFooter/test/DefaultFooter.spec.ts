import { DefaultFooter } from '..'
import { it, expect } from 'vitest'
import { createPinia } from 'pinia'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('проверяет DefaultFooter при открытии', async () => {
  localStorage.clear()
  const pinia = createPinia()
  const global = { plugins: [pinia], stubs: { RouterLink: RouterLinkStub } }

  const props = {}
  const wrapper = mount(DefaultFooter, { props, global })
  assertAccessible(wrapper.element)
  expect(wrapper.text()).toContain('Заказать звонок')

  wrapper.unmount()
})
