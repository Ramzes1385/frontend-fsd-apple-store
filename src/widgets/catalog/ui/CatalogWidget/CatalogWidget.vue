<template>
  <section class="wrap stack catalog">
    <div class="breadcrumb"><UiLink variant="plain" to="/">Главная</UiLink> / {{ title }}</div>
    <h1>{{ title }}</h1>
    <div v-if="items.length || storage !== 'Все' || inStock" class="space catalog__filter">
      <div class="row">
        <UiButton
          v-for="size in sizes"
          :key="size"
          variant="plain"
          class="chip"
          :aria-pressed="storage === size"
          @click="storage = size"
          >{{ size }}</UiButton
        >
        <UiButton class="chip" variant="plain" :aria-pressed="inStock" @click="inStock = !inStock"
          >В наличии</UiButton
        >
      </div>
      <UiSelect v-model="sort" label="Сортировка" :options="sorting" />
    </div>
    <div v-if="slug === 'compare' && items.length" class="catalog__comparison">
      <table>
        <caption>
          Сравнение моделей
        </caption>
        <thead>
          <tr>
            <th>Модель</th>
            <th>Память</th>
            <th>Цена</th>
            <th>Наличие</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="model in items" :key="model.id">
            <th scope="row">
              <UiLink variant="plain" :to="'/product/' + model.id">{{ model.name }}</UiLink>
            </th>
            <td>{{ model.memory }}</td>
            <td>{{ money(model.price) }}</td>
            <td>{{ model.available ? 'В наличии' : 'Ожидается' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="items.length" class="tiles">
      <ProductCard v-for="item in items" :key="item.id" :product="item" />
    </div>
    <div v-else class="stack catalog__empty">
      <h2>{{ empty }}</h2>
      <p>Попробуйте другие параметры или откройте весь каталог.</p>
      <UiButton v-if="storage !== 'Все' || inStock" variant="plain" class="chip" @click="reset"
        >Сбросить фильтры</UiButton
      >
      <UiLink variant="plain" class="action" to="/catalog/all">Весь каталог</UiLink>
      <UiButton v-if="category" variant="plain" class="blue" @click="shop.open('callback')"
        >Уточнить наличие</UiButton
      >
    </div>
  </section>
</template>

<script setup lang="ts">
import { money } from '@/entities/shop'
import { ProductCard } from '@/features/shopping'
import { UiButton, UiLink, UiSelect } from '@/shared/ui'
import { useCatalogWidget } from './CatalogWidget.composable'
import type { CatalogWidgetProps } from './CatalogWidget.types'
const props = defineProps<CatalogWidgetProps>()
const { shop, items, title, sizes, sorting, storage, sort, inStock, empty, category, reset } =
  useCatalogWidget(props)
</script>

<style scoped lang="scss" src="./CatalogWidget.scss"></style>
