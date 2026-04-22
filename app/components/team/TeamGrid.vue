<script setup lang="ts">
import type { Team } from '~~/shared/types';

defineProps<{ teams: Team[] }>();
</script>

<template>
  <section id="teams" class="max-w-7xl mx-auto px-6 py-10 md:py-14">
    <header class="mb-10">
      <p
        class="text-sm uppercase text-primary-400 mb-2"
        style="
          font-family: 'TT Squares Condensed', sans-serif;
          font-weight: 700;
          letter-spacing: 0.2em;
        "
      >
        Participants
      </p>
      <h2 class="text-3xl md:text-4xl font-bold text-white">Teams</h2>
    </header>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <TeamCard v-for="team in teams" :key="team.id" :team="team" />
    </div>
  </section>
</template>
