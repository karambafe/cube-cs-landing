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
    class: 'text-zinc-100 antialiased',
  },
});

const title = 'CUBE CS2 Cup — The Biggest CS2 Offline Tournament in Bali';
const description =
  'CUBE CS2 Cup: the biggest CS2 offline tournament in Bali. 40 players, 10 000 000 IDR prize pool. Groups, playoffs, teams and match results.';

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: '/share-image.jpg',
  twitterCard: 'summary_large_image',
  twitterImage: '/share-image.jpg',
});
</script>

<template>
  <UApp>
    <div class="fixed inset-0 bg-gradient-to-br from-violet-950/60 via-zinc-950 to-zinc-950 -z-10">
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(170,35,233,0.10),transparent_55%)]"
      />
    </div>
    <div class="min-h-screen flex flex-col">
      <AppHeader />

      <UMain class="flex-1">
        <NuxtPage />
      </UMain>

      <AppFooter />
    </div>
  </UApp>
</template>
