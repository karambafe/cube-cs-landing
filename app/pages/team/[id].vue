<script setup lang="ts">
import type { Team, MatchListItem } from '~~/shared/types'

const route = useRoute()
const teamId = computed(() => String(route.params.id))

const { data: team, error } = await useFetch<Team>(() => `/api/teams/${teamId.value}`)
const { data: matches } = await useFetch<MatchListItem[]>('/api/matches', {
  query: computed(() => ({ team_id: teamId.value }))
})

useSeoMeta({
  title: () => team.value ? `${team.value.name} — CUBE CS2 Cup` : 'Команда'
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-6 py-12">
    <div
      v-if="error"
      class="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-rose-200"
    >
      Команда не найдена.
    </div>

    <template v-else-if="team">
      <NuxtLink
        to="/#teams"
        class="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition mb-6"
      >
        <UIcon name="i-lucide-arrow-left" />
        Все команды
      </NuxtLink>

      <header class="flex flex-col md:flex-row md:items-center gap-6 mb-10">
        <TeamLogo
          :src="team.avatar"
          :name="team.name"
          size="xl"
        />
        <div class="flex-1">
          <h1 class="text-3xl md:text-4xl font-bold text-white">
            {{ team.name }}
          </h1>
          <p class="mt-2 text-sm text-zinc-400">
            {{ team.roster.length }} игроков • {{ team.matchesPlayed }} матчей •
            <span class="text-emerald-400">{{ team.wins }}W</span>
            <span class="mx-1 text-zinc-600">/</span>
            <span class="text-rose-400">{{ team.losses }}L</span>
          </p>
        </div>
      </header>

      <section class="mb-10">
        <h2 class="text-sm uppercase tracking-widest text-zinc-500 mb-3">
          Состав
        </h2>
        <TeamRoster
          :roster="team.roster"
          :leader-id="team.leaderId"
        />
      </section>

      <section v-if="matches?.length">
        <h2 class="text-sm uppercase tracking-widest text-zinc-500 mb-3">
          Матчи
        </h2>
        <div class="space-y-2">
          <MatchCard
            v-for="m in matches"
            :key="m.id"
            :match="m"
          />
        </div>
      </section>
    </template>
  </div>
</template>
