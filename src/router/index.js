/**
 * src/router/index.js — Vue Router 4 Configuration
 *
 * Concepts covered:
 * 1. `createRouter` + `createWebHistory` (clean HTML5 URLs without `#`)
 * 2. Named routes (`name: "..."`) for programmatic navigation via `router.push({ name: ... })`
 * 3. Dynamic route parameters (`/router-provide/:id`)
 * 4. Catch-all 404 route (`/:pathMatch(.*)*`) — MUST be last!
 */
import { createRouter, createWebHistory } from "vue-router";

import HomeView from "@/views/HomeView.vue";
import OptionsBasicsView from "@/views/OptionsBasicsView.vue";
import LifecycleDynamicView from "@/views/LifecycleDynamicView.vue";
import RouterProvideView from "@/views/RouterProvideView.vue";
import TopicDetailView from "@/views/TopicDetailView.vue";
import HttpAxiosView from "@/views/HttpAxiosView.vue";
import CompositionPiniaView from "@/views/CompositionPiniaView.vue";
import NotesView from "@/views/NotesView.vue";
import StatsView from "@/views/StatsView.vue";
import DataTableView from "@/views/DataTableView.vue";
import DateRangeView from "@/views/DateRangeView.vue";
import ChartView from "@/views/ChartView.vue";
import NotFoundView from "@/views/NotFoundView.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/options-basics",
    name: "options-basics",
    component: OptionsBasicsView,
  },
  {
    path: "/lifecycle-dynamic",
    name: "lifecycle-dynamic",
    component: LifecycleDynamicView,
  },
  {
    path: "/router-provide",
    name: "router-provide",
    component: RouterProvideView,
  },
  {
    // Dynamic segment `:id` is accessible via `route.params.id` or `$route.params.id`
    path: "/router-provide/:id",
    name: "topic-detail",
    component: TopicDetailView,
  },
  {
    path: "/http-axios",
    name: "http-axios",
    component: HttpAxiosView,
  },
  {
    path: "/composition-pinia",
    name: "composition-pinia",
    component: CompositionPiniaView,
  },
  {
    path: "/notes",
    name: "notes",
    component: NotesView,
  },
  {
    path: "/stats",
    name: "stats",
    component: StatsView,
  },
  {
    path: "/datatable",
    name: "datatable",
    component: DataTableView,
  },
  {
    path: "/daterange",
    name: "daterange",
    component: DateRangeView,
  },
  {
    path: "/charts",
    name: "charts",
    component: ChartView,
  },
  {
    // Catch-all 404 route: matches any URL not listed above
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFoundView,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
