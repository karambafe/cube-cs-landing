<script setup lang="ts">
interface Props {
  src: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
});

const sizes: Record<NonNullable<Props['size']>, string> = {
  xs: 'size-6',
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-14',
  xl: 'size-20',
};

const initial = computed(() => props.name?.charAt(0)?.toUpperCase() ?? '?');
const failed = ref(false);
</script>

<template>
  <div
    :class="[
      'relative rounded-lg overflow-hidden bg-zinc-800/80 ring-1 ring-white/5 flex items-center justify-center shrink-0',
      sizes[size],
    ]"
  >
    <img
      v-if="src && !failed"
      :src="src"
      :alt="name"
      class="w-full h-full object-cover"
      loading="lazy"
      @error="failed = true"
    />
    <span v-else class="text-zinc-300 font-semibold">{{ initial }}</span>
  </div>
</template>
