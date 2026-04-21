<script setup lang="ts">
import type { TournamentInfo } from '~~/shared/types'

defineProps<{ info: TournamentInfo }>()

function formatDateRange(start: string, end: string): string {
  const fmt = new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: 'long', year: 'numeric' })
  return `${fmt.format(new Date(start))} — ${fmt.format(new Date(end))}`
}
</script>

<template>
  <section class="relative overflow-hidden">
    <div
      class="absolute inset-0 bg-cover bg-center opacity-30"
      :style="info.cover ? `background-image: url(${info.cover})` : ''"
    />
    <div class="absolute inset-0 bg-gradient-to-br from-violet-950/90 via-zinc-950/95 to-zinc-950" />
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(157,43,222,0.25),transparent_60%)]" />

    <div class="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
        <div class="max-w-2xl">
          <p class="text-sm tracking-[0.3em] uppercase text-primary-300 font-semibold mb-4">
            CS2 Tournament
          </p>
          <h1 class="text-4xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight">
            {{ info.name }}
          </h1>
          <p
            v-if="info.tagline"
            class="mt-5 text-lg text-zinc-300"
          >
            {{ info.tagline }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-6 text-sm">
            <div
              v-if="info.prizePool"
              class="flex items-center gap-2 rounded-full bg-primary-500/10 border border-primary-400/30 px-4 py-2"
            >
              <UIcon
                name="i-lucide-trophy"
                class="text-primary-300"
              />
              <span class="text-white font-semibold">{{ info.prizePool }}</span>
            </div>
            <div class="flex items-center gap-2 text-zinc-300">
              <UIcon name="i-lucide-calendar" />
              <span>{{ formatDateRange(info.startDate, info.endDate) }}</span>
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-4">
          <TournamentStreamLinks
            v-if="info.streams?.length"
            :streams="info.streams"
          />
          <TournamentOrganizersLinks
            v-if="info.organizers?.length"
            :organizers="info.organizers"
          />
        </div>
      </div>

      <TournamentSponsorsStrip
        v-if="info.sponsors?.length"
        :sponsors="info.sponsors"
        class="mt-16"
      />
    </div>
  </section>
</template>
