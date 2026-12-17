import { AppProviders } from '..'
import { createPinia } from 'pinia'
import { AppShell } from '@/app/shell'
import { useError } from '@/shared/services'
import { ErrorBoundary } from '@/app/boundaries'
import { it, expect, onTestFinished } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { h, ref, nextTick, defineComponent } from 'vue'

it('сбрасывает ошибку при переходе в другую оболочку', async () => {
  const account = ref(false)

  /** Связывает тестовую кнопку с сервисом ошибок приложения. */
  function setup() {
    const errors = useError()

    /** Имитирует ошибку с текстом, который нельзя показывать пользователю. */
    function fail() {
      errors.report(new Error('private'))
    }

    return () => h('button', { onClick: fail }, 'Проверить')
  }

  const trigger = defineComponent({ setup })

  /** Показывает кабинет или кнопку вызова ошибки. */
  function renderPage() {
    if (account.value) {
      return h('main', 'Кабинет')
    }
    return h(trigger)
  }

  /** Помещает страницу в границу ошибок с ключом текущего маршрута. */
  function renderContent() {
    const props = { global: true, resetKey: account.value ? '/account' : '/' }
    return h(ErrorBoundary, props, { default: renderPage })
  }

  /** Выбирает оболочку для текущей страницы. */
  function renderShell() {
    const shell = account.value ? 'account' : 'default'
    return h(AppShell, { shell }, { default: renderContent })
  }

  /** Передаёт провайдерам ключ сброса ошибки при смене страницы. */
  function render() {
    const resetKey = account.value ? '/account' : '/'
    return h(AppProviders, { resetKey }, { default: renderShell })
  }

  const stubs = { RouterLink: RouterLinkStub }
  const wrapper = mount({ render }, { global: { stubs, plugins: [createPinia()] } })
  onTestFinished(() => wrapper.unmount())
  const button = wrapper.getComponent(trigger)
  await button.trigger('click')
  expect(wrapper.text()).not.toContain('private')
  expect(wrapper.find('[role="alert"]').exists()).toBe(true)
  expect(wrapper.find('header').exists()).toBe(true)

  account.value = true
  await nextTick()
  expect(wrapper.get('main').text()).toBe('Кабинет')
  expect(wrapper.find('[role="alert"]').exists()).toBe(false)
})
