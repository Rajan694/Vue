<!--
  src/components/lifecycle/TeleportFooter.vue — Rendered via <Teleport>

  Look at `index.html`: `<div id="teleport-footer"></div>` sits OUTSIDE `#app`.
  Even though this component is written inside `LifecycleDynamicView.vue`,
  Vue teleports its actual DOM nodes into `#teleport-footer`!
-->
<template>
  <footer class="bg-warning text-dark py-2 px-3 border-top border-dark">
    <div class="container d-flex justify-content-between align-items-center">
      <span class="fw-semibold">
        Teleported Footer (rendered inside <code>#teleport-footer</code> outside <code>#app</code>!)
      </span>
      <span class="badge bg-dark text-warning">&lt;Teleport to="#teleport-footer"&gt;</span>
    </div>
  </footer>
</template>

<script>
export default {
  name: "TeleportFooter",
};
</script>
