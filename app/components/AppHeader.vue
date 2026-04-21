<script setup lang="ts">
const links = [
  { label: "Groups", to: "/#groups" },
  { label: "Playoffs", to: "/#playoffs" },
  { label: "Teams", to: "/#teams" },
];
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
        <span class="tracking-wide"
          >CUBE <span class="text-primary-400">CS2</span> Cup</span
        >
      </NuxtLink>
    </template>

    <template #right>
      <nav class="hidden md:flex items-center gap-6 text-sm text-zinc-300">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="hover:text-white transition"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </template>

    <template #body>
      <nav class="flex flex-col gap-3 text-sm text-zinc-300">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="hover:text-white transition"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </template>
  </UHeader>
</template>
