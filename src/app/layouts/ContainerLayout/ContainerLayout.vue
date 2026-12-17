<template>
  <div class="container-layout layout-container">
    <slot />
  </div>
</template>

<script setup lang="ts">
import type { ContainerLayoutSlots } from './ContainerLayout.types'

defineSlots<ContainerLayoutSlots>()
</script>

<style scoped lang="scss" src="./ContainerLayout.scss"></style>
