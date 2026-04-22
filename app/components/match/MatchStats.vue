<script setup lang="ts">
import type { MatchStats, MatchStatsPlayer, MatchStatsTeam, MatchTeam } from '~~/shared/types';

const props = defineProps<{
  stats: MatchStats;
  team1: MatchTeam;
  team2: MatchTeam;
  bestOf: 1 | 3;
}>();

const activeTab = ref(0);

interface TabItem {
  label: string;
  key: number;
}

const tabs = computed<TabItem[]>(() => {
  if (props.bestOf === 1) return [];
  const result: TabItem[] = [{ label: 'All maps', key: 0 }];
  props.stats.maps.forEach((m, i) => {
    result.push({ label: m.mapName.replace('de_', '').toUpperCase(), key: i + 1 });
  });
  return result;
});

function getOrderedTeams(t1: MatchStatsTeam, t2: MatchStatsTeam) {
  const f1 = props.stats.faction1Id;
  if (t1.factionId === f1) return [t1, t2] as const;
  return [t2, t1] as const;
}

const displayTeams = computed(() => {
  if (props.bestOf === 1 || activeTab.value === 0) {
    return getOrderedTeams(props.stats.overall.team1, props.stats.overall.team2);
  }
  const map = props.stats.maps[activeTab.value - 1];
  if (!map) return getOrderedTeams(props.stats.overall.team1, props.stats.overall.team2);
  return getOrderedTeams(map.team1, map.team2);
});

function teamInfo(factionId: string): MatchTeam {
  if (props.team1.factionId === factionId) return props.team1;
  return props.team2;
}

const COLS = ['K', 'D', 'A', 'ADR', 'K/D', 'K/R', 'HS%', 'MVPs'] as const;

function statValues(p: MatchStatsPlayer) {
  return [
    p.kills,
    p.deaths,
    p.assists,
    p.adr.toFixed(1),
    p.kdRatio.toFixed(2),
    p.krRatio.toFixed(2),
    p.hsPercent + '%',
    p.mvps,
  ];
}
</script>

<template>
  <div>
    <div v-if="bestOf === 3 && tabs.length" class="flex gap-1 mb-4 flex-wrap">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="px-3 py-1 rounded-md text-xs font-medium transition"
        :class="
          activeTab === tab.key
            ? 'bg-primary-500/20 text-primary-300 border border-primary-500/40'
            : 'text-zinc-400 hover:text-white border border-transparent hover:border-white/10'
        "
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="space-y-4">
      <div
        v-for="statsTeam in displayTeams"
        :key="statsTeam.factionId"
        class="rounded-2xl border border-white/5 bg-[var(--tournament-surface)] overflow-hidden"
      >
        <div class="flex items-center gap-3 px-4 py-3 border-b border-white/5">
          <TeamLogo
            :src="teamInfo(statsTeam.factionId).avatar"
            :name="teamInfo(statsTeam.factionId).name"
            size="sm"
          />
          <span class="font-semibold text-white text-sm">
            {{ teamInfo(statsTeam.factionId).name }}
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full min-w-[560px] text-xs">
            <thead>
              <tr class="text-zinc-500 border-b border-white/5">
                <th class="text-left px-4 py-2 font-medium">Player</th>
                <th
                  v-for="col in COLS"
                  :key="col"
                  class="text-right px-3 py-2 font-medium tabular-nums"
                >
                  {{ col }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="player in statsTeam.players"
                :key="player.playerId"
                class="border-b border-white/5 last:border-0 hover:bg-white/5 transition"
              >
                <td class="px-4 py-2">
                  <NuxtLink
                    :to="`/player/${player.playerId}`"
                    class="text-white hover:text-primary-300 transition"
                  >
                    {{ player.nickname }}
                  </NuxtLink>
                </td>
                <td
                  v-for="(val, vi) in statValues(player)"
                  :key="vi"
                  class="text-right px-3 py-2 tabular-nums"
                  :class="vi === 1 ? 'text-zinc-500' : 'text-zinc-200'"
                >
                  {{ val }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
