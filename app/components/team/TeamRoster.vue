<script setup lang="ts">
import type { Player } from '~~/shared/types';

defineProps<{ roster: Player[]; leaderId?: string }>();
</script>

<template>
  <ul class="grid gap-2 sm:grid-cols-2">
    <li v-for="player in roster" :key="player.id">
      <a
        :href="`https://www.faceit.com/en/players/${player.nickname}`"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center gap-3 rounded-xl border border-white/5 bg-[var(--tournament-surface)] hover:bg-[var(--tournament-surface-hover)] hover:border-primary-500/30 transition px-4 py-3"
      >
        <PlayerAvatar :src="player.avatar" :nickname="player.nickname" size="sm" />
        <div class="flex-1 min-w-0">
          <p class="text-white font-medium truncate">
            {{ player.nickname }}
          </p>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <UBadge
            v-if="leaderId && player.id === leaderId"
            color="primary"
            variant="soft"
            size="xs"
          >
            Leader
          </UBadge>
          <span class="text-sm text-zinc-500 tabular-nums">{{ player.faceitElo }}</span>
          <FaceitSkillBadge :level="player.skillLevel" :size="26" />
        </div>
      </a>
    </li>
  </ul>
</template>
