<!--
  src/components/lifecycle/LifeCycleDemo.vue — All 8 Options API Lifecycle Hooks

  Lifecycle Order:
  1. Creation:   beforeCreate -> created        (data/methods ready, DOM NOT yet mounted)
  2. Mounting:   beforeMount  -> mounted        (DOM rendered & accessible via $refs)
  3. Updating:   beforeUpdate -> updated        (fires whenever reactive state re-renders DOM)
  4. Unmounting: beforeUnmount -> unmounted     (fires when v-if turns false or route changes)
-->
<template>
  <div class="p-3 rounded border border-info bg-body-tertiary">
    <p class="mb-2 fw-semibold">
      LifeCycleDemo is MOUNTED! Internal count: {{ localCount }}
    </p>
    <button class="btn btn-sm btn-info" @click="localCount++">
      Trigger Update Hooks (beforeUpdate &rarr; updated)
    </button>
  </div>
</template>

<script>
export default {
  name: "LifeCycleDemo",
  emits: ["hook-fired"],
  data() {
    return {
      localCount: 0,
    };
  },
  // 1. Creation phase (runs before data/props/events are initialized)
  beforeCreate() {
    console.log("[LifeCycleDemo] 1. beforeCreate");
  },
  created() {
    console.log("[LifeCycleDemo] 2. created");
    this.$emit("hook-fired", "beforeCreate -> created (data is ready)");
  },
  // 2. Mounting phase
  beforeMount() {
    console.log("[LifeCycleDemo] 3. beforeMount");
    this.$emit("hook-fired", "beforeMount (template compiled, not in DOM yet)");
  },
  mounted() {
    console.log("[LifeCycleDemo] 4. mounted");
    this.$emit("hook-fired", "mounted (DOM is ready!)");
  },
  // 3. Updating phase (triggers when `localCount` changes)
  beforeUpdate() {
    console.log("[LifeCycleDemo] 5. beforeUpdate");
    this.$emit("hook-fired", "beforeUpdate (state changed, DOM about to patch)");
  },
  updated() {
    console.log("[LifeCycleDemo] 6. updated");
    this.$emit("hook-fired", "updated (DOM patched!)");
  },
  // 4. Unmounting phase (triggers when parent v-if hides this component)
  beforeUnmount() {
    console.log("[LifeCycleDemo] 7. beforeUnmount");
    this.$emit("hook-fired", "beforeUnmount (cleanup timers/listeners here)");
  },
  unmounted() {
    console.log("[LifeCycleDemo] 8. unmounted");
    this.$emit("hook-fired", "unmounted (removed from DOM)");
  },
};
</script>
