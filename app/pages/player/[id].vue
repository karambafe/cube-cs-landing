<script setup lang="ts">
import type { Player, Team, MatchListItem } from '~~/shared/types'

const route = useRoute()
const playerId = computed(() => String(route.params.id))

const { data: player, error } = await useFetch<Player>(() => `/api/players/${playerId.value}`)
const { data: matches } = await useFetch<MatchListItem[]>('/api/matches', {
  query: computed(() => ({ player_id: playerId.value }))
})

const team = ref<Team | null>(null)
if (player.value) {
  team.value = await $fetch<Team>(`/api/teams/${player.value.internalTeamId}`).catch(() => null)
}

useSeoMeta({
  title: () => player.value ? `${player.value.nickname} — CUBE CS2 Cup` : 'Player'
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-6 py-12">
    <div
      v-if="error"
      class="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-rose-200"
    >
      Player not found.
    </div>

    <template v-else-if="player">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition mb-6"
      >
        <UIcon name="i-lucide-arrow-left" />
        Back
      </NuxtLink>

      <header class="flex flex-col md:flex-row md:items-center gap-6 mb-10">
        <PlayerAvatar
          :src="player.avatar"
          :nickname="player.nickname"
          size="lg"
        />
        <div>
          <h1 class="text-3xl md:text-4xl font-bold text-white">
            {{ player.nickname }}
          </h1>
          <div class="mt-2 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
            <span>Skill Level {{ player.skillLevel }}</span>
            <span v-if="team">
              •
              <NuxtLink
                :to="`/team/${team.id}`"
                class="hover:text-primary-300 transition"
              >
                {{ team.name }}
              </NuxtLink>
            </span>
          </div>
        </div>
      </header>

      <section v-if="matches?.length">
        <h2 class="text-sm uppercase tracking-widest text-zinc-500 mb-3">
          Tournament matches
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
