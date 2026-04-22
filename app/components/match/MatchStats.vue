<script setup lang="ts">
import type {
  MatchStats,
  MatchStatsPlayer,
  MatchStatsTeam,
  MatchTeam,
  Player,
} from '~~/shared/types';

const props = defineProps<{
  stats: MatchStats;
  team1: MatchTeam;
  team2: MatchTeam;
  bestOf: 1 | 3;
}>();

const { data: players } = await useFetch<Player[]>('/api/players', { default: (): Player[] => [] });

const playerMap = computed(() => {
  const map = new Map<string, Player>();
  for (const p of players.value ?? []) map.set(p.id, p);
  return map;
});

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

function sortedPlayers(players: MatchStatsPlayer[]) {
  return [...players].sort((a, b) => b.kills - a.kills || b.assists - a.assists);
}

function teamAvg(statsTeam: MatchStatsTeam): { elo: number; skillLevel: number } | null {
  const known = statsTeam.players
    .map(p => playerMap.value.get(p.playerId))
    .filter(Boolean) as Player[];
  if (!known.length) return null;
  const avgElo = Math.round(known.reduce((s, p) => s + p.faceitElo, 0) / known.length);
  const avgLevel = Math.round(known.reduce((s, p) => s + p.skillLevel, 0) / known.length);
  return { elo: avgElo, skillLevel: avgLevel };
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
          <div v-if="teamAvg(statsTeam)" class="ml-auto flex items-center gap-2 shrink-0">
            <span class="text-xs text-zinc-500">Team avg</span>
            <FaceitSkillBadge :level="teamAvg(statsTeam)!.skillLevel" :size="22" />
            <span class="text-sm text-zinc-400 tabular-nums">{{
              teamAvg(statsTeam)!.elo.toLocaleString()
            }}</span>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-sm" style="table-layout: fixed">
            <colgroup>
              <col style="width: 260px" />
              <col v-for="col in COLS" :key="col" style="width: 68px" />
            </colgroup>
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
                v-for="player in sortedPlayers(statsTeam.players)"
                :key="player.playerId"
                class="border-b border-white/5 last:border-0 hover:bg-white/5 transition"
              >
                <td class="px-4 py-2.5">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <PlayerAvatar
                      :src="playerMap.get(player.playerId)?.avatar ?? ''"
                      :nickname="player.nickname"
                      size="xs"
                    />
                    <span class="text-white truncate font-medium">{{ player.nickname }}</span>
                    <div class="flex items-center gap-1.5 shrink-0 ml-auto">
                      <span class="text-xs text-zinc-500 tabular-nums">
                        {{ playerMap.get(player.playerId)?.faceitElo ?? '' }}
                      </span>
                      <FaceitSkillBadge
                        v-if="playerMap.get(player.playerId)"
                        :level="playerMap.get(player.playerId)!.skillLevel"
                        :size="22"
                      />
                    </div>
                  </div>
                </td>
                <td
                  v-for="(val, vi) in statValues(player)"
                  :key="vi"
                  class="text-right px-3 py-2.5 tabular-nums"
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
