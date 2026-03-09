<script setup lang="ts">
import AppNav from '@/components/AppNav.vue'
</script>

<template>
  <div class="min-h-screen bg-background text-foreground">
    <AppNav />
    <main class="mx-auto w-full max-w-4xl px-6 py-10">
      <RouterView />
    </main>
  </div>
</template>
