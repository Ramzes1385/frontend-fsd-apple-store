import { InfoWidget } from '..'
import { it, expect } from 'vitest'
import { createPinia } from 'pinia'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('проверяет InfoWidget при открытии', async () => {
  localStorage.clear()
  const pinia = createPinia()
  const global = { plugins: [pinia], stubs: { RouterLink: RouterLinkStub } }

  const props = { slug: 'warranty' }
  const wrapper = mount(InfoWidget, { props, global })
  assertAccessible(wrapper.element)
  expect(wrapper.text()).toContain('Гарантия')

  wrapper.unmount()
})
