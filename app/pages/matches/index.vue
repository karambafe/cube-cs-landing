<script setup lang="ts">
import type { MatchListItem, MatchSubStage } from '~~/shared/types';

useSeoMeta({ title: 'All Matches — CUBE CS2 Cup' });

const { data: matches } = await useFetch<MatchListItem[]>('/api/matches');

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
    <NuxtLink
      to="/"
      class="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition mb-6"
    >
      <UIcon name="i-lucide-arrow-left" />
      Back to tournament
    </NuxtLink>

    <h1 class="text-3xl md:text-4xl font-bold text-white mb-10">All Matches</h1>

    <div v-if="matchGroups.length" class="space-y-6">
      <div v-for="group in matchGroups" :key="group.subStage">
        <h2 class="text-xs uppercase tracking-widest text-zinc-600 mb-2">
          {{ group.label }}
        </h2>
        <div class="space-y-2">
          <MatchCard v-for="m in group.matches" :key="m.id" :match="m" />
        </div>
      </div>
    </div>
  </div>
</template>
