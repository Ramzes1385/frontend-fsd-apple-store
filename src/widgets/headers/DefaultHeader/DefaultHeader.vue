<template>
  <header class="header" @keydown.esc="close" @focusout="leave">
    <div class="header__strip">
      <div class="wrap space">
        <div class="row">
          Ваш город:
          <UiButton variant="plain" class="row blue" @click="shop.open('city')">
            {{ shop.city }} <UiIcon name="down" />
          </UiButton>
        </div>
        <div class="row">
          <UiLink
            variant="plain"
            class="social"
            href="https://wa.me/78125619662"
            aria-label="WhatsApp"
            ><UiIcon name="whatsapp" /></UiLink
          ><UiLink
            variant="plain"
            class="social"
            aria-label="Telegram"
            href="https://t.me/+78125619662"
            ><UiIcon name="telegram" /></UiLink
          ><UiLink variant="plain" class="social" to="/info/contacts" aria-label="Контакты магазина"
            ><img :src="imageBase + 'vk.png'" alt=""
          /></UiLink>
        </div>
      </div>
    </div>
    <div class="wrap header__main space">
      <UiLink variant="plain" to="/" class="brand blue" :aria-label="title"
        ><UiIcon name="apple"
      /></UiLink>
      <nav class="header__nav space" aria-label="Разделы">
        <UiLink variant="plain" to="/catalog/all">Весь каталог</UiLink
        ><UiLink variant="plain" v-for="link in links" :key="link.url" :to="link.url" class="row"
          ><UiIcon v-if="link.name === 'Акции'" name="fire" />{{ link.name }}</UiLink
        >
      </nav>
      <UiButton
        variant="plain"
        class="header__mobile-search"
        aria-label="Поиск"
        @click="openSearch"
      >
        <UiIcon name="search" /><span>Поиск по каталогу товаров</span>
      </UiButton>
      <div class="header__phone">
        <UiLink variant="plain" class="row" href="tel:+78125619662" aria-label="Позвонить в магазин"
          ><UiIcon name="call" /><span>+7 812 561 96 62</span></UiLink
        ><UiButton variant="plain" class="blue" @click="shop.open('callback')"
          >Вам перезвонить?</UiButton
        >
      </div>
      <UiButton
        variant="plain"
        class="header__burger"
        aria-label="Меню"
        :aria-expanded="panel === 'menu'"
        @click="toggle('menu')"
      >
        <UiIcon name="menu" />
      </UiButton>
    </div>
    <div class="wrap header__tools space">
      <UiButton
        variant="plain"
        class="action header__catalog"
        :aria-expanded="panel === 'catalog'"
        @click="toggle('catalog')"
      >
        <UiIcon name="more" />Каталог товаров
      </UiButton>
      <div class="header__search" :class="{ header__search_open: panel === 'search' }">
        <UiIcon name="search" /><UiField
          v-model="query"
          kind="search"
          label="Поиск по каталогу товаров"
          @focusin="panel = 'search'"
          @input="panel = 'search'"
          @keydown.enter="submit"
        />
        <div v-if="panel === 'search'" class="header__results stack">
          <UiLink
            variant="plain"
            v-for="item in matches"
            :key="item.id"
            class="row"
            :to="'/product/' + item.id"
            @click="close"
            ><img width="58" height="64" :src="imageBase + item.image" alt="" /><span
              >{{ item.name }}<br /><b>{{ money(item.price) }}</b></span
            ><span class="blue">Подробнее</span></UiLink
          >
          <p v-if="!matches.length">Ничего не найдено</p>
          <UiButton variant="plain" class="chip" @click="close">Закрыть поиск</UiButton>
        </div>
      </div>
      <UiLink variant="plain" class="square" to="/catalog/favorites" aria-label="Избранное"
        ><UiIcon name="heart" /><sup v-if="shop.likes.length">{{ shop.likes.length }}</sup></UiLink
      >
      <UiLink variant="plain" class="square" to="/catalog/compare" aria-label="Сравнение"
        ><UiIcon name="compare" /><sup v-if="shop.compare.length">{{
          shop.compare.length
        }}</sup></UiLink
      >
      <UiButton
        variant="plain"
        class="action header__basket"
        aria-label="Корзина"
        @click="shop.open('cart')"
      >
        <UiIcon name="bag" />в корзине <b>{{ shop.count }}</b>
      </UiButton>
    </div>
    <nav
      v-if="panel === 'menu' || panel === 'catalog'"
      class="header__panel stack"
      aria-label="Выбор раздела"
    >
      <UiLink variant="plain" class="chip" to="/catalog/all" @click="close">Весь каталог</UiLink>
      <template v-if="panel === 'catalog'"
        ><UiLink
          variant="plain"
          v-for="cat in categories"
          :key="cat.icon"
          class="chip"
          :to="'/catalog/' + cat.icon"
          @click="close"
          >{{ cat.name }}</UiLink
        ></template
      >
      <template v-else
        ><UiLink
          variant="plain"
          v-for="link in links"
          :key="link.url"
          :to="link.url"
          class="chip"
          @click="close"
          >{{ link.name }}</UiLink
        ><UiButton variant="plain" class="action" @click="callback"
          >Вам перезвонить?</UiButton
        ></template
      >
    </nav>
    <nav class="wrap header__cats space" aria-label="Категории">
      <UiLink
        variant="plain"
        v-for="cat in categories"
        :key="cat.icon"
        class="row"
        :to="'/catalog/' + cat.icon"
        ><UiIcon :name="cat.icon" />{{ cat.name }}</UiLink
      >
      <UiLink variant="plain" class="header__promo row" to="/product/14-pro-max-128"
        ><img :src="imageBase + 'pro.jpg'" width="50" alt="" />iPhone 14 Pro Max<UiIcon
          name="arrow"
      /></UiLink>
    </nav>
    <nav class="header__tabs" aria-label="Покупки">
      <UiButton variant="plain" @click="toggle('catalog')"
        ><UiIcon name="catalog" />каталог</UiButton
      >
      <UiButton variant="plain" @click="shop.open('cart')">
        <UiIcon name="bag" />корзина {{ shop.count || '' }}
      </UiButton>
      <UiLink variant="plain" to="/catalog/favorites"><UiIcon name="heart" />избранное</UiLink>
      <UiLink variant="plain" to="/catalog/compare"><UiIcon name="compare" />сравнение</UiLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { imageBase } from '@/shared/images'
import { links, categories, money } from '@/entities/shop'
import { useDefaultHeader } from './DefaultHeader.composable'
import { UiIcon, UiField, UiButton, UiLink } from '@/shared/ui'
import type { DefaultHeaderProps } from './DefaultHeader.types'
withDefaults(defineProps<DefaultHeaderProps>(), { title: 'iStoreApple — на главную' })
const { panel, shop, query, matches, openSearch, submit, toggle, close, leave, callback } =
  useDefaultHeader()
</script>

<style scoped lang="scss" src="./DefaultHeader.scss"></style>
