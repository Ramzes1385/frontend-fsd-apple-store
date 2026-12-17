<template>
  <aside v-if="links.length" class="default-sidebar">
    <nav aria-label="Навигация по сайту">
      <ul class="default-sidebar__links layout-row">
        <li v-for="link in links" :key="link.to">
          <UiLink :to="link.to" variant="navigation">{{ link.label }}</UiLink>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { UiLink } from '@/shared/ui/UiLink'
import type { DefaultSidebarProps } from './DefaultSidebar.types'

withDefaults(defineProps<DefaultSidebarProps>(), {
  links: () => [{ label: 'Главная', to: '/' }],
})
</script>

<style scoped lang="scss" src="./DefaultSidebar.scss"></style>
