<template>
  <main class="home-page">
    <HomeWidget v-bind="props" />
  </main>
</template>

<script setup lang="ts">
import { HomeWidget } from '@/widgets/home'
import type { HomePageProps } from './HomePage.types'

const props = defineProps<HomePageProps>()
</script>

<style scoped lang="scss" src="./HomePage.scss"></style>
