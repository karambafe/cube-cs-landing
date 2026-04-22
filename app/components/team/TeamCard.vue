<script setup lang="ts">
import type { Team } from '~~/shared/types';

const props = defineProps<{ team: Team }>();

const teamAvg = computed(() => {
  const known = props.team.roster.filter(p => p.faceitElo > 0);
  if (!known.length) return null;
  return {
    elo: Math.round(known.reduce((s, p) => s + p.faceitElo, 0) / known.length),
    skillLevel: Math.round(known.reduce((s, p) => s + p.skillLevel, 0) / known.length),
  };
});

const resultBadge = computed(() => {
  const r = props.team.result;
  if (!r) return null;
  const first = parseInt(r.split('-')[0] ?? '');
  if (first === 1) return { type: 'trophy' as const, color: 'text-amber-400', label: '1ST' };
  if (first === 2) return { type: 'trophy' as const, color: 'text-zinc-300', label: '2ND' };
  if (first === 3) return { type: 'trophy' as const, color: 'text-amber-700', label: '3RD' };
  const label = r.includes('-') ? `${r}TH` : `${r}TH`;
  return { type: 'text' as const, color: 'text-zinc-500', label };
});
</script>

<template>
  <NuxtLink
    :to="`/team/${team.id}`"
    class="group rounded-2xl border border-white/5 bg-[var(--tournament-surface)] hover:border-primary-500/40 hover:bg-[var(--tournament-surface-hover)] transition p-5 flex flex-col gap-4"
  >
    <div class="flex items-center gap-4">
      <TeamLogo :src="team.avatar" :name="team.name" size="lg" />
      <div class="min-w-0 flex-1">
        <div class="flex items-center justify-between gap-2">
          <h3 class="font-semibold text-white truncate">
            {{ team.name }}
          </h3>
          <div v-if="resultBadge" class="flex items-center gap-1 shrink-0">
            <UIcon
              v-if="resultBadge.type === 'trophy'"
              name="i-lucide-trophy"
              class="size-4"
              :class="resultBadge.color"
            />
            <span class="text-xs font-semibold" :class="resultBadge.color">
              {{ resultBadge.label }}
            </span>
          </div>
        </div>
        <div v-if="teamAvg" class="flex items-center gap-1.5 mt-0.5">
          <span class="text-xs text-zinc-500">Team avg</span>
          <FaceitSkillBadge :level="teamAvg.skillLevel" :size="18" />
          <span class="text-xs text-zinc-400 tabular-nums">{{ teamAvg.elo.toLocaleString() }}</span>
        </div>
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

    <div
      class="flex items-center justify-between text-xs text-zinc-400 pt-3 border-t border-white/5"
    >
      <span>{{ team.matchesPlayed }} matches</span>
      <span>
        <span class="text-emerald-400">{{ team.wins }}W</span>
        <span class="mx-1.5 text-zinc-600">/</span>
        <span class="text-rose-400">{{ team.losses }}L</span>
      </span>
    </div>
  </NuxtLink>
</template>
