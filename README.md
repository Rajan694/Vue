# Vue 3 Mastery — Interactive Tutorial & Revision Project

This project consolidates all of your Vue 3 learning modules (`lesson-1`, `lesson-2`, `composition_store`, `NoteBalls`, and `daterangeandTable`) into a single, heavily commented Vite + Vue 3 application.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Module Map

| Route | View File | Concepts Covered |
| --- | --- | --- |
| `/` | `src/views/HomeView.vue` | Curriculum overview & Vue 3 mental model cheat sheet |
| `/options-basics` | `src/views/OptionsBasicsView.vue` | Options API (`data`, `methods`, `watch`), `props`, `$attrs`, `v-model`, `$refs`, `v-if`/`v-else`, `v-for`, single & named slots |
| `/lifecycle-dynamic` | `src/views/LifecycleDynamicView.vue` | All 8 lifecycle hooks, `<component :is>`, `<KeepAlive>`, `<Teleport>` |
| `/router-provide` | `src/views/RouterProvideView.vue` | Vue Router 4, dynamic `:id` params, `provide()` / `inject()`, 404 catch-all |
| `/router-provide/:id` | `src/views/TopicDetailView.vue` | `useRoute()`, reactive `computed` params, `useRouter().push`, `$router.back()` |
| `/http-axios` | `src/views/HttpAxiosView.vue` | `axios.get`, `async`/`await`, loading/empty states, `try`/`catch` errors |
| `/composition-pinia` | `src/views/CompositionPiniaView.vue` | `<script setup>`, `ref`, `reactive`, `computed`, `watch`, `useCounter` composable, Pinia store, `v-autofocus` |
| `/notes` & `/stats` | `src/views/NotesView.vue`, `src/views/StatsView.vue` | Full Pinia CRUD, `defineProps` / `defineEmits`, `@keyup.enter`, cross-route getters |
| `/datatable` | `src/views/DataTableView.vue` | `datatables.net-vue3`, Bootstrap 5 styling, search/sort/select, Excel export (`jszip`) |
| `/daterange` | `src/views/DateRangeView.vue` | `daterange-picker-vue3`, `v-model`, `@update`, Bootstrap CSS variables |
| `/charts` | `src/views/ChartView.vue` | `vue-chartjs`, `ChartJS.register`, multi-ring Doughnut, `circumference(ctx)` |
