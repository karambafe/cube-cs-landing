<script setup lang="ts">
import type { Team, MatchListItem, MatchSubStage } from '~~/shared/types';

const route = useRoute();
const teamId = computed(() => String(route.params.id));

const { data: team, error } = await useFetch<Team>(() => `/api/teams/${teamId.value}`);
const { data: matches } = await useFetch<MatchListItem[]>('/api/matches', {
  query: computed(() => ({ team_id: teamId.value })),
});

useSeoMeta({
  title: () => (team.value ? `${team.value.name} — CUBE CS2 Cup` : 'Team'),
});

const teamAvg = computed(() => {
  const known = team.value?.roster.filter(p => p.faceitElo > 0) ?? [];
  if (!known.length) return null;
  return {
    elo: Math.round(known.reduce((s, p) => s + p.faceitElo, 0) / known.length),
    skillLevel: Math.round(known.reduce((s, p) => s + p.skillLevel, 0) / known.length),
  };
});

const resultBadge = computed(() => {
  const r = team.value?.result;
  if (!r) return null;
  const first = parseInt(r.split('-')[0] ?? '');
  if (first === 1) return { type: 'trophy' as const, color: 'text-amber-400', label: '1ST' };
  if (first === 2) return { type: 'trophy' as const, color: 'text-zinc-300', label: '2ND' };
  if (first === 3) return { type: 'trophy' as const, color: 'text-amber-700', label: '3RD' };
  const label = r.includes('-') ? `${r}TH` : `${r}TH`;
  return { type: 'text' as const, color: 'text-zinc-500', label };
});

const SUB_STAGE_ORDER: MatchSubStage[] = [
  'FINAL',
  'THIRD_PLACE',
  'SEMI_FINAL',
  'GROUP_B',
  'GROUP_A',
];
const SUB_STAGE_LABEL: Record<MatchSubStage, string> = {
  GROUP_A: 'Group A',
  GROUP_B: 'Group B',
  SEMI_FINAL: 'Semifinal',
  THIRD_PLACE: '3rd Place',
  FINAL: 'Final',
};

const matchGroups = computed(() => {
  if (!matches.value?.length) return [];
  const grouped = new Map<MatchSubStage, MatchListItem[]>();
  for (const m of matches.value) {
    if (!grouped.has(m.subStage)) grouped.set(m.subStage, []);
    grouped.get(m.subStage)!.push(m);
  }
  return SUB_STAGE_ORDER.filter(s => grouped.has(s)).map(s => ({
    subStage: s,
    label: SUB_STAGE_LABEL[s],
    matches: grouped.get(s)!,
  }));
});
</script>

<template>
  <div class="max-w-5xl mx-auto px-6 py-12">
    <div v-if="error" class="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-rose-200">
      Team not found.
    </div>

    <template v-else-if="team">
      <NuxtLink
        to="/#teams"
        class="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition mb-6"
      >
        <UIcon name="i-lucide-arrow-left" />
        All teams
      </NuxtLink>

      <header class="flex flex-col md:flex-row md:items-center gap-6 mb-10">
        <TeamLogo :src="team.avatar" :name="team.name" size="xl" />
        <div class="flex-1 min-w-0">
          <h1 class="text-3xl md:text-4xl font-bold text-white">
            {{ team.name }}
          </h1>
          <div class="mt-2 flex items-center gap-2.5 text-sm text-zinc-400 flex-wrap">
            <template v-if="teamAvg">
              <span>Team avg</span>
              <FaceitSkillBadge :level="teamAvg.skillLevel" :size="20" />
              <span class="tabular-nums text-zinc-300">{{ teamAvg.elo.toLocaleString() }}</span>
              <span class="text-zinc-600">•</span>
            </template>
            <span>{{ team.matchesPlayed }} matches</span>
            <span class="text-zinc-600">•</span>
            <span class="text-emerald-400">{{ team.wins }}W</span>
            <span class="text-zinc-600">/</span>
            <span class="text-rose-400">{{ team.losses }}L</span>
          </div>
        </div>
        <div v-if="resultBadge" class="flex items-center gap-2 shrink-0">
          <UIcon
            v-if="resultBadge.type === 'trophy'"
            name="i-lucide-trophy"
            class="size-6"
            :class="resultBadge.color"
          />
          <span class="text-lg font-bold" :class="resultBadge.color">
            {{ resultBadge.label }}
          </span>
        </div>
      </header>

      <section class="mb-10">
        <h2 class="text-sm uppercase tracking-widest text-zinc-500 mb-3">Roster</h2>
        <TeamRoster :roster="team.roster" :leader-id="team.leaderId" />
      </section>

      <section v-if="matchGroups.length">
        <h2 class="text-sm uppercase tracking-widest text-zinc-500 mb-4">Matches</h2>
        <div class="space-y-6">
          <div v-for="group in matchGroups" :key="group.subStage">
            <h3 class="text-xs uppercase tracking-widest text-zinc-600 mb-2">
              {{ group.label }}
            </h3>
            <div class="space-y-2">
              <MatchCard
                v-for="m in group.matches"
                :key="m.id"
                :match="m"
                :perspective-team-id="teamId"
              />
            </div>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>
