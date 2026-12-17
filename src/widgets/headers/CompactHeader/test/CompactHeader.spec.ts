import { CompactHeader } from '..'
import { it, expect } from 'vitest'
import { ThemeToggle } from '../../ThemeToggle'
import { mount, RouterLinkStub } from '@vue/test-utils'

it('показывает ссылку на главную и переключатель темы', () => {
  const stubs = { RouterLink: RouterLinkStub, ThemeToggle: true }
  const wrapper = mount(CompactHeader, { global: { stubs } })
  const home = wrapper.getComponent(RouterLinkStub)
  const theme = wrapper.findComponent(ThemeToggle)

  expect(home.props('to')).toBe('/')
  expect(home.text()).toBe('На главную')
  expect(theme.exists()).toBe(true)
})
