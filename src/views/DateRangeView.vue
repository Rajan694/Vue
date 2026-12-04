<!--
  src/views/DateRangeView.vue — Module 7B: Date Range Picker & Dark-Mode CSS Vars

  Concepts demonstrated (from daterangeandTable/src/views/dateRange.vue):
  1. Using third-party `daterange-picker-vue3` with `v-model` and `:locale-data`
  2. Listening to custom component `@update` events
  3. Making third-party CSS adapt to Bootstrap 5.3 dark/light mode via CSS variables
     (`--bs-body-bg`, `--bs-emphasis-color`, `--bs-border-color`) scoped safely under `.daterangepicker`
-->
<template>
  <div>
    <ConceptHeader
      module-label="Module 7B — daterangeandTable"
      title="Date Range Picker & Theme-Aware CSS"
      description="Bind a two-date object using v-model, format dates inside @update, and style third-party calendar tables with Bootstrap CSS variables."
      source-path="src/views/DateRangeView.vue"
      :concepts="[
        'daterange-picker-vue3',
        'v-model (object)',
        '@update event',
        'CSS variables (--bs-*)',
      ]"
    />

    <div class="card">
      <div class="card-body">
        <label class="form-label fw-semibold d-block mb-2">
          Select a Date Range:
        </label>

        <date-range-picker
          opens="right"
          :locale-data="{ firstDay: 1, format: 'dd-mm-yyyy' }"
          v-model="dateRange"
          :show-dropdowns="false"
          :auto-apply="false"
          @update="updateDateRange"
        />

        <div class="mt-4 p-3 rounded border bg-body-tertiary">
          <div class="small fw-semibold mb-1">Reactive <code>dateRange</code> state:</div>
          <pre class="mb-2 small">{{ dateRange }}</pre>
          <div v-if="formattedRange" class="small text-success">
            Last <code>@update</code> formatted ISO range:
            <strong>{{ formattedRange }}</strong>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import ConceptHeader from "@/components/common/ConceptHeader.vue";
import DateRangePicker from "daterange-picker-vue3";
import "daterange-picker-vue3/dist/daterange-picker-vue3.css";

// Reactive ref holding startDate & endDate so the UI updates automatically
const dateRange = ref({
  startDate: "2023-10-10",
  endDate: "2023-10-21",
});

const formattedRange = ref("");

// Fired by <date-range-picker> when the user clicks Apply
function updateDateRange(range) {
  const start = new Date(range.startDate).toISOString().split("T")[0];
  const end = new Date(range.endDate).toISOString().split("T")[0];
  formattedRange.value = `${start} to ${end}`;
  console.log("[DateRangeView] Updated:", start, end);
}
</script>

<style>
/*
  Scope overrides to `.daterangepicker` so we don't accidentally affect
  other <table> elements across the rest of the app!
*/
.reportrange-text {
  background: inherit !important;
  color: var(--bs-body-color) !important;
  border-color: var(--bs-border-color) !important;
}

.daterangepicker {
  background-color: var(--bs-body-bg) !important;
  border-color: var(--bs-border-color) !important;
}

.daterangepicker .calendar-table {
  background-color: var(--bs-body-bg) !important;
  border: 1px solid var(--bs-border-color) !important;
}

.daterangepicker table,
.daterangepicker thead,
.daterangepicker tbody,
.daterangepicker tr,
.daterangepicker th,
.daterangepicker td {
  color: var(--bs-emphasis-color) !important;
  background-color: var(--bs-body-bg) !important;
}

.daterangepicker td.in-range {
  background-color: #ebf4f8 !important;
  color: var(--bs-gray-900) !important;
  border-color: transparent !important;
}

.daterangepicker td.active {
  background-color: #357ebd !important;
  color: #fff !important;
  border-color: transparent !important;
}

.daterangepicker .drp-calendar.left {
  border-left: 1px solid var(--bs-border-color) !important;
}
</style>
