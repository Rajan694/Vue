<!--
  src/components/lifecycle/AngularTab.vue — Dynamic Component Tab 3
-->
<template>
  <div class="p-3 rounded border border-danger">
    <h4 class="h5 text-danger mb-1">Angular Component</h4>
    <p class="small text-body-secondary mb-2">
      Try clicking the button, switching tabs, and toggling KeepAlive!
    </p>
    <button class="btn btn-sm btn-outline-danger" @click="clicks++">
      Local tab clicks: {{ clicks }}
    </button>
  </div>
</template>

<script>
export default {
  name: "AngularTab",
  data() {
    return { clicks: 0 };
  },
};
</script>
