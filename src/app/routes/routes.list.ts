import { RouteNames } from './routes.names'
import type { RouteRecordRaw } from 'vue-router'

export const RoutePaths = {
  Home: '/',
  Catalog: '/catalog/:slug',
  Product: '/product/:slug',
  Info: '/info/:slug',
  Missing: '/:pathMatch(.*)*',
}

/** Загружает компонент главной страницы при переходе на неё. */
async function loadHomePage() {
  const { HomePage } = await import('@/pages/home')
  return HomePage
}

/** Загружает страницу CatalogPage при переходе по маршруту. */
async function loadCatalogPage() {
  const { CatalogPage } = await import('@/pages/catalog')
  return CatalogPage
}

/** Загружает страницу ProductPage при переходе по маршруту. */
async function loadProductPage() {
  const { ProductPage } = await import('@/pages/product')
  return ProductPage
}

/** Загружает страницу InfoPage при переходе по маршруту. */
async function loadInfoPage() {
  const { InfoPage } = await import('@/pages/info')
  return InfoPage
}

/** Загружает страницу MissingPage при переходе по маршруту. */
async function loadMissingPage() {
  const { MissingPage } = await import('@/pages/missing')
  return MissingPage
}

export const routes: RouteRecordRaw[] = [
  {
    name: RouteNames.Home,
    path: RoutePaths.Home,
    component: loadHomePage,
  },
  {
    name: RouteNames.Catalog,
    path: RoutePaths.Catalog,
    component: loadCatalogPage,
    props: true,
  },
  {
    name: RouteNames.Product,
    path: RoutePaths.Product,
    component: loadProductPage,
    props: true,
  },
  {
    name: RouteNames.Info,
    path: RoutePaths.Info,
    component: loadInfoPage,
    props: true,
  },
  {
    name: RouteNames.Missing,
    path: RoutePaths.Missing,
    component: loadMissingPage,
  },
]
