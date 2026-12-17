import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import type { Product } from '@/entities/shop'
import type { CatalogWidgetProps } from './CatalogWidget.types'
import { search, categories, useShopStore } from '@/entities/shop'
const sizes = ['Все', '128 ГБ', '256 ГБ', '512 ГБ']
const sorting = ['По популярности', 'Сначала дешевле', 'Сначала дороже']

/**
 * Отбирает товары раздела и сортирует копию списка.
 * @param props - Раздел из адреса страницы.
 */
export function useCatalogWidget(props: CatalogWidgetProps) {
  const shop = useShopStore()
  const route = useRoute()
  const storage = ref('Все')
  const sort = ref('По популярности')
  const inStock = ref(false)
  const category = computed(() => categories.find((item) => item.icon === props.slug))
  const query = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''))
  const title = computed(() => {
    switch (props.slug) {
      case 'favorites':
        return 'Избранное'
      case 'compare':
        return 'Сравнение'
      case 'sale':
        return 'Акции'
      case 'all':
        return query.value ? 'Поиск «' + query.value + '»' : 'Весь каталог'
      default:
        return category.value?.name ?? 'Раздел не найден'
    }
  })
  const empty = computed(() => {
    if (props.slug === 'favorites' && !shop.likes.length) {
      return 'В избранном пока ничего нет'
    }

    if (props.slug === 'compare' && !shop.compare.length) {
      return 'Добавьте товары для сравнения'
    }
    return 'Товары не найдены'
  })

  /**
   * Проверяет вхождение в текущую выборку.
   * @param item - Товар из результатов поиска.
   */
  function matches(item: Product) {
    if (inStock.value && !item.available) {
      return false
    }

    if (storage.value !== 'Все' && !item.name.includes(storage.value)) {
      return false
    }
    switch (props.slug) {
      case 'favorites':
        return shop.likes.includes(item.id)
      case 'compare':
        return shop.compare.includes(item.id)
      case 'sale':
        return item.price < 95000
      case 'all':
        return true
      default:
        return item.category === props.slug
    }
  }

  /**
   * Упорядочивает товары по выбранной цене.
   * @param left - Первый товар.
   * @param right - Второй товар.
   */
  function byPrice(left: Product, right: Product) {
    return sort.value === 'Сначала дешевле' ? left.price - right.price : right.price - left.price
  }
  const items = computed(() => {
    const result = search(query.value)
    const list = result.filter(matches)
    if (sort.value !== sorting[0]) list.sort(byPrice)
    return list
  })

  /** Сбрасывает фильтры к полному списку. */
  function reset() {
    storage.value = 'Все'
    inStock.value = false
  }
  return { shop, items, title, sizes, sorting, storage, sort, inStock, empty, category, reset }
}
