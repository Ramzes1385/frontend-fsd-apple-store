import { useRouter } from 'vue-router'
import { search, useShopStore } from '@/entities/shop'
import { computed, ref, watch, nextTick, onMounted, onUnmounted } from 'vue'

/** Управляет раскрытием меню, поиском и переходом в каталог. */
export function useDefaultHeader() {
  const panel = ref('')
  const query = ref('')

  const shop = useShopStore()
  const router = useRouter()
  const matches = computed(() => {
    const result = search(query.value)
    return result.slice(0, 5)
  })

  /** Закрывает активную панель. */
  function close() {
    panel.value = ''
  }

  /** Открывает форму звонка после закрытия меню. */
  function callback() {
    close()
    shop.open('callback')
  }

  /**
   * Переключает раздел меню.
   * @param name - Выбранный раздел.
   */
  function toggle(name: string) {
    panel.value = panel.value === name ? '' : name
  }

  /** Открывает поиск и переводит фокус в поле. */
  async function openSearch() {
    panel.value = 'search'
    await nextTick()
    const input = document.querySelector('.header__search input')
    if (input instanceof HTMLElement) input.focus()
  }

  /** Показывает все результаты по запросу. */
  function submit() {
    const q = query.value.trim()
    close()
    void router.push({ path: '/catalog/all', query: { q } })
  }

  /**
   * Закрывает панели при уходе из шапки.
   * @param event - Изменение фокуса.
   */
  function leave(event: FocusEvent) {
    const root = event.currentTarget
    const target = event.relatedTarget
    if (root instanceof Element && target instanceof Node && !root.contains(target)) {
      close()
    }
  }

  /**
   * Закрывает меню при нажатии за его пределами.
   * @param event - Нажатие на странице.
   */
  function outside(event: Event) {
    const target = event.target
    if (target instanceof Element && !target.closest('.header')) {
      close()
    }
  }
  if (router) {
    watch(() => router.currentRoute.value.fullPath, close)
  }
  onMounted(() => document.addEventListener('pointerdown', outside))
  onUnmounted(() => document.removeEventListener('pointerdown', outside))
  return { panel, shop, query, matches, openSearch, submit, toggle, close, leave, callback }
}
