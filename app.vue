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
/* Self-hosted variable Plus Jakarta Sans (200–800, upright and italic, latin + latin-ext). */
@font-face {
  font-family: 'Plus Jakarta Sans';
  font-style: normal;
  font-weight: 200 800;
  font-display: swap;
  src: url('/fonts/pjs-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+25A0, U+25CF, U+2665, U+2666, U+2705, U+2713, U+2717, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Plus Jakarta Sans';
  font-style: normal;
  font-weight: 200 800;
  font-display: swap;
  src: url('/fonts/pjs-latin-ext.woff2') format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Plus Jakarta Sans';
  font-style: italic;
  font-weight: 200 800;
  font-display: swap;
  src: url('/fonts/pjs-latin-italic.woff2') format('woff2');
}
@font-face {
  font-family: 'Plus Jakarta Sans';
  font-style: italic;
  font-weight: 200 800;
  font-display: swap;
  src: url('/fonts/pjs-latin-ext-italic.woff2') format('woff2');
}

:root { --font-sans: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; }

html, body, #__nuxt, button, input, select, textarea, h1, h2, h3, h4, label, .btn, .font-sans {
  font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif !important;
  font-optical-sizing: auto;
}
</style>
