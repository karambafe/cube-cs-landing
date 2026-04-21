<script setup lang="ts">
import type { TournamentInfo, Team, GroupTable, PlayoffBracket, MatchListItem } from '~~/shared/types'

const [
  { data: tournament },
  { data: teams },
  { data: groups },
  { data: playoffs },
  { data: matches }
] = await Promise.all([
  useFetch<TournamentInfo>('/api/tournament'),
  useFetch<Team[]>('/api/teams'),
  useFetch<GroupTable[]>('/api/groups'),
  useFetch<PlayoffBracket>('/api/playoffs'),
  useFetch<MatchListItem[]>('/api/matches', { query: { stage: 'GROUP' } })
])
</script>

<template>
  <div>
    <TournamentHero
      v-if="tournament"
      :info="tournament"
    />

    <GroupStageSection
      v-if="groups && matches"
      :groups="groups"
      :matches="matches"
    />

    <PlayoffBracketSection
      v-if="playoffs"
      :bracket="playoffs"
    />

    <TeamGrid
      v-if="teams"
      :teams="teams"
    />
  </div>
</template>
