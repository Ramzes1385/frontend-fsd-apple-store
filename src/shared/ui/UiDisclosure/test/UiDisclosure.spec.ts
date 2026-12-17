import { UiDisclosure } from '..'
import { expect, it } from 'vitest'
import { UiIcon } from '../../UiIcon'
import { mount } from '@vue/test-utils'

it('раскрывает содержимое и сохраняет доступное имя', async () => {
  const props = { label: 'Доставка' }
  const slots = { default: 'Завтра' }
  const options = { props, slots }
  const wrapper = mount(UiDisclosure, options)
  const toggle = wrapper.get('summary')
  const icon = wrapper.getComponent(UiIcon)

  expect(toggle.text()).toBe(props.label)
  expect(icon.attributes('aria-hidden')).toBe('true')
  expect(wrapper.attributes('open')).toBeUndefined()
  await toggle.trigger('click')
  expect(wrapper.attributes('open')).toBeDefined()
  expect(wrapper.text()).toContain(slots.default)
  await toggle.trigger('click')
  expect(wrapper.attributes('open')).toBeUndefined()
})
