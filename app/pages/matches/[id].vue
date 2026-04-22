<script setup lang="ts">
import type { Match, MatchStats } from '~~/shared/types';

const route = useRoute();
const matchId = computed(() => String(route.params.id));

const { data: match, error } = await useFetch<Match>(() => `/api/matches/${matchId.value}`);
const { data: stats } = await useFetch<MatchStats | null>(() => `/api/matches/${matchId.value}/stats`, {
  default: (): null => null,
});

const SUB_STAGE_LABEL: Record<string, string> = {
  GROUP_A: 'Group A',
  GROUP_B: 'Group B',
  SEMI_FINAL: 'Semi-final',
  THIRD_PLACE: '3rd place match',
  FINAL: 'Final',
};

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

useSeoMeta({
  title: () =>
    match.value ? `${match.value.team1.name} vs ${match.value.team2.name} — CUBE CS2 Cup` : 'Match',
});
</script>

<template>
  <div class="max-w-5xl mx-auto px-6 py-12">
    <div v-if="error" class="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-rose-200">
      Match not found.
    </div>

    <template v-else-if="match">
      <NuxtLink
        to="/matches"
        class="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition mb-6"
      >
        <UIcon name="i-lucide-arrow-left" />
        All matches
      </NuxtLink>

      <div class="flex flex-wrap items-center gap-3 mb-4 text-xs text-zinc-500">
        <UBadge color="primary" variant="soft"> BO{{ match.bestOf }} </UBadge>
        <span>{{ SUB_STAGE_LABEL[match.subStage] ?? match.subStage }}</span>
        <span>•</span>
        <span>{{ formatDate(match.finishedAt) }}</span>
      </div>

      <div
        class="rounded-2xl border border-white/5 bg-[var(--tournament-surface)] p-8 grid grid-cols-[1fr_auto_1fr] items-center gap-6"
      >
        <NuxtLink
          :to="`/team/${match.team1.internalTeamId}`"
          class="flex flex-col items-center text-center gap-3 hover:text-primary-300 transition"
          :class="match.winner === 'team1' ? '' : 'opacity-70'"
        >
          <TeamLogo :src="match.team1.avatar" :name="match.team1.name" size="xl" />
          <h2 class="text-xl font-bold text-white">
            {{ match.team1.name }}
          </h2>
        </NuxtLink>

        <div class="flex items-center gap-4 font-mono tabular-nums text-5xl md:text-6xl font-bold">
          <span :class="match.winner === 'team1' ? 'text-emerald-400' : 'text-zinc-600'">
            {{ match.score.team1 }}
          </span>
          <span class="text-zinc-700">:</span>
          <span :class="match.winner === 'team2' ? 'text-emerald-400' : 'text-zinc-600'">
            {{ match.score.team2 }}
          </span>
        </div>

        <NuxtLink
          :to="`/team/${match.team2.internalTeamId}`"
          class="flex flex-col items-center text-center gap-3 hover:text-primary-300 transition"
          :class="match.winner === 'team2' ? '' : 'opacity-70'"
        >
          <TeamLogo :src="match.team2.avatar" :name="match.team2.name" size="xl" />
          <h2 class="text-xl font-bold text-white">
            {{ match.team2.name }}
          </h2>
        </NuxtLink>
      </div>

      <section v-if="match.maps.length" class="mt-10">
        <h3 class="text-sm uppercase tracking-widest text-zinc-500 mb-3">Maps</h3>
        <MatchMapsList :maps="match.maps" />
      </section>

      <section class="mt-10">
        <h3 class="text-sm uppercase tracking-widest text-zinc-500 mb-3">Lineups</h3>
        <MatchLineups :team1="match.team1" :team2="match.team2" />
      </section>

      <section v-if="stats" class="mt-10">
        <h3 class="text-sm uppercase tracking-widest text-zinc-500 mb-3">Statistics</h3>
        <MatchStats :stats="stats!" :team1="match.team1" :team2="match.team2" :best-of="match.bestOf" />
      </section>

      <div class="mt-10 flex flex-wrap gap-3">
        <UButton
          v-if="match.faceitUrl"
          :to="match.faceitUrl"
          target="_blank"
          icon="i-lucide-external-link"
          color="primary"
          variant="soft"
        >
          Open on FaceIT
        </UButton>
        <UButton
          v-for="(demo, i) in match.demoUrls"
          :key="demo"
          :to="demo"
          target="_blank"
          icon="i-lucide-download"
          color="neutral"
          variant="soft"
        >
          Demo #{{ i + 1 }}
        </UButton>
      </div>
    </template>
  </div>
</template>
