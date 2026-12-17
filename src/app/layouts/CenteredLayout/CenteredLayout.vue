<template>
  <div class="centered-layout">
    <slot />
  </div>
</template>

<script setup lang="ts">
import type { CenteredLayoutSlots } from './CenteredLayout.types'

defineSlots<CenteredLayoutSlots>()
</script>

<style scoped lang="scss" src="./CenteredLayout.scss"></style>
