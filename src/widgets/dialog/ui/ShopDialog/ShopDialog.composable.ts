import { phoneSchema } from '@/shared/validation'
import { object, string, ValidationError } from 'yup'
import { money, useShopStore } from '@/entities/shop'
import type { Errors, FormValues } from './ShopDialog.types'
import { computed, ref, useTemplateRef, onMounted, watch, nextTick } from 'vue'
const terms = ['2', '6', '12', '18', '24', '36']
const cities = ['Москва', 'Санкт-Петербург']
const titles = {
  '': '',
  cart: 'Оформление заказа',
  added: 'Добавлен в корзину',
  city: 'Выберите город',
  callback: 'Закажите обратный звонок',
  lower: 'Нашли дешевле?',
  quick: 'Купить в 1 клик',
  credit: 'Купить в кредит',
  trade: 'Обменяйте старое устройство по Trade-in',
  notify: 'Сообщить о поступлении',
  done: 'Заявка заполнена',
  order: 'Заказ сформирован',
  subscribe: 'Скидка 10%',
}

/** Управляет нативным окном, проверкой полей и локальным результатом. */
export function useShopDialog() {
  const shop = useShopStore()
  const dialog = useTemplateRef<HTMLDialogElement>('dialog')
  const errors = ref<Errors>({})
  const form = ref<FormValues>({
    phone: '',
    email: '',
    address: '',
    url: '',
    device: '',
    age: '',
    payment: 'Картой при получении',
    delivery: 'Доставка',
    bank: 'Сбербанк',
    months: '12',
    debt: 'Нет',
  })
  const heading = computed(() =>
    shop.dialog === 'cart' && !shop.count ? 'В корзине пока ничего нет' : titles[shop.dialog],
  )
  const showProduct = computed(() =>
    ['added', 'quick', 'credit', 'notify', 'lower'].includes(shop.dialog),
  )
  const action = computed(() => (shop.dialog === 'cart' ? 'Оформить заказ' : 'Оставить заявку'))
  const message = computed(() => {
    if (shop.dialog === 'subscribe') {
      return 'Номер проверен. Рассылка и выдача скидок пока не подключены.'
    }

    if (shop.dialog === 'order') {
      return 'Вы прошли все шаги оформления. Данные не отправлены, деньги не списаны.'
    }
    return 'Проверка пройдена. Данные не отправлены в магазин.'
  })
  const payment = computed(() => {
    const months = Number(form.value.months)
    const amount = Math.ceil(shop.current.price / months)
    return money(amount)
  })

  /** Закрывает окно и возвращает фокус. */
  function close() {
    dialog.value?.close()
    shop.open('')
  }

  /**
   * Закрывает окно при нажатии на затемнение.
   * @param event - Координаты нажатия.
   */
  function outside(event: MouseEvent) {
    const box = dialog.value?.getBoundingClientRect()
    if (!box) {
      return
    }

    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    ) {
      close()
    }
  }

  /**
   * Сохраняет выбранный город.
   * @param city - Город витрины.
   */
  function choose(city: string) {
    shop.city = city
    close()
  }

  /** Проверяет видимые поля и показывает все ошибки без очистки ввода. */
  async function submit() {
    const cart = shop.dialog === 'cart'
    const credit = shop.dialog === 'credit'
    const delivery = cart && form.value.delivery === 'Доставка'
    const required = string().trim().required('Заполните поле')
    const schema = object({
      phone: phoneSchema,
      email: cart ? required.email('Проверьте адрес почты') : string(),
      address: delivery ? required.min(5, 'Укажите улицу и дом') : string(),
      device: shop.dialog === 'trade' ? required : string(),
      url: shop.dialog === 'lower' ? required.url('Введите ссылку с https://') : string(),
      age: credit ? required.matches(/^(1[89]|[2-9]\d)$/, 'Укажите возраст от 18 до 99') : string(),
      months: required.oneOf(terms),
      bank: required,
      debt: required,
      payment: required,
      delivery: required,
    })
    errors.value = {}
    try {
      schema.validateSync(form.value, { abortEarly: false })
    } catch (error) {
      if (!(error instanceof ValidationError)) {
        throw error
      }
      for (const failure of error.inner) {
        if (failure.path) {
          errors.value[failure.path] =
            failure.path === 'phone' ? 'Введите телефон полностью' : failure.message
        }
      }
      await nextTick()
      const first = dialog.value?.querySelector('[aria-invalid="true"]')
      if (first instanceof HTMLElement) {
        first.focus()
      }
      return
    }

    if (cart) shop.quantities = {}
    shop.open(cart || shop.dialog === 'quick' ? 'order' : 'done')
  }

  /** Переносит фокус к заголовку после смены содержимого. */
  async function focusTitle() {
    await nextTick()
    const title = dialog.value?.querySelector('h2')
    title?.focus()
  }
  onMounted(() => {
    dialog.value?.showModal()
    void focusTitle()
  })
  watch(() => shop.dialog, focusTitle)
  return {
    shop,
    form,
    errors,
    heading,
    terms,
    payment,
    action,
    showProduct,
    submit,
    choose,
    cities,
    message,
    close,
    outside,
  }
}
