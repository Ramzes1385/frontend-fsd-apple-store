import { defineStore } from 'pinia'
import { products } from './shop.data.ts'
import { computed, ref, watch } from 'vue'
import type { CartLine, Product, DialogName, Quantities } from './shop.types'

/** Объединяет выбор пользователя и состояние заказа для всех виджетов. */
export const useShopStore = defineStore('shop', () => {
  const likes = ref<string[]>([])
  const compare = ref<string[]>([])
  const quantities = ref<Quantities>({})
  const dialog = ref<DialogName>('')
  const current = ref(products[0]!)
  const city = ref('Москва')
  const location = computed(() => (city.value === 'Москва' ? 'Москве' : 'Санкт-Петербурге'))
  const lines = computed(() => {
    const result: CartLine[] = []
    for (const product of products) {
      const quantity = quantities.value[product.id]
      if (quantity) result.push({ product, quantity })
    }
    return result
  })
  const total = computed(() =>
    lines.value.reduce((sum, line) => sum + line.quantity * line.product.price, 0),
  )
  const count = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0))

  /**
   * Открывает окно для выбранного товара.
   * @param name - Вид окна.
   * @param product - Текущая модель.
   */
  function open(name: DialogName, product?: Product) {
    if (product) {
      current.value = product
    }
    dialog.value = name
  }

  /**
   * Изменяет количество доступных устройств.
   * @param product - Позиция каталога.
   * @param step - Изменение количества.
   */
  function change(product: Product, step: number) {
    if (!product.available) {
      return
    }
    const previous = quantities.value[product.id] ?? 0
    const next = Math.max(0, previous + step)
    quantities.value[product.id] = Math.min(99, next)
  }

  /**
   * Добавляет товар или открывает его в корзине.
   * @param product - Выбранная модель.
   */
  function buy(product: Product) {
    if (!product.available) {
      open('notify', product)
      return
    }

    if (quantities.value[product.id]) {
      open('cart', product)
      return
    }
    change(product, 1)
    open('added', product)
  }

  /**
   * Обновляет список выбранных товаров.
   * @param list - Избранное или сравнение.
   * @param id - Код товара.
   */
  function toggle(list: string[], id: string) {
    const index = list.indexOf(id)
    if (index < 0) {
      list.push(id)
    } else {
      list.splice(index, 1)
    }
  }
  try {
    for (const product of products) {
      const key = 'store:' + product.id
      const amount = Number(localStorage.getItem(key))
      if (Number.isInteger(amount)) {
        change(product, amount)
      }

      if (localStorage.getItem(key + ':like')) {
        likes.value.push(product.id)
      }

      if (localStorage.getItem(key + ':compare')) {
        compare.value.push(product.id)
      }
    }
  } catch {
    quantities.value = {}
  }
  watch(
    [quantities, likes, compare],
    () => {
      try {
        for (const product of products) {
          const key = 'store:' + product.id
          const amount = quantities.value[product.id] ?? 0
          localStorage.setItem(key, String(amount))
          localStorage.setItem(key + ':like', likes.value.includes(product.id) ? '1' : '')
          localStorage.setItem(key + ':compare', compare.value.includes(product.id) ? '1' : '')
        }
      } catch {
        return
      }
    },
    { deep: true },
  )
  return {
    city,
    location,
    likes,
    compare,
    quantities,
    lines,
    count,
    total,
    current,
    dialog,
    change,
    buy,
    toggle,
    open,
  }
})
