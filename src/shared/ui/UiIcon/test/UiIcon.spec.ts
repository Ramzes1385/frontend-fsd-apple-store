import { UiIcon } from '..'
import { expect, it } from 'vitest'
import type { UiIconProps } from '..'
import { mount } from '@vue/test-utils'

it('показывает символ из спрайта и озвучивает только смысловую иконку', async () => {
  const props: UiIconProps = { name: 'chevron-right' }
  const attrs = { class: 'test-icon' }
  const options = { props, attrs }
  const wrapper = mount(UiIcon, options)
  const symbol = wrapper.get('use')

  expect(wrapper.classes()).toContain('test-icon')
  expect(wrapper.attributes('aria-hidden')).toBe('true')
  expect(wrapper.attributes('role')).toBeUndefined()
  expect(symbol.attributes('href')).toContain('#icon-chevron-right')

  const close: UiIconProps = { name: 'close', label: 'Закрыть' }
  await wrapper.setProps(close)
  expect(wrapper.attributes('aria-hidden')).toBeUndefined()
  expect(wrapper.attributes('role')).toBe('img')
  expect(wrapper.attributes('aria-label')).toBe(close.label)
  expect(symbol.attributes('href')).toContain('#icon-close')
})
