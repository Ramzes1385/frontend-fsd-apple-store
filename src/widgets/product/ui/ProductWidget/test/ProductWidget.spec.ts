import { ProductWidget } from '..'
import { it, expect } from 'vitest'
import { createPinia } from 'pinia'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('проверяет ProductWidget при открытии', async () => {
  localStorage.clear()
  const pinia = createPinia()
  const global = { plugins: [pinia], stubs: { RouterLink: RouterLinkStub } }

  const props = { slug: '14-pro-max-128' }
  const wrapper = mount(ProductWidget, { props, global })
  assertAccessible(wrapper.element)
  expect(wrapper.text()).toContain('Apple iPhone 14 Pro Max')

  wrapper.unmount()
})
