# Katrijn Vue Website Template

Vue 3 + TypeScript starter built with Vite, Tailwind CSS, Vue Router, Pinia, and a shadcn-vue-compatible UI base.

## Prerequisites

- Node.js 20+
- pnpm 10+

## Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
pnpm type-check
pnpm lint
```

## Project structure

- `src/components`: reusable app and UI components
- `src/views`: route-level pages
- `src/router`: route definitions
- `src/stores`: Pinia stores
- `src/lib`: shared utilities

## Add a new route

1. Create a new view in `src/views`, for example `ContactView.vue`.
2. Register a route in `src/router/index.ts` with `path`, `name`, and `component`.
3. Add a `RouterLink` in `src/components/AppNav.vue` if it should appear in navigation.

## Add a new store

1. Create `src/stores/<name>.ts` with `defineStore`.
2. Import and use the store in a component or view.
3. Keep shared app-level state in stores and local form state in component refs.
