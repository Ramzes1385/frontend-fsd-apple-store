<template>
  <div class="default-layout">
    <slot />
  </div>
</template>

<script setup lang="ts">
import type { DefaultLayoutSlots } from './DefaultLayout.types'

defineSlots<DefaultLayoutSlots>()
</script>

<style scoped lang="scss" src="./DefaultLayout.scss"></style>
