<template>
  <RouterLink
    v-if="to !== undefined"
    :class="{
      'ui-link motion-action': variant !== 'plain',
      'ui-link_brand': variant === 'brand',
      'ui-link_navigation': variant === 'navigation',
    }"
    :to="to"
  >
    <slot />
  </RouterLink>
  <a
    v-else
    :class="{ 'ui-link motion-action': variant !== 'plain', 'ui-link_skip': variant === 'skip' }"
    :href="href"
  >
    <slot />
  </a>
</template>

<script setup lang="ts">
import type { UiLinkProps } from './UiLink.types'

defineProps<UiLinkProps>()
</script>

<style scoped lang="scss" src="./UiLink.scss"></style>
