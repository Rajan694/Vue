<!--
  src/views/CompositionPiniaView.vue — Module 5: Composition API, Composables, Custom Directives & Pinia

  Concepts demonstrated (from composition_store):
  1. Custom local directive `v-autofocus` (`const vAutofocus = { mounted: ... }`)
  2. Composition API template ref (`const manualInput = ref(null)`)
  3. Side-by-side comparison:
     - Two `ComposableCounterCard` components -> Independent local state!
     - Two `PiniaCounterCard` components -> Synchronized global state!
-->
<template>
  <div>
    <ConceptHeader
      module-label="Module 5 — composition_store"
      title="Composition API, Custom Directives, Composables & Pinia"
      description="Compare local state from a Composable against global shared state from a Pinia Store, plus custom directives and template refs."
      source-path="src/views/CompositionPiniaView.vue"
      :concepts="[
        'script setup',
        'ref & reactive',
        'computed & watch',
        'useCounter() Composable',
        'Pinia Store',
        'v-autofocus Directive',
        'Template ref()',
      ]"
    />

    <!-- Section 1: Custom Directive & Template Ref -->
    <div class="card mb-4">
      <div class="card-header fw-semibold">
        1. Custom Directive (<code>v-autofocus</code>) &amp; Composition Template Ref
      </div>
      <div class="card-body">
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label small fw-semibold">
              Auto-focused on mount via <code>v-autofocus</code>:
            </label>
            <input
              v-autofocus
              type="text"
              class="form-control form-control-sm"
              placeholder="Focused automatically by v-autofocus!"
            />
          </div>
          <div class="col-md-6">
            <label class="form-label small fw-semibold">
              Manual focus via <code>ref="manualInput"</code>:
            </label>
            <div class="input-group input-group-sm">
              <input
                ref="manualInput"
                type="text"
                class="form-control"
                placeholder="Click button to focus me"
              />
              <button class="btn btn-outline-primary" @click="focusManualInput">
                Focus Input
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Section 2: Composable (Local State per Instance) -->
    <h3 class="h5 mb-2">
      2. Composable (<code>useCounter()</code>) &mdash; Independent Local State
    </h3>
    <p class="small text-body-secondary mb-3">
      Click <strong>+</strong> on Card A and notice Card B stays at <code>0</code>.
      Composables share <em>logic</em>, not state!
    </p>
    <div class="row g-3 mb-4">
      <div class="col-md-6">
        <ComposableCounterCard label="Composable Instance A" />
      </div>
      <div class="col-md-6">
        <ComposableCounterCard label="Composable Instance B" />
      </div>
    </div>

    <!-- Section 3: Pinia Store (Global Shared State) -->
    <h3 class="h5 mb-2">
      3. Pinia Store (<code>useCounterStore()</code>) &mdash; Shared Global State
    </h3>
    <p class="small text-body-secondary mb-3">
      Click <strong>+</strong> on Store Card A and watch Store Card B update simultaneously!
    </p>
    <div class="row g-3">
      <div class="col-md-6">
        <PiniaCounterCard label="Pinia Consumer A" />
      </div>
      <div class="col-md-6">
        <PiniaCounterCard label="Pinia Consumer B" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import ConceptHeader from "@/components/common/ConceptHeader.vue";
import ComposableCounterCard from "@/components/composition/ComposableCounterCard.vue";
import PiniaCounterCard from "@/components/composition/PiniaCounterCard.vue";

// 1. Custom local directive in <script setup>:
// Any camelCase variable starting with `v` (vAutofocus) becomes `v-autofocus` in template!
const vAutofocus = {
  mounted: (el) => {
    el.focus();
  },
};

// 2. Composition API template ref (variable name must match `ref="manualInput"`)
const manualInput = ref(null);
const focusManualInput = () => {
  manualInput.value?.focus();
};
</script>
