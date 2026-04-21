<script setup lang="ts">
import type { Organizer } from '~~/shared/types'

defineProps<{ organizers: Organizer[] }>()
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <NuxtLink
      v-for="org in organizers"
      :key="org.url"
      :to="org.url"
      target="_blank"
      class="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition px-3 py-1.5 text-sm text-zinc-200"
    >
      <img
        v-if="org.avatar"
        :src="org.avatar"
        :alt="org.name"
        class="size-6 rounded-full object-cover"
      >
      <span>{{ org.name }}</span>
      <UIcon
        name="i-lucide-external-link"
        class="text-zinc-400 size-4"
      />
    </NuxtLink>
  </div>
</template>
