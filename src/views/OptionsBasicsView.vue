<!--
  src/views/OptionsBasicsView.vue — Module 1: Options API Fundamentals

  Combines all core concepts from `lesson-1` into one clean tutorial page:
  - Passing static & dynamic props (`msg`, `:user-obj`) + fallthrough `$attrs`
  - Single default slot (`SingleSlotBox`)
  - Multiple named slots (`DirectivesWatchSlotBox` using `#head` / `v-slot:head` and `#foot`)
-->
<template>
  <div>
    <ConceptHeader
      module-label="Module 1 — lesson-1"
      title="Options API: Props, $attrs, Directives, Watchers, Refs & Slots"
      description="Explore Vue's classic Options API (data, methods, watch, props) along with single and named slots."
      source-path="src/views/OptionsBasicsView.vue"
      :concepts="[
        'data() & methods',
        'props & $attrs',
        'v-model',
        '$refs',
        'v-if / v-else',
        'v-for + :key',
        'watch',
        'Single & Named Slots',
      ]"
    />

    <!-- Props, Fallthrough $attrs, Events, v-model, and Template Refs -->
    <PropsAndAttrsDemo
      msg="Welcome to Vue 3 Options API"
      :user-obj="obj"
      data-extra="fallthrough-works"
    />

    <!-- Single Default Slot -->
    <SingleSlotBox>
      <h5 class="mb-1">Rendered inside the Single Default Slot!</h5>
      <p class="mb-0 small text-body-secondary">
        This markup was passed from <code>OptionsBasicsView.vue</code> into
        <code>SingleSlotBox.vue</code>.
      </p>
    </SingleSlotBox>

    <!-- Directives, Watcher & Multiple Named Slots -->
    <DirectivesWatchSlotBox>
      <template v-slot:head>
        <h6 class="text-primary mb-1">
          Slot #head (via <code>v-slot:head</code>)
        </h6>
      </template>

      <template #foot>
        <p class="mb-0 small text-success">
          Slot #foot (via shorthand <code>#foot</code>)
        </p>
      </template>
    </DirectivesWatchSlotBox>
  </div>
</template>

<script>
import ConceptHeader from "@/components/common/ConceptHeader.vue";
import PropsAndAttrsDemo from "@/components/options/PropsAndAttrsDemo.vue";
import DirectivesWatchSlotBox from "@/components/options/DirectivesWatchSlotBox.vue";
import SingleSlotBox from "@/components/options/SingleSlotBox.vue";

export default {
  name: "OptionsBasicsView",
  components: {
    ConceptHeader,
    PropsAndAttrsDemo,
    DirectivesWatchSlotBox,
    SingleSlotBox,
  },
  data() {
    return {
      obj: { name: "Rajan", age: 20 },
    };
  },
};
</script>
