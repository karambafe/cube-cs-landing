<script setup lang="ts">
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'ru',
    class: 'dark'
  },
  bodyAttrs: {
    class: 'bg-zinc-950 text-zinc-100 antialiased'
  }
})

const title = 'CUBE CS2 Cup'
const description = 'Результаты CS2-турнира компании CUBE: группы, плей-офф, команды и матчи.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterCard: 'summary_large_image'
})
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
