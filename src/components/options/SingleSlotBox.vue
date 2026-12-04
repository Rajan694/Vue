<!--
  src/components/options/SingleSlotBox.vue

  Concept demonstrated (from lesson-1/childcomponent2.vue):
  - Single (default) `<slot></slot>`: Any HTML/components placed between
    `<SingleSlotBox> ... </SingleSlotBox>` render right where `<slot />` sits.
-->
<template>
  <div class="card border-danger mb-4">
    <div class="card-header fw-semibold">
      Single Default Slot (<code>&lt;slot /&gt;</code>)
    </div>
    <div class="card-body">
      <slot>
        <span class="text-body-secondary">Default fallback if nothing passed.</span>
      </slot>
    </div>
  </div>
</template>

<script>
export default {
  name: "SingleSlotBox",
};
</script>
