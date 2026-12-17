<template>
  <main class="product-page">
    <ProductWidget v-bind="props" />
  </main>
</template>

<script setup lang="ts">
import { ProductWidget } from '@/widgets/product'
import type { ProductPageProps } from './ProductPage.types'

const props = defineProps<ProductPageProps>()
</script>

<style scoped lang="scss" src="./ProductPage.scss"></style>
