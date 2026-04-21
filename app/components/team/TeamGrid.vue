<script setup lang="ts">
import type { Team } from '~~/shared/types'

defineProps<{ teams: Team[] }>()
</script>

<template>
  <section
    id="teams"
    class="max-w-7xl mx-auto px-6 py-20"
  >
    <header class="mb-10">
      <p class="text-xs uppercase tracking-[0.3em] text-primary-400 mb-2">
        Participants
      </p>
      <h2 class="text-3xl md:text-4xl font-bold text-white">
        Команды
      </h2>
    </header>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <TeamCard
        v-for="team in teams"
        :key="team.id"
        :team="team"
      />
    </div>
  </section>
</template>
