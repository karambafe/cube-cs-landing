<script setup lang="ts">
interface Props {
  src: string;
  nickname: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const props = withDefaults(defineProps<Props>(), {
  size: 'sm',
});

const sizes: Record<NonNullable<Props['size']>, string> = {
  xs: 'size-6',
  sm: 'size-9',
  md: 'size-12',
  lg: 'size-16',
};

const initial = computed(() => props.nickname?.charAt(0)?.toUpperCase() ?? '?');
const failed = ref(false);
</script>

<template>
  <div
    :class="[
      'rounded-full overflow-hidden ring-1 ring-white/10 bg-zinc-800 flex items-center justify-center shrink-0',
      sizes[size],
    ]"
  >
    <img
      v-if="src && !failed"
      :src="src"
      :alt="nickname"
      class="w-full h-full object-cover"
      loading="lazy"
      @error="failed = true"
    />
    <span v-else class="text-zinc-300 text-xs font-semibold">{{ initial }}</span>
  </div>
</template>
