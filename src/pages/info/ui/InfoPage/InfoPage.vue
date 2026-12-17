<template>
  <main class="info-page">
    <InfoWidget v-bind="props" />
  </main>
</template>

<script setup lang="ts">
import { InfoWidget } from '@/widgets/info'
import type { InfoPageProps } from './InfoPage.types'

const props = defineProps<InfoPageProps>()
</script>

<style scoped lang="scss" src="./InfoPage.scss"></style>
