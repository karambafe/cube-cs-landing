<script setup lang="ts">
import type { TournamentInfo } from '~~/shared/types';

defineProps<{ info: TournamentInfo }>();
</script>

<template>
  <section class="w-full bg-gradient-to-br from-violet-950 via-zinc-950 to-zinc-950 relative">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(170,35,233,0.25),transparent_60%)]" />
    <div class="relative max-w-7xl mx-auto px-6 py-8">
      <h1 class="hidden">{{ info.name }}</h1>

      <picture>
      <source
        v-if="info.cover_vertical"
        :srcset="info.cover_vertical"
        media="(max-width: 767px)"
      />
      <img
        v-if="info.cover_horizontal"
        :src="info.cover_horizontal"
        :alt="info.name"
        class="w-full rounded-xl object-cover md:aspect-video aspect-[2/3]"
      />
      </picture>
    </div>
  </section>
</template>
