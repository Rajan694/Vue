<!--
  src/views/TopicDetailView.vue — Dynamic Route Params & Programmatic Navigation

  Concepts demonstrated (from composition_store/AboutDetail.vue & lesson-2/AboutView.vue):
  1. Reading URL params in template via `$route.params.id`
  2. Reading URL params reactively in `<script setup>` using `useRoute()` + `computed()`
     (Important: if you only do `const id = ref(route.params.id)` without `computed` or
     `watch`, navigating from `/router-provide/2` to `/router-provide/1` reuses the
     component and `id` would stay stale! Using `computed()` keeps it always in sync.)
  3. Programmatic navigation via `useRouter()`:
     - `router.push(...)` (both path string and named route object)
     - `$router.back()`
     - Delayed navigation with `setTimeout`
-->
<template>
  <div>
    <ConceptHeader
      module-label="Module 3 — Dynamic Route"
      title="Topic Detail & Programmatic Navigation"
      description="Demonstrates reading dynamic route parameters reactively and navigating with useRouter()."
      source-path="src/views/TopicDetailView.vue"
      :concepts="['$route.params.id', 'useRoute()', 'computed()', 'useRouter().push', '$router.back()']"
    />

    <div class="card mb-4">
      <div class="card-body">
        <h3 class="h5 mb-3">Route Parameter Inspection</h3>
        <ul class="list-group mb-3">
          <li class="list-group-item">
            Template <code>$route.params.id</code>:
            <strong class="text-primary">{{ $route.params.id }}</strong>
          </li>
          <li class="list-group-item">
            Reactive <code>computed(() =&gt; route.params.id)</code>:
            <strong class="text-success">{{ routeId }}</strong>
          </li>
        </ul>

        <div class="d-flex flex-wrap gap-2">
          <!-- Declarative back button -->
          <RouterLink to="/router-provide" class="btn btn-primary btn-sm">
            Back via &lt;RouterLink&gt;
          </RouterLink>

          <!-- Imperative browser history back -->
          <button class="btn btn-secondary btn-sm" @click="$router.back()">
            Back via $router.back()
          </button>

          <!-- Navigate to a different param on the same route -->
          <button class="btn btn-info btn-sm" @click="goToFirst">
            router.push({ name: 'topic-detail', params: { id: 1 } })
          </button>

          <!-- Delayed programmatic redirect -->
          <button
            class="btn btn-warning btn-sm"
            :disabled="redirecting"
            @click="goHomeInTwoSec"
          >
            {{ redirecting ? "Redirecting to Home in 2s..." : "Go Home in 2s (setTimeout)" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onBeforeUnmount } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import ConceptHeader from "@/components/common/ConceptHeader.vue";

const route = useRoute();
const router = useRouter();

// Using computed() ensures `routeId` automatically updates if `:id` changes
// while staying on the same TopicDetailView component!
const routeId = computed(() => route.params.id);

const redirecting = ref(false);
let timerId = null;

const goToFirst = () => {
  router.push({ name: "topic-detail", params: { id: 1 } });
};

const goHomeInTwoSec = () => {
  redirecting.value = true;
  timerId = setTimeout(() => {
    router.push({ name: "home" });
  }, 2000);
};

// Always clean up active timers when leaving the component!
onBeforeUnmount(() => {
  if (timerId) clearTimeout(timerId);
});
</script>
