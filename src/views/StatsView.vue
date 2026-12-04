<!--
  src/views/StatsView.vue — Module 6B: Live Pinia Getters Across Routes

  Concepts demonstrated (from NoteBalls/src/views/ViewStats.vue):
  - Reading Pinia getters (`totalNotesCount`, `totalCharacters`) from a completely
    different route/view to see reactive global state in action.
-->
<template>
  <div>
    <ConceptHeader
      module-label="Module 6B — NoteBalls Stats"
      title="Notes Statistics (Pinia Getters)"
      description="Reads computed getters from useNotesStore() on a separate route. Add or edit notes on /notes and come back here!"
      source-path="src/views/StatsView.vue"
      :concepts="['Pinia Getters', 'Cross-route Global State', 'Bootstrap Table']"
    />

    <div class="card">
      <div class="card-body">
        <table class="table table-striped mb-3">
          <thead>
            <tr>
              <th scope="col">Statistic</th>
              <th scope="col">Live Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Number of Notes (<code>totalNotesCount</code>)</td>
              <td class="fw-bold">{{ notesStore.totalNotesCount }}</td>
            </tr>
            <tr>
              <td>
                Total Characters Across All Notes (<code>totalCharacters</code>)
              </td>
              <td class="fw-bold">{{ notesStore.totalCharacters }}</td>
            </tr>
          </tbody>
        </table>

        <RouterLink to="/notes" class="btn btn-primary btn-sm">
          &larr; Back to Notes
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from "vue-router";
import ConceptHeader from "@/components/common/ConceptHeader.vue";
import { useNotesStore } from "@/stores/useNotesStore";

const notesStore = useNotesStore();
</script>
