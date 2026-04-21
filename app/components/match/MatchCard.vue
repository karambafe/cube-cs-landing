<script setup lang="ts">
import type { MatchListItem } from '~~/shared/types'

interface Props {
  match: MatchListItem
  variant?: 'list' | 'compact'
  perspectiveTeamId?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'list'
})

const team1Won = computed(() => props.match.winner === 'team1')
const team2Won = computed(() => props.match.winner === 'team2')
const hasResult = computed(() => props.match.status === 'FINISHED' && props.match.winner)

const perspectiveWon = computed(() => {
  if (!props.perspectiveTeamId || !hasResult.value) return null
  const side = props.match.team1.internalTeamId === props.perspectiveTeamId ? 'team1' : 'team2'
  return props.match.winner === side
})
</script>

<template>
  <NuxtLink
    :to="`/match/${match.id}`"
    class="group block rounded-xl border bg-[var(--tournament-surface)] hover:bg-[var(--tournament-surface-hover)] transition"
    :class="perspectiveWon === true ? 'border-emerald-500/50 hover:border-primary-500/40' : perspectiveWon === false ? 'border-rose-500/50 hover:border-primary-500/40' : 'border-white/5 hover:border-primary-500/40'"
  >
    <div class="px-4 py-3 flex items-center gap-4">
      <div class="flex-1 min-w-0 space-y-2">
        <div class="flex items-center gap-3">
          <TeamLogo
            :src="match.team1.avatar"
            :name="match.team1.name"
            size="sm"
          />
          <span
            class="truncate text-sm font-medium"
            :class="team1Won ? 'text-white' : 'text-zinc-400'"
          >
            {{ match.team1.name }}
          </span>
          <span
            v-if="hasResult"
            class="ml-auto font-mono tabular-nums text-base"
            :class="team1Won ? 'text-emerald-400 font-bold' : 'text-zinc-500'"
          >
            {{ match.score.team1 }}
          </span>
        </div>
        <div class="flex items-center gap-3">
          <TeamLogo
            :src="match.team2.avatar"
            :name="match.team2.name"
            size="sm"
          />
          <span
            class="truncate text-sm font-medium"
            :class="team2Won ? 'text-white' : 'text-zinc-400'"
          >
            {{ match.team2.name }}
          </span>
          <span
            v-if="hasResult"
            class="ml-auto font-mono tabular-nums text-base"
            :class="team2Won ? 'text-emerald-400 font-bold' : 'text-zinc-500'"
          >
            {{ match.score.team2 }}
          </span>
        </div>
      </div>
      <div class="flex flex-col items-end gap-1 pl-3 border-l border-white/5">
        <span class="text-[10px] uppercase tracking-widest text-zinc-500">
          BO{{ match.bestOf }}
        </span>
        <UIcon
          name="i-lucide-chevron-right"
          class="text-zinc-600 group-hover:text-primary-400 transition"
        />
      </div>
    </div>
  </NuxtLink>
</template>
