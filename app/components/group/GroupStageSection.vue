<script setup lang="ts">
import type { GroupTable, MatchListItem } from '~~/shared/types'

interface Props {
  groups: GroupTable[]
  matches: MatchListItem[]
}

const props = defineProps<Props>()

const matchesByGroup = computed(() => {
  const map: Record<string, MatchListItem[]> = {}
  for (const m of props.matches) {
    if (m.stage !== 'GROUP') continue
    map[m.subStage] ??= []
    map[m.subStage]!.push(m)
  }
  return map
})
</script>

<template>
  <section
    id="groups"
    class="max-w-7xl mx-auto px-6 py-20"
  >
    <header class="mb-10 flex items-end justify-between">
      <div>
        <p class="text-xs uppercase tracking-[0.3em] text-primary-400 mb-2">
          Stage 1
        </p>
        <h2 class="text-3xl md:text-4xl font-bold text-white">
          Групповой этап
        </h2>
      </div>
      <p class="hidden md:block text-sm text-zinc-500 max-w-sm text-right">
        Round-robin BO1. Первые 2 команды каждой группы проходят в плей-офф.
      </p>
    </header>

    <div class="grid gap-10 lg:grid-cols-2">
      <div
        v-for="group in groups"
        :key="group.id"
        class="space-y-5"
      >
        <GroupStandingsTable :group="group" />

        <div>
          <p class="text-[11px] uppercase tracking-widest text-zinc-500 mb-2 px-1">
            Матчи
          </p>
          <div class="space-y-2">
            <MatchCard
              v-for="match in matchesByGroup[group.id] ?? []"
              :key="match.id"
              :match="match"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
