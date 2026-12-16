<script setup lang="ts">
const { t } = useI18n()
useRevelar()
useSeoMeta({ title: () => t('contacto.titulo'), description: () => t('contacto.entrada') })
</script>

<template>
  <div class="mx-auto w-full max-w-[1280px] px-5 py-14 md:px-10 md:py-20">
    <header class="max-w-3xl">
      <h1 class="fuente-display text-[clamp(2.25rem,6vw,4rem)]">{{ t('contacto.titulo') }}</h1>
      <div class="mt-6 h-2 w-40 bg-acento" aria-hidden="true" />
      <p class="medida-ancha mt-6 text-lg text-tinta-media">{{ t('contacto.entrada') }}</p>
      <p class="medida-ancha mt-3 text-tinta-media">{{ t('contacto.queIncluir') }}</p>
    </header>

    <div class="mt-12 grid gap-6 md:grid-cols-2">
      <section class="revelar bloque bg-acento p-6 text-acento-fg md:p-8">
        <h2 class="mono font-semibold uppercase">{{ t('contacto.porCorreo') }}</h2>
        <a
          :href="`mailto:${perfil.correo}`"
          class="pulsable mt-5 block break-all border-acento-fg bg-acento-fg px-5 py-4 text-lg
                 font-bold text-acento shadow-suave"
        >{{ perfil.correo }}</a>
      </section>

      <section class="revelar bloque bg-hundido p-6 md:p-8" style="--retraso: 60ms">
        <h2 class="mono font-semibold uppercase">{{ t('contacto.porLinkedin') }}</h2>
        <a
          :href="perfil.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="pulsable boton-hueco mt-5 flex items-center justify-between px-5 py-4 text-lg font-bold"
        >
          {{ t('contacto.abrirLinkedin') }}
          <span aria-hidden="true">↗</span>
        </a>
      </section>
    </div>

    <p class="revelar mono mt-8 flex items-center gap-2 text-tinta-tenue" style="--retraso: 120ms">
      <span class="size-2 bg-exito" aria-hidden="true" />
      {{ t('comun.disponible') }}
    </p>
  </div>
</template>
