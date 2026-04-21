<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <UFooter :ui="{ root: 'border-t border-[var(--tournament-border)] bg-zinc-950/60' }">
    <template #left>
      <p class="text-sm text-zinc-400">
        © {{ year }} CUBE. Все матчи из CS2-турнира компании.
      </p>
    </template>
    <template #right>
      <span class="text-xs text-zinc-500">
        Powered by FaceIT Data API
      </span>
    </template>
  </UFooter>
</template>
