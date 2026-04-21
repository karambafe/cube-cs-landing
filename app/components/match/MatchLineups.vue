<script setup lang="ts">
import type { MatchTeam } from '~~/shared/types'

defineProps<{ team1: MatchTeam, team2: MatchTeam }>()
</script>

<template>
  <div class="grid gap-6 md:grid-cols-2">
    <div
      v-for="team in [team1, team2]"
      :key="team.internalTeamId"
      class="rounded-2xl border border-white/5 bg-[var(--tournament-surface)] p-5"
    >
      <NuxtLink
        :to="`/team/${team.internalTeamId}`"
        class="flex items-center gap-3 mb-4 hover:text-primary-300 transition"
      >
        <TeamLogo
          :src="team.avatar"
          :name="team.name"
          size="md"
        />
        <h3 class="font-semibold text-white">
          {{ team.name }}
        </h3>
      </NuxtLink>
      <ul class="space-y-2">
        <li
          v-for="p in team.roster"
          :key="p.id"
        >
          <NuxtLink
            :to="`/player/${p.id}`"
            class="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-white/5 transition"
          >
            <PlayerAvatar
              :src="p.avatar"
              :nickname="p.nickname"
              size="sm"
            />
            <span class="text-sm text-white">{{ p.nickname }}</span>
            <span class="ml-auto text-[11px] text-zinc-500">
              Lvl {{ p.skillLevel }}
            </span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>
