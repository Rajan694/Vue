<!--
  src/components/options/DirectivesWatchSlotBox.vue

  Concepts demonstrated (from lesson-1/childcomponent1.vue):
  1. Conditional rendering: `v-if` / `v-else`
  2. List rendering: `v-for="item in items" :key="item.id"`
  3. Watchers (`watch`): Watching `counter` and automatically resetting to 0 when > 5
  4. Named Slots: `<slot name="head">` (with fallback content) and `<slot name="foot">`
-->
<template>
  <div class="card border-info mb-4">
    <div class="card-header fw-semibold">
      Options API: v-if/v-else, v-for, Watchers &amp; Named Slots
    </div>
    <div class="card-body">
      <!-- 1. v-if / v-else -->
      <div class="mb-3 pb-3 border-bottom">
        <p v-if="showMessage" class="mb-2 text-success fw-semibold">
          v-if is TRUE &rarr; Hello, World!
        </p>
        <p v-else class="mb-2 text-warning fw-semibold">
          v-else is ACTIVE &rarr; Goodbye, World!
        </p>
        <button class="btn btn-primary btn-sm" @click="toggleMessage">
          Toggle Message (v-if / v-else)
        </button>
      </div>

      <!-- 2. v-for with :key -->
      <div class="mb-3 pb-3 border-bottom">
        <div class="small fw-semibold mb-2">
          List Rendering (<code>v-for="item in items" :key="item.id"</code>)
        </div>
        <ul class="list-group list-group-flush border rounded">
          <li
            class="list-group-item py-1"
            v-for="item in items"
            :key="item.id"
          >
            {{ item.id }}. {{ item.name }}
          </li>
        </ul>
      </div>

      <!-- 3. Watcher demo -->
      <div class="mb-3 pb-3 border-bottom">
        <div class="d-flex align-items-center gap-2 mb-1">
          <span class="fw-semibold">Watched Counter: {{ counter }}</span>
          <button
            class="btn btn-sm btn-outline-success"
            @click="updateCounter('incr')"
          >
            Increment
          </button>
          <button
            class="btn btn-sm btn-outline-danger"
            @click="updateCounter('decr')"
          >
            Decrement
          </button>
        </div>
        <div class="form-text">
          <code>watch.counter(val, prev)</code> logs changes &amp; resets to 0
          when <code>counter &gt; 5</code>.
          <span v-if="watchLog" class="d-block text-info mt-1">{{ watchLog }}</span>
        </div>
      </div>

      <!-- 4. Named Slots -->
      <div class="p-2 rounded border bg-body-tertiary">
        <div class="small text-body-secondary mb-1">Named Slots Output:</div>
        <!-- If parent provides v-slot:head, it replaces the fallback <p> -->
        <slot name="head">
          <p class="mb-1 text-muted">Fallback head slot content</p>
        </slot>
        <slot name="foot"></slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "DirectivesWatchSlotBox",
  data() {
    return {
      showMessage: true,
      items: [
        { id: 1, name: "Banana" },
        { id: 2, name: "Tomato" },
        { id: 3, name: "Apple" },
      ],
      counter: 0,
      watchLog: "",
    };
  },
  methods: {
    toggleMessage() {
      this.showMessage = !this.showMessage;
    },
    updateCounter(type) {
      if (type === "incr") this.counter++;
      if (type === "decr") this.counter--;
    },
  },
  watch: {
    // Method name MUST match the data property name (`counter`)
    counter(newVal, oldVal) {
      this.watchLog = `Watcher fired: ${oldVal} -> ${newVal}`;
      console.log(`counter changed from ${oldVal} to ${newVal}`);

      // Business rule enforced by watcher: wrap back to 0 when exceeding 5
      if (newVal > 5) {
        this.counter = 0;
        this.watchLog += " (exceeded 5, auto-reset to 0!)";
      }
    },
  },
};
</script>
