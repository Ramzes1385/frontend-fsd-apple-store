import { UiButton } from '..'
import { UiIcon } from '../../UiIcon'
import { expect, it, vi } from 'vitest'
import type { UiButtonProps } from '..'
import { mount } from '@vue/test-utils'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'

it('передаёт нативные атрибуты и действие кнопки со слотом', async () => {
  const onClick = vi.fn()
  const attrs = { 'aria-pressed': false, onClick }
  const slots = { default: 'Тёмная тема' }
  const props: UiButtonProps = { variant: 'switch' }
  const options = { props, attrs, slots }
  const wrapper = mount(UiButton, options)

  assertAccessible(wrapper.element)
  expect(wrapper.text()).toBe(slots.default)
  expect(wrapper.get('.ui-button__track').attributes('aria-hidden')).toBe('true')
  expect(wrapper.attributes('type')).toBe('button')
  expect(wrapper.attributes('aria-pressed')).toBe('false')
  await wrapper.trigger('click')
  expect(onClick).toHaveBeenCalledOnce()
  assertAccessible(wrapper.element)
})

it('сохраняет подпись с декоративным значком и блокирует повторную отправку', async () => {
  const onClick = vi.fn()
  const props: UiButtonProps = { label: 'Далее', icon: 'chevron-right', type: 'submit' }
  const attrs = { onClick }
  const options = { props, attrs }
  const wrapper = mount(UiButton, options)
  const icon = wrapper.getComponent(UiIcon)

  assertAccessible(wrapper.element)
  expect(wrapper.text()).toBe(props.label)
  expect(wrapper.attributes('type')).toBe('submit')
  expect(icon.props('name')).toBe(props.icon)
  expect(icon.attributes('aria-hidden')).toBe('true')
  await wrapper.trigger('click')

  await wrapper.setProps({ busy: true })
  assertAccessible(wrapper.element)
  expect(wrapper.attributes('aria-busy')).toBe('true')
  expect(wrapper.attributes('disabled')).toBeDefined()
  await wrapper.trigger('click')

  await wrapper.setProps({ busy: false, disabled: true })
  assertAccessible(wrapper.element)
  expect(wrapper.attributes('aria-busy')).toBeUndefined()
  await wrapper.trigger('click')
  expect(onClick).toHaveBeenCalledOnce()

  await wrapper.setProps({ disabled: false })
  assertAccessible(wrapper.element)
  await wrapper.trigger('click')
  expect(onClick).toHaveBeenCalledTimes(2)
})
