<template>
  <section v-if="item" class="wrap stack product">
    <div class="breadcrumb">
      <UiLink variant="plain" to="/">Главная</UiLink> /
      <UiLink variant="plain" to="/catalog/iphone">iPhone</UiLink> / {{ item.name }}
    </div>
    <div class="product__main">
      <img :src="imageBase + item.image" :alt="item.name" width="400" height="490" />
      <div class="stack">
        <h1>{{ item.name }}</h1>
        <p class="muted">
          {{ item.available ? 'Есть в наличии' : 'Ожидается поступление' }} · Гарантия 1 год
        </p>
        <h3>Объём памяти</h3>
        <div class="row">
          <UiLink
            v-for="model in variants"
            :key="model.id"
            class="chip"
            variant="plain"
            :to="'/product/' + model.id"
            >{{ model.memory }}</UiLink
          >
        </div>
        <div class="row">
          <UiButton
            variant="plain"
            class="chip"
            :aria-pressed="shop.likes.includes(item.id)"
            @click="shop.toggle(shop.likes, item.id)"
            ><UiIcon name="heart" />В избранное</UiButton
          ><UiButton
            variant="plain"
            class="chip"
            :aria-pressed="shop.compare.includes(item.id)"
            @click="shop.toggle(shop.compare, item.id)"
            ><UiIcon name="compare" />Сравнить</UiButton
          >
        </div>
        <p class="product__price">
          {{ money(item.price) }} <del class="muted">{{ money(item.old) }}</del>
        </p>
        <UiButton variant="plain" class="action" @click="shop.buy(item)">{{ label }}</UiButton>
        <div v-if="item.available" class="row">
          <UiButton variant="plain" class="chip" @click="shop.open('quick', item)"
            >Купить в 1 клик</UiButton
          ><UiButton variant="plain" class="blue" @click="shop.open('lower', item)"
            >Хочу дешевле</UiButton
          ><UiButton variant="plain" class="blue" @click="shop.open('credit', item)"
            >Купить в кредит</UiButton
          >
        </div>
        <UiButton variant="plain" class="action outline" @click="shop.open('trade', item)"
          >Обменять по Trade-in</UiButton
        >
      </div>
    </div>
    <nav class="row" aria-label="Об устройстве">
      <UiLink
        v-for="link in links.slice(1)"
        :key="link.url"
        variant="plain"
        class="chip"
        :to="link.url"
        >{{ link.name }}</UiLink
      >
    </nav>
    <h2>Смотрите также</h2>
    <div class="tiles">
      <ProductCard v-for="related in similar" :key="related.id" :product="related" />
    </div>
  </section>
  <section v-else class="wrap">
    <h1>Товар не найден</h1>
    <UiLink to="/catalog/all">В каталог</UiLink>
  </section>
</template>

<script setup lang="ts">
import { imageBase } from '@/shared/images'
import { links, money } from '@/entities/shop'
import { ProductCard } from '@/features/shopping'
import { UiButton, UiLink, UiIcon } from '@/shared/ui'
import { useProductWidget } from './ProductWidget.composable'
import type { ProductWidgetProps } from './ProductWidget.types'
const props = defineProps<ProductWidgetProps>()
const { shop, item, label, variants, similar } = useProductWidget(props)
</script>

<style scoped lang="scss" src="./ProductWidget.scss"></style>
