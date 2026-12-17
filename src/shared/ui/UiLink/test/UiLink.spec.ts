import { UiLink } from '..'
import { it, expect } from 'vitest'
import type { UiLinkProps } from '..'
import { mount } from '@vue/test-utils'
import { RouterLink, createRouter, createMemoryHistory } from 'vue-router'

it('сохраняет якорь и доступное имя ссылки пропуска', () => {
  const props: UiLinkProps = { href: '#content', variant: 'skip' }
  const slots = { default: 'Перейти к содержимому' }
  const components = { RouterLink, NuxtLink: RouterLink }
  const global = { components }
  const options = { props, slots, global }
  const wrapper = mount(UiLink, options)
  const link = wrapper.get('a')

  expect(link.attributes('href')).toBe('#content')
  expect(link.text()).toBe(slots.default)
  expect(link.attributes('aria-current')).toBeUndefined()
})

it('учитывает базовый путь и обозначает текущий маршрут', async () => {
  const history = createMemoryHistory('/shop/')
  const routes = [
    { path: '/', component: {} },
    { path: '/catalog', name: 'catalog', component: {} },
  ]
  const config = { history, routes }
  const router = createRouter(config)
  await router.push('/catalog')

  const props: UiLinkProps = { to: { name: 'catalog' }, variant: 'navigation' }
  const slots = { default: 'Каталог' }
  const components = { NuxtLink: RouterLink }
  const global = { plugins: [router], components }
  const options = { props, slots, global }
  const wrapper = mount(UiLink, options)
  const link = wrapper.get('a')

  expect(link.attributes('href')).toBe('/shop/catalog')
  expect(link.attributes('aria-current')).toBe('page')

  await router.push('/')
  expect(link.attributes('aria-current')).toBeUndefined()
})
