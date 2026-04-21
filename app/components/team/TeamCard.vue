<script setup lang="ts">
import type { Team } from '~~/shared/types'

defineProps<{ team: Team }>()
</script>

<template>
  <NuxtLink
    :to="`/team/${team.id}`"
    class="group rounded-2xl border border-white/5 bg-[var(--tournament-surface)] hover:border-primary-500/40 hover:bg-[var(--tournament-surface-hover)] transition p-5 flex flex-col gap-4"
  >
    <div class="flex items-center gap-4">
      <TeamLogo
        :src="team.avatar"
        :name="team.name"
        size="lg"
      />
      <div class="min-w-0">
        <h3 class="font-semibold text-white truncate">
          {{ team.name }}
        </h3>
        <p class="text-xs text-zinc-500 mt-0.5">
          Roster: {{ team.roster.length }} players
        </p>
      </div>
    </div>

    <ul class="space-y-1.5 border-t border-white/5 pt-3">
      <li
        v-for="player in team.roster"
        :key="player.id"
        class="flex items-center justify-between gap-2 text-xs"
      >
        <span class="text-zinc-300 truncate">{{ player.nickname }}</span>
        <div class="flex items-center gap-2.5 shrink-0">
          <span class="text-zinc-500 tabular-nums">{{ player.faceitElo }}</span>
          <FaceitSkillBadge :level="player.skillLevel" :size="22" />
        </div>
      </li>
    </ul>

    <div class="flex items-center justify-between text-xs text-zinc-400 pt-3 border-t border-white/5">
      <span>{{ team.matchesPlayed }} matches</span>
      <span>
        <span class="text-emerald-400">{{ team.wins }}W</span>
        <span class="mx-1.5 text-zinc-600">/</span>
        <span class="text-rose-400">{{ team.losses }}L</span>
      </span>
    </div>
  </NuxtLink>
</template>
