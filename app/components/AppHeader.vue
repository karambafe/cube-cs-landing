<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const route = useRoute();

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: 'Overview',
    to: '/#overview',
    active: route.fullPath.includes('#overview'),
  },
  {
    label: 'Matches',
    to: '/matches',
    active: route.path.startsWith('/matches'),
  },
  {
    label: 'Teams',
    to: '/#teams',
    active: route.fullPath.includes('#teams') || route.path.startsWith('/team'),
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
        <img src="/cube-logo.svg" alt="CUBE" class="h-5 w-auto" />
        <span
          class="uppercase text-white"
          style="
            font-family: 'TT Squares Condensed', sans-serif;
            font-weight: 700;
            font-size: 1.25rem;
          "
          >CS2 Cup</span
        >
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
