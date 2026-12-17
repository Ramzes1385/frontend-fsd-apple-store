<template>
  <article class="card" itemscope itemtype="https://schema.org/Product">
    <div class="space card__actions">
      <UiLink variant="plain" to="/info/reviews" class="row blue" aria-label="Отзывы, оценка 4 из 5"
        ><UiIcon v-for="i in 5" :key="i" name="star" /><span>(14)</span></UiLink
      >
      <div class="row">
        <UiButton
          variant="plain"
          aria-label="В избранное"
          :aria-pressed="shop.likes.includes(product.id)"
          @click="shop.toggle(shop.likes, product.id)"
        >
          <UiIcon name="heart" />
        </UiButton>
        <UiButton
          variant="plain"
          aria-label="Сравнить"
          :aria-pressed="shop.compare.includes(product.id)"
          @click="shop.toggle(shop.compare, product.id)"
        >
          <UiIcon name="compare" />
        </UiButton>
      </div>
    </div>
    <UiLink variant="plain" class="card__link" :to="'/product/' + product.id" itemprop="url"
      ><h3 itemprop="name">{{ product.name }}</h3>
      <img
        itemprop="image"
        :src="imageBase + product.image"
        :alt="product.name"
        loading="lazy"
        width="266"
        height="288"
    /></UiLink>
    <div class="space muted card__status">
      <span :class="{ card__sold: !product.available }">{{
        product.available ? 'Есть в наличии' : 'Ожидается поступление'
      }}</span><span v-if="product.available">Гарантия 1 год</span>
    </div>
    <div class="card__price" itemprop="offers" itemscope itemtype="https://schema.org/Offer">
      <meta itemprop="priceCurrency" content="RUB" /><meta
        itemprop="price"
        :content="String(product.price)"
      />
      <link
        itemprop="availability"
        :href="product.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'"
      />
      <div v-if="product.available" class="space">
        <del class="muted">{{ money(product.old) }}</del><strong>{{ money(product.price) }}</strong>
      </div>
      <p v-else class="muted">Мы можем сообщить вам, когда товар появится в наличии</p>
      <UiButton
        variant="plain"
        class="action"
        :aria-label="
          !product.available
            ? 'Сообщить о поступлении'
            : shop.quantities[product.id]
              ? 'В корзине'
              : 'В корзину'
        "
        :class="{ green: shop.quantities[product.id], outline: !product.available }"
        @click="shop.buy(product)"
      >
        <UiIcon v-if="product.available" name="cart" /><span v-if="!product.available"
          >Сообщить о поступлении</span
        ><template v-else
          ><span class="card__buy">{{
            shop.quantities[product.id] ? 'в корзине' : 'в корзину'
          }}</span
          ><span class="card__compact">{{ money(product.price) }}</span></template
        >
      </UiButton>
    </div>
    <div v-if="product.available" class="space card__extras">
      <UiButton variant="plain" class="blue" @click="shop.open('lower', product)"
        >Хочу дешевле</UiButton
      ><UiButton variant="plain" class="muted" @click="shop.open('quick', product)"
        >Купить в 1 клик</UiButton
      >
    </div>
  </article>
</template>

<script setup lang="ts">
import { imageBase } from '@/shared/images'
import { money, useShopStore } from '@/entities/shop'
import { UiIcon, UiButton, UiLink } from '@/shared/ui'
import type { ProductCardProps } from './ProductCard.types'
defineProps<ProductCardProps>()
const shop = useShopStore()
</script>

<style scoped lang="scss" src="./ProductCard.scss"></style>
