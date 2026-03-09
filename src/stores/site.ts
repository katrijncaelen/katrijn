import { defineStore } from 'pinia'

const FALLBACK_TITLE = 'Katrijn Site'

export const useSiteStore = defineStore('site', {
  state: () => ({
    siteTitle: FALLBACK_TITLE,
  }),
  getters: {
    upperTitle: (state) => state.siteTitle.toUpperCase(),
  },
  actions: {
    setTitle(next: string) {
      const value = next.trim()
      this.siteTitle = value.length > 0 ? value : FALLBACK_TITLE
    },
  },
})
