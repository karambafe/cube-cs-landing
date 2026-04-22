<script setup lang="ts">
useHead({
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
  link: [
    { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
    { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    { rel: 'icon', href: '/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
  ],
  htmlAttrs: {
    lang: 'en',
    class: 'dark',
  },
  bodyAttrs: {
    class: 'bg-zinc-950 text-zinc-100 antialiased',
  },
});

const title = 'CUBE CS2 Cup';
const description = 'CUBE CS2 Cup results: groups, playoffs, teams and matches.';

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: '/cube-cover.jpg',
  twitterCard: 'summary_large_image',
  twitterImage: '/cube-cover.jpg',
});
</script>

<template>
  <UApp>
    <div class="min-h-screen flex flex-col bg-zinc-950">
      <AppHeader />

      <UMain class="flex-1">
        <NuxtPage />
      </UMain>

      <AppFooter />
    </div>
  </UApp>
</template>
