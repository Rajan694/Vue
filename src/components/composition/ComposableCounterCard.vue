<!--
  src/components/composition/ComposableCounterCard.vue

  Concepts demonstrated (from composition_store/HelloWorld.vue):
  1. Calling a custom Composable `useCounter()` inside `<script setup>`
  2. Receiving typed props via `defineProps()`
  3. Comparing `ref` (`counter`) and `reactive` (`counterData.count`) updated together
  4. Dynamic `:class` binding reacting to `computed` (`oddOrEven`)
-->
<template>
  <div class="card h-100 border-success">
    <div class="card-header d-flex justify-content-between align-items-center">
      <span class="fw-semibold">{{ label }}</span>
      <span
        class="badge"
        :class="oddOrEven === 'Even' ? 'bg-primary' : 'bg-danger'"
      >
        {{ oddOrEven }}
      </span>
    </div>
    <div class="card-body">
      <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
        <button class="btn btn-sm btn-outline-primary" @click="decrement(2)">
          --
        </button>
        <button class="btn btn-sm btn-outline-primary" @click="decrement(1)">
          -
        </button>

        <span class="fs-5 fw-bold px-2">
          ref: {{ counter }} | reactive: {{ counterData.count }}
        </span>

        <button class="btn btn-sm btn-primary" @click="increment(1)">+</button>
        <button class="btn btn-sm btn-primary" @click="increment(2)">++</button>
        <button class="btn btn-sm btn-outline-secondary ms-auto" @click="reset">
          Reset
        </button>
      </div>
      <div class="small text-body-secondary">
        Last action (from <code>reactive</code>):
        <code>{{ counterData.lastAction }}</code>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCounter } from "@/composables/useCounter";

// Props declared with compile-time macro `defineProps`
defineProps({
  label: {
    type: String,
    required: true,
  },
});

// Each component calling useCounter() receives its OWN isolated reactive state!
const { counter, counterData, oddOrEven, increment, decrement, reset } =
  useCounter();
</script>
