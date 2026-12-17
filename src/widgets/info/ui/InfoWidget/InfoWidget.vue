<template>
  <section class="wrap stack info">
    <div class="breadcrumb"><UiLink variant="plain" to="/">Главная</UiLink> / {{ title }}</div>
    <h1>{{ title }}</h1>
    <div v-if="slug === 'contacts'" class="stack">
      <h2>Москва, ул. Барклая, 8</h2>
      <UiLink href="tel:+78125619662">+7 812 561 96 62</UiLink>
      <p>Ежедневно с 10:00 до 21:00</p>
      <UiLink href="https://yandex.ru/maps/?text=Москва%20Барклая%208">Посмотреть на карте</UiLink>
    </div>
    <template v-else-if="slug === 'reviews'"
      ><article v-for="review in reviews" :key="review.name" class="stack">
        <h3>{{ review.name }}</h3>
        <div><UiIcon v-for="i in 5" :key="i" name="star" /></div>
        <p>{{ review.text }}</p>
      </article></template
    >
    <div v-else class="info__body">
      <div class="stack">
        <article v-for="part in parts" :key="part.title" class="stack">
          <h2>{{ part.title }}</h2>
          <p>{{ part.text }}</p>
        </article>
      </div>
      <img v-if="parts.length" :src="imageBase + slug + '.png'" width="240" alt="" />
    </div>
    <div class="row">
      <UiButton class="action" variant="plain" @click="shop.open('callback')"
        >Заказать звонок</UiButton
      ><UiLink class="action outline" variant="plain" to="/catalog/all">В каталог</UiLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { imageBase } from '@/shared/images'
import { UiButton, UiLink, UiIcon } from '@/shared/ui'
import { useInfoWidget } from './InfoWidget.composable'
import type { InfoWidgetProps } from './InfoWidget.types'
const props = defineProps<InfoWidgetProps>()
const { shop, title, parts, reviews } = useInfoWidget(props)
</script>

<style scoped lang="scss" src="./InfoWidget.scss"></style>
