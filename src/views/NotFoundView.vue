<!--
  src/views/NotFoundView.vue — Catch-All 404 Page

  Matched when `path: "/:pathMatch(.*)*"` in `src/router/index.js` catches
  any unknown URL.
-->
<template>
  <div class="text-center py-5">
    <h1 class="display-3 fw-bold text-danger">404</h1>
    <p class="lead mb-2">Page Not Found</p>
    <p class="text-body-secondary small mb-4">
      The path <code>{{ $route.fullPath }}</code> matched the catch-all route
      <code>/:pathMatch(.*)*</code>.
    </p>
    <div class="d-flex justify-content-center gap-2">
      <RouterLink to="/" class="btn btn-primary btn-sm">Go Home</RouterLink>
      <button class="btn btn-outline-secondary btn-sm" @click="$router.back()">
        Go Back
      </button>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from "vue-router";
</script>
