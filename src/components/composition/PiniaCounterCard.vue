<!--
  src/components/composition/PiniaCounterCard.vue

  Concepts demonstrated (from composition_store/TempComp.vue):
  1. Consuming a Pinia store (`useCounterStore()`) inside `<script setup>`
  2. Calling store actions (`store.increment`, `store.decrement`)
  3. Reading reactive store state (`store.counter`) and getters (`store.oddOrEven`)
  4. Proving Pinia is SHARED globally: updating one card updates every card!
-->
<template>
  <div class="card h-100 border-warning">
    <div class="card-header d-flex justify-content-between align-items-center">
      <span class="fw-semibold">{{ label }}</span>
      <span
        class="badge"
        :class="store.oddOrEven === 'Even' ? 'bg-primary' : 'bg-danger'"
      >
        {{ store.oddOrEven }}
      </span>
    </div>
    <div class="card-body">
      <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
        <button
          class="btn btn-sm btn-outline-warning"
          @click="store.decrement(2)"
        >
          --
        </button>
        <button
          class="btn btn-sm btn-outline-warning"
          @click="store.decrement(1)"
        >
          -
        </button>

        <span class="fs-5 fw-bold px-2">
          Store Counter: {{ store.counter }}
        </span>

        <button class="btn btn-sm btn-warning" @click="store.increment(1)">
          +
        </button>
        <button class="btn btn-sm btn-warning" @click="store.increment(2)">
          ++
        </button>
        <button
          class="btn btn-sm btn-outline-secondary ms-auto"
          @click="store.reset()"
        >
          Reset
        </button>
      </div>
      <div class="small text-body-secondary">
        Both Pinia cards read from the exact same singleton store.
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCounterStore } from "@/stores/useCounterStore";

defineProps({
  label: {
    type: String,
    required: true,
  },
});

const store = useCounterStore();
</script>
