<!--
  src/components/lifecycle/JavaTab.vue — Dynamic Component Tab 1

  Includes a small local `clicks` counter so you can test `<KeepAlive>`:
  - Without `<KeepAlive>`: switching away destroys this component and resets `clicks` to 0.
  - With `<KeepAlive>`: Vue caches the instance in memory so `clicks` is preserved!
-->
<template>
  <div class="p-3 rounded border border-primary">
    <h4 class="h5 text-primary mb-1">Java Component</h4>
    <p class="small text-body-secondary mb-2">
      Rendered dynamically via <code>&lt;component :is="activeTab" /&gt;</code>.
    </p>
    <button class="btn btn-sm btn-outline-primary" @click="clicks++">
      Local tab clicks: {{ clicks }}
    </button>
  </div>
</template>

<script>
export default {
  name: "JavaTab",
  data() {
    return { clicks: 0 };
  },
};
</script>
