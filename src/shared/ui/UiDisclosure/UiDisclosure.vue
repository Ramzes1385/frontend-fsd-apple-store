<template>
  <details class="ui-disclosure">
    <summary class="ui-disclosure__toggle">
      {{ label }}
      <UiIcon class="ui-disclosure__icon" name="chevron-right" />
    </summary>
    <div class="ui-disclosure__content">
      <slot />
    </div>
  </details>
</template>

<script setup lang="ts">
import { UiIcon } from '../UiIcon'
import type { UiDisclosureProps } from './UiDisclosure.types'

defineProps<UiDisclosureProps>()
</script>

<style scoped lang="scss" src="./UiDisclosure.scss"></style>
