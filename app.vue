<template>
  <div>
    <UiToast class="z-[9999999]" />
    <CoreGlobalConfirmModal />
    <CoreNetworkStatusBanner />
    <NuxtLayout class="z-10">
      <NuxtPage class="z-10" />
    </NuxtLayout>
    
    <!-- Chat Widget - Bottom Right -->
    <!-- <div class="fixed bottom-6 right-6 z-[999998]">
      <ChatWidget />
    </div> -->
    
    <!-- Background Audio - Bottom Left -->
    <!-- <ClientOnly>
      <div class="fixed bottom-6 left-6 z-[999998]">
        <BackgroundAudio src="/audio/ambient-tranquility-serene-soundscapes-365048.mp3" />
      </div>
    </ClientOnly> -->
  </div>
</template>

<style>
body {
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
}
</style>

<script setup lang="ts">
// Global app configuration
import { useRealtimeNotifications } from '@/composables/core/useRealtimeNotifications'

useRealtimeNotifications()

useHead({
  title: 'Errander - Admin Portal',
  htmlAttrs: {
    lang: 'en'
  },
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'format-detection', content: 'telephone=no' }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'shortcut icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'manifest', href: '/site.webmanifest' }
  ]
})

useSeoMeta({
  title: 'Errander — Admin Portal',
  ogTitle: 'Errander — Admin Portal',
  description: 'Official Errander Administrator Portal. Manage users, vendors, and platform analytics with ease.',
  ogDescription: 'Official Errander Administrator Portal. Manage users, vendors, and platform analytics with ease.',
  keywords: 'Errander admin, logistics management, vendor portal, user management, platform analytics',
  author: 'Errander Team',
  ogType: 'website',
  ogUrl: 'https://Errander.com',
  ogImage: 'https://Errander.com/og-image.jpg',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Errander — Admin Portal',
  twitterDescription: 'Official Errander Administrator Portal. Manage users, vendors, and platform analytics with ease.',
  twitterImage: 'https://Errander.com/og-image.jpg'
})
</script>

<style>
/* Self-hosted Plus Jakarta Sans: no network round trip before the first heading, so no swap flash. */
@font-face {
  font-family: 'Plus Jakarta Sans';
  src: url('/fonts/PlusJakartaSans.woff2') format('woff2');
  font-weight: 200 800;
  font-style: normal;
  font-display: swap;
}

:root { --font-sans: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; }

html, body, #__nuxt, button, input, select, textarea, h1, h2, h3, h4, label, .btn, .font-sans {
  font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif !important;
}
</style>
