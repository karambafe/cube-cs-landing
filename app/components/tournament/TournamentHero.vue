<script setup lang="ts">
import type { TournamentInfo } from '~~/shared/types';

defineProps<{ info: TournamentInfo }>();
</script>

<template>
  <section class="w-full">
    <div class="max-w-7xl mx-auto px-6 py-8">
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
