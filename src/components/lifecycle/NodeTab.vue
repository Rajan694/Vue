<!--
  src/components/lifecycle/NodeTab.vue — Dynamic Component Tab 2
-->
<template>
  <div class="p-3 rounded border border-success">
    <h4 class="h5 text-success mb-1">Node.js Component</h4>
    <p class="small text-body-secondary mb-2">
      Each tab is an independent Vue component swapped dynamically at runtime.
    </p>
    <button class="btn btn-sm btn-outline-success" @click="clicks++">
      Local tab clicks: {{ clicks }}
    </button>
  </div>
</template>

<script>
export default {
  name: "NodeTab",
  data() {
    return { clicks: 0 };
  },
};
</script>
