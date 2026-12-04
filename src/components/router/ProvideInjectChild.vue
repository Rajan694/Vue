<!--
  src/components/router/ProvideInjectChild.vue

  Concepts demonstrated (from lesson-2/App.vue + lesson-2/HelloWorld.vue):
  1. `inject("appMessage")` receives the reactive ref provided by `App.vue`
     WITHOUT passing any props through intermediate parent components!
  2. Shows how `provide`/`inject` avoids "prop drilling".
-->
<template>
  <div class="p-3 rounded border border-info bg-body-tertiary">
    <div class="small text-body-secondary mb-1">
      Inside <code>ProvideInjectChild.vue</code> (received via <code>inject("appMessage")</code>):
    </div>
    <p class="fw-semibold text-info mb-2">{{ appMessage }}</p>

    <div class="input-group input-group-sm">
      <span class="input-group-text">Update Provided Ref</span>
      <input
        v-model="appMessage"
        type="text"
        class="form-control"
        placeholder="Edit the shared provided message..."
      />
    </div>
    <div class="form-text">
      Because <code>App.vue</code> provided a <code>ref</code>, editing it here
      updates everywhere it's injected!
    </div>
  </div>
</template>

<script setup>
import { inject } from "vue";

// Inject the key provided in `src/App.vue` (second argument is an optional fallback)
const appMessage = inject("appMessage", "Fallback if not provided");
</script>
