<!--
  src/views/RouterProvideView.vue — Module 3: Vue Router & Provide/Inject

  Combines concepts from `lesson-2` and `composition_store`:
  1. Provide / Inject: Deep child receiving data directly from `App.vue`
  2. Dynamic Route Links: `/router-provide/:id` using `<RouterLink>`
  3. Catch-all 404 Route testing (`/:pathMatch(.*)*`)
-->
<template>
  <div>
    <ConceptHeader
      module-label="Module 3 — lesson-2 & composition_store"
      title="Vue Router, Dynamic Params, Provide/Inject & 404"
      description="Navigate using declarative <RouterLink>, pass dynamic URL parameters, test the catch-all 404 route, and share ancestor data with provide/inject."
      source-path="src/views/RouterProvideView.vue"
      :concepts="[
        '<RouterLink>',
        'Dynamic :id params',
        'useRoute & useRouter',
        'provide() & inject()',
        '404 /:pathMatch(.*)*',
      ]"
    />

    <!-- Section 1: Provide / Inject -->
    <div class="card mb-4">
      <div class="card-header fw-semibold">
        1. Provide / Inject (Ancestor &rarr; Descendant without Props)
      </div>
      <div class="card-body">
        <p class="small text-body-secondary">
          <code>App.vue</code> calls <code>provide("appMessage", ref(...))</code>.
          This page passes NO props to <code>ProvideInjectChild</code>, yet the
          child reads and updates it directly:
        </p>
        <ProvideInjectChild />
      </div>
    </div>

    <!-- Section 2: Dynamic Routes -->
    <div class="card mb-4">
      <div class="card-header fw-semibold">
        2. Dynamic Route Parameters (<code>/router-provide/:id</code>)
      </div>
      <div class="card-body">
        <p class="small text-body-secondary">
          Click any topic below to open <code>TopicDetailView.vue</code> with a
          dynamic <code>:id</code> route parameter:
        </p>
        <div class="list-group">
          <RouterLink
            v-for="item in topics"
            :key="item.id"
            :to="{ name: 'topic-detail', params: { id: item.id } }"
            class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
          >
            <span>{{ item.title }}</span>
            <span class="badge bg-primary rounded-pill">id: {{ item.id }}</span>
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Section 3: 404 Catch-all Route -->
    <div class="card border-danger">
      <div class="card-header fw-semibold text-danger">
        3. Catch-All 404 Route (<code>/:pathMatch(.*)*</code>)
      </div>
      <div class="card-body d-flex flex-wrap justify-content-between align-items-center gap-2">
        <span class="small text-body-secondary">
          Any unmatched URL falls through to <code>NotFoundView.vue</code>.
        </span>
        <RouterLink to="/non-existent-page-demo" class="btn btn-sm btn-outline-danger">
          Test 404 Route &rarr;
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";
import ConceptHeader from "@/components/common/ConceptHeader.vue";
import ProvideInjectChild from "@/components/router/ProvideInjectChild.vue";

const topics = ref([
  { id: 1, title: "Topic 1: Declarative Routing (<RouterLink>)" },
  { id: 2, title: "Topic 2: Reading Params (useRoute().params.id)" },
  { id: 3, title: "Topic 3: Programmatic Navigation (router.push & back)" },
  { id: 4, title: "Topic 4: Reacting to Same-Route Param Changes" },
]);
</script>
