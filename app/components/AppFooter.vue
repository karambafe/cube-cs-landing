<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
  <UFooter :ui="{ root: 'border-t border-[var(--tournament-border)] bg-zinc-950/60' }">
    <template #left>
      <p class="text-sm text-zinc-400">© {{ year }} CUBE</p>
    </template>
    <template #right>
      <span class="text-xs text-zinc-500">
        Made by
        <a
          href="https://github.com/karambafe"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-zinc-300 transition-colors"
          >karambafe</a
        >
      </span>
    </template>
  </UFooter>
</template>
