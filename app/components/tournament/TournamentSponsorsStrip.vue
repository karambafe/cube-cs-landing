<script setup lang="ts">
import type { Sponsor } from '~~/shared/types'

defineProps<{ sponsors: Sponsor[] }>()
</script>

<template>
  <div>
    <p class="text-xs uppercase tracking-[0.25em] text-zinc-500 mb-4">
      Sponsors
    </p>
    <div class="flex flex-wrap items-center gap-8">
      <NuxtLink
        v-for="sponsor in sponsors"
        :key="sponsor.name"
        :to="sponsor.url || undefined"
        :target="sponsor.url ? '_blank' : undefined"
        class="opacity-70 hover:opacity-100 transition"
      >
        <img
          :src="sponsor.logo"
          :alt="sponsor.name"
          class="h-8 object-contain"
        >
      </NuxtLink>
    </div>
  </div>
</template>
