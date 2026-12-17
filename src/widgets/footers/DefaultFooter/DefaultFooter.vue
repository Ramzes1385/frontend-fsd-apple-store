<template>
  <footer class="wrap footer">
    <div class="stack muted">
      <UiLink variant="plain" to="/" class="blue" :aria-label="title"
        ><UiIcon name="apple" /></UiLink
      >© 2013–2022<br />Продажа iPhone в МСК<small
        >Сайт не является публичной офертой. Информация на сайте носит ознакомительный
        характер.</small
      >
    </div>
    <nav class="stack" aria-label="Информация">
      <UiLink variant="plain" v-for="item in links" :key="item.url" :to="item.url">{{
        item.name
      }}</UiLink><UiButton variant="plain" class="blue" @click="shop.open('trade')"
        >Trade-in</UiButton
      >
    </nav>
    <nav class="stack" aria-label="Товары">
      <UiLink
        variant="plain"
        v-for="item in categories"
        :key="item.icon"
        :to="'/catalog/' + item.icon"
        >{{ item.name }}</UiLink
      >
    </nav>
    <div class="stack">
      <UiLink variant="plain" href="tel:+78127048697">+7 812 704 86 97</UiLink
      ><small>Бесплатная консультация<br />С 10:00 до 21:00, без выходных</small
      ><UiButton variant="plain" class="blue" @click="shop.open('callback')"
        >Заказать звонок</UiButton
      ><UiLink variant="plain" to="/info/contacts">Москва, ул. Барклая, 8</UiLink
      ><UiLink variant="plain" href="#app-top">Наверх ↑</UiLink>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { UiIcon, UiButton, UiLink } from '@/shared/ui'
import type { DefaultFooterProps } from './DefaultFooter.types'
import { links, categories, useShopStore } from '@/entities/shop'
withDefaults(defineProps<DefaultFooterProps>(), { title: 'iStoreApple' })
const shop = useShopStore()
</script>

<style scoped lang="scss" src="./DefaultFooter.scss"></style>
