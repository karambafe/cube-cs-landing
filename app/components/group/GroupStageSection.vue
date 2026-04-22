<script setup lang="ts">
import type { GroupTable } from '~~/shared/types';

defineProps<{ groups: GroupTable[] }>();
</script>

<template>
  <section id="groups" class="max-w-7xl mx-auto px-6 py-10 md:py-14">
    <header class="mb-8">
      <p
        class="text-sm uppercase text-primary-400 mb-2"
        style="
          font-family: 'TT Squares Condensed', sans-serif;
          font-weight: 700;
          letter-spacing: 0.2em;
        "
      >
        Stage 1
      </p>
      <h2 class="text-3xl md:text-4xl font-bold text-white">Group Stage</h2>
      <p class="mt-2 text-sm text-zinc-500">
        Round-robin BO1. Top 2 teams from each group advance to playoffs.
      </p>
    </header>

    <div class="grid gap-8 lg:grid-cols-2">
      <GroupStandingsTable v-for="group in groups" :key="group.id" :group="group" />
    </div>

    <div class="mt-6">
      <NuxtLink
        to="/matches"
        class="text-sm text-primary-400 hover:text-primary-300 transition-colors"
      >
        All matches →
      </NuxtLink>
    </div>
  </section>
</template>
