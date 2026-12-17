import { h, reactive } from 'vue'
import { createPinia } from 'pinia'
import { AppProviders } from '@/app/providers'
import { expect, it, onTestFinished } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { AppShell, type ShellOptions } from '@/app/shell'
import { CompactHeader, DefaultHeader } from '@/widgets/headers'
import { CompactFooter, DefaultFooter } from '@/widgets/footers'
import { assertAccessible } from 'portfolio-vue-tools/accessibility'
import { CenteredLayout, ContainerLayout, DefaultLayout } from '@/app/layouts'

/**
 * Монтирует оболочку с тестовой страницей и сервисами приложения.
 * @param options - Настройки частей оболочки.
 */
function mountShell(options: ShellOptions = {}) {
  const page = { default: () => h('main', 'Проекты') }
  const slots = { default: () => h(AppShell, options, page) }
  const stubs = { RouterLink: RouterLinkStub }
  const wrapper = mount(AppProviders, { slots, global: { stubs, plugins: [createPinia()] } })
  onTestFinished(() => wrapper.unmount())
  return wrapper
}

it('связывает пропуск навигации и возврат наверх с существующими областями', () => {
  const wrapper = mountShell()
  const skip = wrapper.get('a[href="#content"]')
  const content = wrapper.get('#content')
  const top = wrapper.get('#app-top')

  expect(skip.text()).toBe('Перейти к содержимому')
  expect(content.attributes('tabindex')).toBe('-1')
  expect(top.attributes('tabindex')).toBe('-1')
  expect(content.text()).toBe('Проекты')
  expect(wrapper.findAll('main')).toHaveLength(1)
  expect(wrapper.findComponent(DefaultLayout).exists()).toBe(true)
  expect(wrapper.findComponent(DefaultHeader).exists()).toBe(true)
  expect(wrapper.findComponent(DefaultFooter).exists()).toBe(true)
  expect(wrapper.find('aside').exists()).toBe(false)
})

it('при переходе между страницами обновляет макет и показывает компактную шапку', async () => {
  const options = reactive<ShellOptions>({ shell: 'catalog' })
  const wrapper = mountShell(options)
  const button = wrapper.get('.header__catalog')
  const pressed = button.attributes('aria-expanded')

  expect(wrapper.findComponent(ContainerLayout).exists()).toBe(true)
  expect(wrapper.find('aside nav').exists()).toBe(true)
  assertAccessible(wrapper.element)
  await button.trigger('click')
  expect(button.attributes('aria-expanded')).not.toBe(pressed)
  assertAccessible(wrapper.element)

  options.shell = 'account'
  await wrapper.vm.$nextTick()
  expect(wrapper.findComponent(CompactHeader).exists()).toBe(true)
  expect(wrapper.findComponent(CompactFooter).exists()).toBe(true)
  expect(wrapper.find('.header__catalog').exists()).toBe(false)
  assertAccessible(wrapper.element)
})

it('отключает все три области через null независимо от пресета', () => {
  const wrapper = mountShell({ shell: 'account', header: null, sidebar: null, footer: null })

  expect(wrapper.find('header, aside, footer').exists()).toBe(false)
  expect(wrapper.findComponent(ContainerLayout).exists()).toBe(true)
  expect(wrapper.get('main').text()).toBe('Проекты')
})

it('оставляет только центрированный контент при авторизации', () => {
  const wrapper = mountShell({ shell: 'auth' })

  expect(wrapper.find('header, aside, footer, a').exists()).toBe(false)
  expect(wrapper.findComponent(CenteredLayout).exists()).toBe(true)
  expect(wrapper.get('main').text()).toBe('Проекты')
})

it('переопределяет области и макет для одной страницы', () => {
  const wrapper = mountShell({
    shell: 'auth',
    header: 'compact',
    sidebar: 'default',
    contentLayout: 'default',
  })

  expect(wrapper.findComponent(CompactHeader).exists()).toBe(true)
  expect(wrapper.findComponent(DefaultLayout).exists()).toBe(true)
  expect(wrapper.find('aside nav').exists()).toBe(true)
  expect(wrapper.find('footer').exists()).toBe(false)
})
