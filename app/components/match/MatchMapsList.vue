<script setup lang="ts">
import type { MapResult } from '~~/shared/types';

defineProps<{ maps: MapResult[] }>();
</script>

<template>
  <div class="space-y-2">
    <div
      v-for="(map, i) in maps"
      :key="`${map.map}-${i}`"
      class="rounded-xl border border-white/5 bg-[var(--tournament-surface)] flex items-center overflow-hidden gap-3 md:gap-4 pr-3 md:pr-5"
    >
      <div class="relative w-20 md:w-28 h-14 md:h-16 shrink-0 overflow-hidden">
        <img
          v-if="map.imageLg"
          :src="map.imageLg"
          :alt="map.mapName"
          class="w-full h-full object-cover"
        />
        <div
          v-else
          class="w-full h-full bg-zinc-800 flex items-center justify-center text-zinc-600 text-xs font-mono"
        >
          {{ map.map }}
        </div>
        <div
          class="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--tournament-surface)]"
        />
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-semibold text-white">{{ map.mapName }}</p>
      </div>
      <div class="flex items-center gap-3 font-mono tabular-nums">
        <span
          :class="map.winner === 'team1' ? 'text-emerald-400 font-bold text-lg' : 'text-zinc-500'"
        >
          {{ map.team1Score }}
        </span>
        <span class="text-zinc-700">—</span>
        <span
          :class="map.winner === 'team2' ? 'text-emerald-400 font-bold text-lg' : 'text-zinc-500'"
        >
          {{ map.team2Score }}
        </span>
      </div>
    </div>
  </div>
</template>
