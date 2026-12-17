<template>
  <AppProviders :reset-key="route.path">
    <AppShell
      :shell="route.meta.shell"
      :header="route.meta.header"
      :sidebar="route.meta.sidebar"
      :footer="route.meta.footer"
      :content-layout="route.meta.contentLayout"
    >
      <ErrorBoundary global :reset-key="route.path">
        <SuspenseBoundary>
          <RouterView v-slot="{ Component, route: page }">
            <Transition name="page">
              <component :is="Component" :key="page.path" />
            </Transition>
          </RouterView>
        </SuspenseBoundary>
      </ErrorBoundary>
    </AppShell>
    <AppTeleport />
    <Teleport to="#teleports"><ShopDialog v-if="shop.dialog" /></Teleport>
  </AppProviders>
</template>

<script setup lang="ts">
import '@/shared/styles'
import '@/shared/styles/themes'
import { AppShell } from '@/app/shell'
import { defineAsyncComponent } from 'vue'
import { AppTeleport } from '@/app/teleport'
import { AppProviders } from '@/app/providers'
import { useShopStore } from '@/entities/shop'
import { RouterView, useRoute } from 'vue-router'
import { ErrorBoundary, SuspenseBoundary } from '@/app/boundaries'
const ShopDialog = defineAsyncComponent(async () => {
  const module = await import('@/widgets/dialog')
  return module.ShopDialog
})
const shop = useShopStore()
const route = useRoute()
</script>
