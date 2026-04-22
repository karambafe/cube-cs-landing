<script setup lang="ts">
import type { Stream } from '~~/shared/types';

defineProps<{ streams: Stream[] }>();

const icons: Record<string, string> = {
  twitch: 'i-simple-icons-twitch',
  youtube: 'i-simple-icons-youtube',
  kick: 'i-simple-icons-kick',
  vk: 'i-simple-icons-vk',
  other: 'i-lucide-video',
};
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <UButton
      v-for="stream in streams"
      :key="stream.url"
      :to="stream.url"
      target="_blank"
      :icon="icons[stream.platform] ?? icons.other"
      color="primary"
      variant="soft"
      size="md"
    >
      {{ stream.name }}
    </UButton>
  </div>
</template>
