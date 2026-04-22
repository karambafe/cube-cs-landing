<script setup lang="ts">
import type { TournamentInfo, Team, GroupTable, PlayoffBracket } from '~~/shared/types';

const [{ data: tournament }, { data: teams }, { data: groups }, { data: playoffs }] =
  await Promise.all([
    useFetch<TournamentInfo>('/api/tournament'),
    useFetch<Team[]>('/api/teams'),
    useFetch<GroupTable[]>('/api/groups'),
    useFetch<PlayoffBracket>('/api/playoffs'),
  ]);
</script>

<template>
  <div>
    <TournamentHero v-if="tournament" :info="tournament" />

    <div id="overview">
      <PlayoffBracketSection v-if="playoffs" :bracket="playoffs" />

      <GroupStageSection v-if="groups" :groups="groups" />
    </div>

    <TeamGrid v-if="teams" :teams="teams" />
  </div>
</template>
