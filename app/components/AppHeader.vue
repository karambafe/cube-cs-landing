<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const route = useRoute();

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: 'Groups',
    to: '/#groups',
    active: route.fullPath.includes('#groups'),
  },
  {
    label: 'Playoffs',
    to: '/#playoffs',
    active: route.fullPath.includes('#playoffs'),
  },
  {
    label: 'Matches',
    to: '/matches',
    active: route.path.startsWith('/matches'),
  },
  {
    label: 'Teams',
    to: '/#teams',
    active: route.fullPath.includes('#teams'),
  },
]);
</script>

<template>
  <UHeader
    :ui="{
      root: 'border-b border-[var(--tournament-border)] bg-zinc-950/80 backdrop-blur',
    }"
  >
    <template #left>
      <NuxtLink to="/" class="flex items-center gap-3 font-semibold text-white">
        <img src="/cube-logo.jpg" alt="CUBE" class="size-8 rounded-md" />
        <span class="tracking-wide">CUBE <span class="text-primary-400">CS2</span> Cup</span>
      </NuxtLink>
    </template>

    <template #right>
      <nav class="hidden md:flex">
        <UNavigationMenu :items="items" />
      </nav>
    </template>

    <template #body>
      <nav>
        <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
      </nav>
    </template>
  </UHeader>
</template>
