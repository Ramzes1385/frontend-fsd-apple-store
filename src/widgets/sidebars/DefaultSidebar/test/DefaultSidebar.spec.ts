import { it, expect } from 'vitest'
import { DefaultSidebar } from '..'
import { mount, RouterLinkStub } from '@vue/test-utils'

it('показывает навигацию и возвращает на главную', () => {
  const stubs = { RouterLink: RouterLinkStub }
  const wrapper = mount(DefaultSidebar, { global: { stubs } })
  const navigation = wrapper.get('nav')
  const home = wrapper.getComponent(RouterLinkStub)

  expect(navigation.attributes('aria-label')).toBe('Навигация по сайту')
  expect(home.text()).toBe('Главная')
  expect(home.props('to')).toBe('/')
})

it('показывает заданные владельцем разделы', () => {
  const links = [{ label: 'Проекты', to: '/projects' }]
  const stubs = { RouterLink: RouterLinkStub }
  const wrapper = mount(DefaultSidebar, { props: { links }, global: { stubs } })
  const project = wrapper.getComponent(RouterLinkStub)

  expect(project.text()).toBe('Проекты')
  expect(project.props('to')).toBe('/projects')
})
