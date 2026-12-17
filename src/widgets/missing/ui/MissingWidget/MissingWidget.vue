<template>
  <section class="missing">
    <h1>{{ title }}</h1>
    <p>Кажется, такой страницы больше не существует.</p>
    <UiLink variant="plain" class="action" to="/">Вернуться на главную</UiLink>
    <div>
      <img :src="imageBase + 'missing.png'" alt="" width="456" height="456" /><strong>404</strong>
    </div>
  </section>
</template>

<script setup lang="ts">
import { UiLink } from '@/shared/ui'
import { imageBase } from '@/shared/images'
import type { MissingWidgetProps } from './MissingWidget.types'
withDefaults(defineProps<MissingWidgetProps>(), { title: 'Ошибка 404' })
</script>

<style scoped lang="scss" src="./MissingWidget.scss"></style>
