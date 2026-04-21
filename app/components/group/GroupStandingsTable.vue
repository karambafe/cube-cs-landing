<script setup lang="ts">
import type { GroupTable } from '~~/shared/types'

defineProps<{ group: GroupTable }>()

const GROUP_LABEL: Record<string, string> = {
  GROUP_A: 'Группа A',
  GROUP_B: 'Группа B'
}
</script>

<template>
  <div class="rounded-2xl border border-white/5 bg-[var(--tournament-surface)] overflow-hidden">
    <header class="px-5 py-4 border-b border-white/5 flex items-center justify-between">
      <h3 class="font-semibold text-white">
        {{ GROUP_LABEL[group.id] ?? group.id }}
      </h3>
      <span class="text-[10px] uppercase tracking-widest text-zinc-500">
        Топ-2 → плей-офф
      </span>
    </header>
    <table class="w-full text-sm">
      <thead>
        <tr class="text-[11px] uppercase tracking-wider text-zinc-500">
          <th class="text-left px-5 py-2 font-medium">
            #
          </th>
          <th class="text-left px-2 py-2 font-medium">
            Команда
          </th>
          <th class="text-right px-2 py-2 font-medium w-10">
            И
          </th>
          <th class="text-right px-2 py-2 font-medium w-10">
            В
          </th>
          <th class="text-right px-2 py-2 font-medium w-10">
            П
          </th>
          <th class="text-right px-2 py-2 font-medium w-20">
            Раунды
          </th>
          <th class="text-right px-5 py-2 font-medium w-12">
            О
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in group.standings"
          :key="row.teamId"
          class="border-t border-white/5 hover:bg-white/5 transition"
          :class="row.qualified ? 'bg-primary-500/[0.04]' : ''"
        >
          <td class="px-5 py-3 text-zinc-400">
            <div class="flex items-center gap-2">
              <span
                v-if="row.qualified"
                class="size-1.5 rounded-full bg-emerald-400"
              />
              <span
                v-else
                class="size-1.5 rounded-full bg-zinc-700"
              />
              {{ row.rank }}
            </div>
          </td>
          <td class="px-2 py-3">
            <NuxtLink
              :to="`/team/${row.teamId}`"
              class="flex items-center gap-3 hover:text-primary-300 transition"
            >
              <TeamLogo
                :src="row.team.avatar"
                :name="row.team.name"
                size="sm"
              />
              <span class="font-medium text-white">{{ row.team.name }}</span>
            </NuxtLink>
          </td>
          <td class="px-2 py-3 text-right text-zinc-400 tabular-nums">
            {{ row.played }}
          </td>
          <td class="px-2 py-3 text-right text-emerald-400 tabular-nums">
            {{ row.wins }}
          </td>
          <td class="px-2 py-3 text-right text-rose-400 tabular-nums">
            {{ row.losses }}
          </td>
          <td class="px-2 py-3 text-right text-zinc-300 tabular-nums">
            <span>{{ row.roundsWon }}:{{ row.roundsLost }}</span>
            <span
              class="ml-1 text-xs"
              :class="row.roundsDiff >= 0 ? 'text-emerald-400' : 'text-rose-400'"
            >
              {{ row.roundsDiff >= 0 ? '+' : '' }}{{ row.roundsDiff }}
            </span>
          </td>
          <td class="px-5 py-3 text-right font-bold text-white tabular-nums">
            {{ row.points }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
