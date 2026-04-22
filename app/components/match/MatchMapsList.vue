<script setup lang="ts">
import type { MapResult } from '~~/shared/types';

defineProps<{ maps: MapResult[] }>();
</script>

<template>
  <div class="space-y-2">
    <div
      v-for="(map, i) in maps"
      :key="`${map.map}-${i}`"
      class="rounded-xl border border-white/5 bg-[var(--tournament-surface)] px-5 py-3 flex items-center gap-5"
    >
      <div class="w-8 text-center text-xs text-zinc-500 font-mono">
        {{ i + 1 }}
      </div>
      <div class="flex-1">
        <p class="font-semibold text-white">
          {{ map.mapName }}
        </p>
        <p class="text-[11px] text-zinc-500 font-mono mt-0.5">
          {{ map.map }}
        </p>
      </div>
      <div class="flex items-center gap-4 font-mono tabular-nums">
        <span
          :class="map.winner === 'team1' ? 'text-emerald-400 font-bold text-lg' : 'text-zinc-500'"
        >
          {{ map.team1Score }}
        </span>
        <span class="text-zinc-700">:</span>
        <span
          :class="map.winner === 'team2' ? 'text-emerald-400 font-bold text-lg' : 'text-zinc-500'"
        >
          {{ map.team2Score }}
        </span>
      </div>
    </div>
  </div>
</template>
