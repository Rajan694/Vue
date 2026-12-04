<!--
  src/App.vue — Root Application Component

  Concepts shown here:
  1. Layout shell: Persistent <NavBar /> + dynamic <RouterView />
  2. App-level `provide()`: Shares `providedMessage` with ANY deeply nested
     descendant component without prop-drilling (consumed via `inject` in Module 3).
-->
<template>
  <NavBar />

  <!-- Top padding accounts for the `fixed-top` Bootstrap navbar -->
  <main class="container app-main">
    <RouterView />
  </main>
</template>

<script setup>
import { provide, ref } from "vue";
import { RouterView } from "vue-router";
import NavBar from "@/components/layout/NavBar.vue";

// App-level reactive value shared via Provide/Inject (see Module 3: Router & Provide/Inject)
const providedMessage = ref("Hello from App.vue via provide()!");

// Any child/grandchild can call inject("appMessage") or Options API `inject: ["appMessage"]`
provide("appMessage", providedMessage);
</script>

<style>
.app-main {
  padding-top: 4.75rem;
  padding-bottom: 4rem;
}
</style>
