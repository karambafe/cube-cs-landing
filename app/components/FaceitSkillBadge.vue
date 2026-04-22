<script setup lang="ts">
const props = defineProps<{ level: number; size?: number }>();

const LEVEL_COLORS: Record<number, string> = {
  1: '#626262',
  2: '#1ce400',
  3: '#1ce400',
  4: '#9ef01a',
  5: '#ffd700',
  6: '#ffd700',
  7: '#f5a623',
  8: '#f0710a',
  9: '#e84c05',
  10: '#e51313',
};

const sz = computed(() => props.size ?? 26);
const cx = computed(() => sz.value / 2);
const cy = computed(() => sz.value / 2);
const r = computed(() => (sz.value * 10) / 26);
const strokeW = computed(() => (sz.value * 2.5) / 26);
const color = computed(() => LEVEL_COLORS[props.level] ?? '#626262');
const circumference = computed(() => 2 * Math.PI * r.value);
const arcLength = computed(() => circumference.value * 0.75);
const gapLength = computed(() => circumference.value * 0.25);
const fontSize = computed(() => (sz.value * 8) / 26);
</script>

<template>
  <svg :width="sz" :height="sz" :viewBox="`0 0 ${sz} ${sz}`" class="shrink-0">
    <!-- dark fill -->
    <circle :cx="cx" :cy="cy" :r="r + strokeW / 2 + 0.5" fill="#111" />
    <!-- track -->
    <circle
      :cx="cx"
      :cy="cy"
      :r="r"
      fill="none"
      stroke="#2d2d2d"
      :stroke-width="strokeW"
      :stroke-dasharray="`${arcLength} ${gapLength}`"
      stroke-linecap="round"
      :transform="`rotate(135 ${cx} ${cy})`"
    />
    <!-- colored arc -->
    <circle
      :cx="cx"
      :cy="cy"
      :r="r"
      fill="none"
      :stroke="color"
      :stroke-width="strokeW"
      :stroke-dasharray="`${arcLength} ${gapLength}`"
      stroke-linecap="round"
      :transform="`rotate(135 ${cx} ${cy})`"
    />
    <!-- level number -->
    <text
      :x="cx"
      :y="cy"
      text-anchor="middle"
      dominant-baseline="central"
      :font-size="fontSize"
      font-weight="700"
      :fill="color"
      font-family="sans-serif"
    >
      {{ level }}
    </text>
  </svg>
</template>
