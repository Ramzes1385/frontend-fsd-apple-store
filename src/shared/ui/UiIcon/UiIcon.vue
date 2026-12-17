<template>
  <svg
    class="ui-icon"
    focusable="false"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : true"
  >
    <use :href="iconHref(name)" />
  </svg>
</template>

<script setup lang="ts">
import { iconHref } from '@/shared/icons'
import type { UiIconProps } from './UiIcon.types'

defineProps<UiIconProps>()
</script>

<style scoped lang="scss" src="./UiIcon.scss"></style>
