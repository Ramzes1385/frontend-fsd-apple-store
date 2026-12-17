<template>
  <main class="missing-page">
    <MissingWidget v-bind="props" />
  </main>
</template>

<script setup lang="ts">
import { MissingWidget } from '@/widgets/missing'
import type { MissingPageProps } from './MissingPage.types'

const props = defineProps<MissingPageProps>()
</script>

<style scoped lang="scss" src="./MissingPage.scss"></style>
