<template>
  <Teleport to="#teleports">
    <div class="app-teleport">
      <ModalHost />
      <LoaderHost :loading-text="loadingText" />
      <NotificationHost />
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import type { AppTeleportProps } from './AppTeleport.types'
import { ModalHost, LoaderHost, NotificationHost } from './ui'

defineProps<AppTeleportProps>()
</script>

<style scoped lang="scss" src="./AppTeleport.scss"></style>
