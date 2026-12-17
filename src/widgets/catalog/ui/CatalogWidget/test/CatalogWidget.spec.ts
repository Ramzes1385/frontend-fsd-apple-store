import { CatalogWidget } from '..'
import { it, expect } from 'vitest'
import { createPinia } from 'pinia'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('проверяет CatalogWidget при открытии', async () => {
  localStorage.clear()
  const pinia = createPinia()
  const history = createMemoryHistory()
  const routes = [{ path: '/', component: { template: '<main />' } }]
  const router = createRouter({ history, routes })
  await router.push('/')
  const global = { plugins: [pinia, router], stubs: { RouterLink: RouterLinkStub } }

  const props = { slug: 'iphone' }
  const wrapper = mount(CatalogWidget, { props, global })
  assertAccessible(wrapper.element)
  expect(wrapper.text()).toContain('iPhone')

  wrapper.unmount()
})
