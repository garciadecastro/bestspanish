<script setup>
// Pantalla pública de bienvenida. Ruta: /
</script>

<template>
  <main class="bienvenida">
    <h1 class="bienvenida__titulo">BestSpanish</h1>
    <p class="bienvenida__subtitulo">Plataforma interactiva de español</p>
  </main>
</template>

<style scoped>
.bienvenida {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 2rem 1.5rem;
}

.bienvenida__titulo {
  color: var(--color-acento);
}

.bienvenida__subtitulo {
  color: var(--color-texto-suave);
}
</style>