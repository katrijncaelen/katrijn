<template>
  <header class="border-b bg-card">
    <nav class="mx-auto flex w-full max-w-4xl items-center justify-between px-6 py-4">
      <RouterLink to="/" class="text-sm font-semibold tracking-wide text-foreground">Katrijn</RouterLink>
      <div class="flex items-center gap-5 text-sm text-muted-foreground">
        <RouterLink to="/" class="transition-colors hover:text-foreground">Home</RouterLink>
        <RouterLink to="/about" class="transition-colors hover:text-foreground">About</RouterLink>
      </div>
    </nav>
  </header>
</template>
