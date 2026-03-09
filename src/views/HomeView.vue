<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

import AppButton from '@/components/AppButton.vue'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { useSiteStore } from '@/stores/site'

const siteStore = useSiteStore()
const { siteTitle, upperTitle } = storeToRefs(siteStore)

const draftTitle = ref(siteTitle.value)

function applyTitle() {
  siteStore.setTitle(draftTitle.value)
}
</script>

<template>
  <section class="space-y-6">
    <div class="space-y-2">
      <p class="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Vue + Tailwind starter</p>
      <h1 class="text-3xl font-semibold tracking-tight">{{ siteTitle }}</h1>
      <p class="text-sm text-muted-foreground">Getter preview: {{ upperTitle }}</p>
    </div>

    <Card class="max-w-xl">
      <CardHeader>
        <CardTitle>Template is ready</CardTitle>
        <CardDescription>
          Router, Pinia, Tailwind, and shadcn-vue-style components are already wired.
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-3">
        <label class="text-sm font-medium" for="site-title">Site title</label>
        <input
          id="site-title"
          v-model="draftTitle"
          class="h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm outline-none ring-offset-background transition focus-visible:ring-2 focus-visible:ring-primary"
          placeholder="Enter your website title"
          type="text"
        />
      </CardContent>
      <CardFooter class="gap-3">
        <AppButton @click="applyTitle">Apply title</AppButton>
        <Button variant="secondary" @click="draftTitle = 'Katrijn Site'">Reset</Button>
      </CardFooter>
    </Card>
  </section>
</template>
