<script setup lang="ts">
// og-image dinámico está desactivado (ver nuxt.config.ts); una imagen estática sirve a todas las páginas.
const { url } = useSiteConfig()
useSeoMeta({
  ogImage: () => `${url}/og.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Camilo Rincón — Desarrollador fullstack'
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
