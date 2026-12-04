<!--
  src/views/HomeView.vue — Vue 3 Mastery Curriculum Dashboard

  Serves as your central revision hub! Each card links to an interactive tutorial
  page built directly from your earlier Vue learning projects, complete with
  heavily commented source files for quick memorization.
-->
<template>
  <div>
    <!-- Hero Banner -->
    <div class="p-4 p-md-5 mb-4 rounded-3 border bg-body-tertiary">
      <div class="d-flex align-items-center gap-3 mb-3">
        <img src="@/assets/logo.svg" alt="Vue 3" width="44" height="38" />
        <div>
          <h1 class="h2 mb-0">Vue 3 Mastery — All-in-One Learning Project</h1>
          <p class="text-body-secondary mb-0">
            Every concept from your Vue lessons organized into interactive pages
            with commented source code.
          </p>
        </div>
      </div>

      <!-- Quick Mental Model Cheat Sheet -->
      <div class="row g-3 mt-2">
        <div class="col-md-4">
          <div class="p-3 rounded border h-100">
            <h3 class="h6 text-primary mb-1">Options API vs &lt;script setup&gt;</h3>
            <p class="small text-body-secondary mb-0">
              Options API splits code into <code>data</code>, <code>methods</code>,
              <code>watch</code>. Composition API groups features together using
              <code>ref</code>, <code>reactive</code>, <code>computed</code>.
            </p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="p-3 rounded border h-100">
            <h3 class="h6 text-success mb-1">Props Down, Events Up</h3>
            <p class="small text-body-secondary mb-0">
              Pass data to children via <code>props</code>. Send actions back up
              to parents via <code>$emit</code> / <code>defineEmits</code>.
            </p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="p-3 rounded border h-100">
            <h3 class="h6 text-warning mb-1">Composable vs Pinia Store</h3>
            <p class="small text-body-secondary mb-0">
              A composable creates <strong>local</strong> state per component. A
              Pinia store holds <strong>global</strong> shared state across all pages.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Curriculum Grid -->
    <h2 class="h4 mb-3">Tutorial Modules</h2>
    <div class="row g-3">
      <div
        v-for="mod in modules"
        :key="mod.route"
        class="col-md-6 col-lg-4"
      >
        <div class="card h-100 shadow-sm">
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge" :class="mod.badgeClass">{{ mod.tag }}</span>
              <code class="small text-body-secondary">{{ mod.route }}</code>
            </div>
            <h3 class="h5 card-title">{{ mod.title }}</h3>
            <p class="card-text small text-body-secondary flex-grow-1">
              {{ mod.summary }}
            </p>
            <div class="mb-3 d-flex flex-wrap gap-1">
              <span
                v-for="topic in mod.topics"
                :key="topic"
                class="badge text-bg-secondary fw-normal"
              >
                {{ topic }}
              </span>
            </div>
            <RouterLink :to="mod.route" class="btn btn-outline-primary btn-sm mt-auto">
              Open Module &rarr;
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from "vue-router";

const modules = [
  {
    tag: "Module 1",
    badgeClass: "bg-primary",
    route: "/options-basics",
    title: "Options API, Props, Slots & Refs",
    summary:
      "Core template syntax, data(), methods, v-model, v-if/v-else, v-for, watch, $attrs, $refs, default & named slots.",
    topics: ["props", "$attrs", "v-model", "v-for", "watch", "slots", "$refs"],
  },
  {
    tag: "Module 2",
    badgeClass: "bg-primary",
    route: "/lifecycle-dynamic",
    title: "Lifecycle, Dynamic Components & Teleport",
    summary:
      "Watch all 8 Options API lifecycle hooks fire live, switch dynamic components with <component :is>, and render outside #app with <Teleport>.",
    topics: ["Lifecycle Hooks", "<component :is>", "KeepAlive", "<Teleport>"],
  },
  {
    tag: "Module 3",
    badgeClass: "bg-info text-dark",
    route: "/router-provide",
    title: "Vue Router, Provide/Inject & 404",
    summary:
      "Dynamic route params, programmatic navigation (push/back), app-level provide() & inject(), and catch-all 404 routes.",
    topics: ["useRoute", "useRouter", "provide/inject", "404 Catch-all"],
  },
  {
    tag: "Module 4",
    badgeClass: "bg-info text-dark",
    route: "/http-axios",
    title: "HTTP Requests & Errors with Axios",
    summary:
      "Async data fetching on mount, loading & empty states, card rendering, and try/catch HTTP error status handling.",
    topics: ["axios.get", "async/await", "loading state", "try/catch"],
  },
  {
    tag: "Module 5",
    badgeClass: "bg-success",
    route: "/composition-pinia",
    title: "Composition API, Composables & Pinia",
    summary:
      "Compare ref() vs reactive(), computed(), watch(), custom directive (v-autofocus), reusable composables, and shared Pinia stores.",
    topics: ["script setup", "ref/reactive", "useCounter", "Pinia", "v-autofocus"],
  },
  {
    tag: "Module 6",
    badgeClass: "bg-warning text-dark",
    route: "/notes",
    title: "Notes CRUD App & Live Stats",
    summary:
      "Full Create/Read/Update/Delete workflow using Pinia actions & getters, child $emit events, and cross-page state on /stats.",
    topics: ["Pinia CRUD", "defineEmits", "@keyup.enter", "Getters (/stats)"],
  },
  {
    tag: "Module 7A",
    badgeClass: "bg-secondary",
    route: "/datatable",
    title: "DataTable & Excel Export",
    summary:
      "Interactive DataTables.net integration with Bootstrap 5 styling, search, sorting, pagination, row selection, and Excel export.",
    topics: ["datatables.net-vue3", "Search/Sort", "Select", "Excel (jszip)"],
  },
  {
    tag: "Module 7B",
    badgeClass: "bg-secondary",
    route: "/daterange",
    title: "Date Range Picker & Theme CSS",
    summary:
      "daterange-picker-vue3 bound with v-model, @update callback formatting, and Bootstrap dark/light CSS variable overrides.",
    topics: ["daterange-picker-vue3", "v-model", "@update", "CSS Vars"],
  },
  {
    tag: "Module 7C",
    badgeClass: "bg-secondary",
    route: "/charts",
    title: "Chart.js Multi-Ring Doughnut",
    summary:
      "vue-chartjs Doughnut chart with registered Chart.js plugins, dynamic circumference callback, custom legend & tooltips.",
    topics: ["vue-chartjs", "ChartJS.register", "circumference()", "Plugins"],
  },
];
</script>
