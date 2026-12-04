<!--
  src/components/common/ConceptHeader.vue — Reusable Tutorial Banner

  Concepts shown here:
  - `defineProps()` with typed defaults in `<script setup>`
  - Reusable UI component shared across every tutorial page
-->
<template>
  <div class="card border-primary mb-4">
    <div class="card-body">
      <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
        <div>
          <span class="badge bg-primary mb-2">{{ moduleLabel }}</span>
          <h2 class="card-title h4 mb-1">{{ title }}</h2>
          <p class="card-text text-body-secondary mb-2">{{ description }}</p>
        </div>
        <code v-if="sourcePath" class="small px-2 py-1 rounded border">
          {{ sourcePath }}
        </code>
      </div>

      <div v-if="concepts.length" class="d-flex flex-wrap gap-2 mt-2">
        <span
          v-for="concept in concepts"
          :key="concept"
          class="badge text-bg-secondary"
        >
          {{ concept }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  moduleLabel: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  sourcePath: {
    type: String,
    default: "",
  },
  concepts: {
    type: Array,
    default: () => [],
  },
});
</script>
