<template>
  <div class="home">
    <PromoSlider />
    <h1>{{ title || 'купить iPhone в ' + shop.location }}</h1>
    <template v-for="group in groups" :key="group.name">
      <section class="wrap home__group">
        <h2 class="blue">{{ group.name }}</h2>
        <div class="tiles">
          <ProductCard v-for="item in group.items" :key="item.id" :product="item" />
        </div>
      </section>
      <template v-if="group.name === 'Самое популярное'">
        <template v-for="part in 2" :key="part">
          <section class="wrap home__about">
            <h2>Новые модели Айфонов по выгодным ценам</h2>
            <p>{{ copy }}</p>
          </section>
          <section v-if="part === 1" class="home__pro">
            <div class="wrap row">
              <img
                :src="imageBase + 'pro.jpg'"
                width="246"
                height="619"
                alt="iPhone 14 Pro Max"
                loading="lazy"
              />
              <div>
                <h2>iPhone 14 Pro Max</h2>
                <p>по лучшей цене в {{ shop.location }}</p>
                <UiLink variant="plain" class="action" to="/product/14-pro-max-128"
                  >подробнее</UiLink
                >
              </div>
            </div>
          </section>
        </template></template
      >
    </template>
    <section class="wrap home__benefits">
      <h2>Наши преимущества</h2>
      <div class="home__list">
        <article v-for="benefit in benefits" :key="benefit.image">
          <img
            :src="imageBase + benefit.image + '.png'"
            loading="lazy"
            alt=""
            width="160"
            height="160"
          />
          <h3>{{ benefit.name }}</h3>
          <p>{{ benefit.text }}</p>
          <UiLink variant="plain" class="action outline" :to="benefit.url">Подробнее</UiLink>
        </article>
      </div>
    </section>
    <section class="home__mail">
      <div class="wrap row">
        <div class="home__art">
          <img :src="imageBase + 'letters.png'" loading="lazy" alt="" /><img
            :src="imageBase + 'letter-phone.png'"
            loading="lazy"
            alt=""
          /><img :src="imageBase + 'letter.png'" loading="lazy" alt="" />
        </div>
        <div class="home__subscribe">
          <h2>Подписка на рассылку акций!</h2>
          <p>Подпишитесь на рассылку, чтобы узнавать о всех акциях первым</p>
          <form class="home__form" novalidate @submit.prevent="subscribe">
            <h3>Скидка 10%</h3>
            <p>на первую покупку за подписку</p>
            <div class="row">
              <UiField v-model="phone" label="Ваш телефон" kind="tel" :error="error" /><UiButton
                type="submit"
                variant="plain"
                class="action"
                >подписаться
              </UiButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { PromoSlider } from './ui'
import { imageBase } from '@/shared/images'
import { ProductCard } from '@/features/shopping'
import { UiField, UiButton, UiLink } from '@/shared/ui'
import { useHomeWidget } from './HomeWidget.composable'
import type { HomeWidgetProps } from './HomeWidget.types'
defineProps<HomeWidgetProps>()
const { shop, groups, copy, benefits, phone, error, subscribe } = useHomeWidget()
</script>

<style scoped lang="scss" src="./HomeWidget.scss"></style>
