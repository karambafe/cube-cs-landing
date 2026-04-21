<script setup lang="ts">
import type { Match } from '~~/shared/types'

interface Props {
  match: Match | null
  placeholder?: string
}

const props = defineProps<Props>()

const team1Won = computed(() => props.match?.winner === 'team1')
const team2Won = computed(() => props.match?.winner === 'team2')
</script>

<template>
  <div v-if="match">
    <NuxtLink
      :to="`/match/${match.id}`"
      class="group block rounded-lg border border-white/5 bg-[var(--tournament-surface)] hover:border-primary-500/50 transition overflow-hidden"
    >
      <div
        class="flex items-center gap-2 px-3 py-2 border-l-[3px]"
        :class="team1Won ? 'border-emerald-400' : 'border-transparent'"
      >
        <TeamLogo
          :src="match.team1.avatar"
          :name="match.team1.name"
          size="xs"
        />
        <span
          class="flex-1 text-sm truncate"
          :class="team1Won ? 'text-white font-semibold' : 'text-zinc-400'"
        >
          {{ match.team1.name }}
        </span>
        <span
          class="font-mono text-sm tabular-nums"
          :class="team1Won ? 'text-emerald-400 font-bold' : 'text-zinc-500'"
        >
          {{ match.score.team1 }}
        </span>
      </div>
      <div class="border-t border-white/5" />
      <div
        class="flex items-center gap-2 px-3 py-2 border-l-[3px]"
        :class="team2Won ? 'border-emerald-400' : 'border-transparent'"
      >
        <TeamLogo
          :src="match.team2.avatar"
          :name="match.team2.name"
          size="xs"
        />
        <span
          class="flex-1 text-sm truncate"
          :class="team2Won ? 'text-white font-semibold' : 'text-zinc-400'"
        >
          {{ match.team2.name }}
        </span>
        <span
          class="font-mono text-sm tabular-nums"
          :class="team2Won ? 'text-emerald-400 font-bold' : 'text-zinc-500'"
        >
          {{ match.score.team2 }}
        </span>
      </div>
    </NuxtLink>
  </div>
  <div
    v-else
    class="rounded-lg border border-dashed border-white/10 bg-[var(--tournament-surface)] px-3 py-8 text-center text-xs text-zinc-500"
  >
    {{ placeholder ?? 'Ожидается матч' }}
  </div>
</template>
