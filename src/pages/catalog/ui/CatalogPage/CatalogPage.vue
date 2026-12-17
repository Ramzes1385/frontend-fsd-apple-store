<template>
  <main class="catalog-page">
    <CatalogWidget v-bind="props" />
  </main>
</template>

<script setup lang="ts">
import { CatalogWidget } from '@/widgets/catalog'
import type { CatalogPageProps } from './CatalogPage.types'

const props = defineProps<CatalogPageProps>()
</script>

<style scoped lang="scss" src="./CatalogPage.scss"></style>
