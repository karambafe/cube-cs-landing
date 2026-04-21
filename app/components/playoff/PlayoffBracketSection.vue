<script setup lang="ts">
import type { PlayoffBracket } from '~~/shared/types'

defineProps<{ bracket: PlayoffBracket }>()
</script>

<template>
  <section
    id="playoffs"
    class="max-w-7xl mx-auto px-6 py-20"
  >
    <header class="mb-10">
      <p class="text-xs uppercase tracking-[0.3em] text-primary-400 mb-2">
        Stage 2
      </p>
      <h2 class="text-3xl md:text-4xl font-bold text-white">
        Плей-офф
      </h2>
      <p class="mt-2 text-sm text-zinc-500">
        Single elimination, все матчи в формате BO3.
      </p>
    </header>

    <div class="grid gap-10 lg:grid-cols-[1fr_auto_1fr] items-start">
      <div>
        <p class="text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
          Полуфиналы
        </p>
        <div class="space-y-5">
          <PlayoffBracketMatch
            v-for="(semi, i) in bracket.semiFinals"
            :key="semi?.id ?? i"
            :match="semi ?? null"
          />
          <template v-if="bracket.semiFinals.length < 2">
            <PlayoffBracketMatch
              v-for="i in (2 - bracket.semiFinals.length)"
              :key="`placeholder-${i}`"
              :match="null"
            />
          </template>
        </div>
      </div>

      <div class="hidden lg:flex items-center justify-center pt-12">
        <UIcon
          name="i-lucide-chevron-right"
          class="size-8 text-zinc-700"
        />
      </div>

      <div>
        <p class="text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
          Финал
        </p>
        <div
          class="rounded-2xl border border-primary-500/30 bg-gradient-to-br from-primary-500/5 to-transparent p-4"
        >
          <PlayoffBracketMatch
            :match="bracket.final"
            placeholder="Финал ожидается"
          />
        </div>
      </div>
    </div>

    <div class="mt-10">
      <p class="text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
        Матч за 3-е место
      </p>
      <div class="max-w-md">
        <PlayoffBracketMatch
          :match="bracket.thirdPlace"
          placeholder="Матч за 3-е место ожидается"
        />
      </div>
    </div>
  </section>
</template>
