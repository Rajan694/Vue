<!--
  src/components/options/PropsAndAttrsDemo.vue — Options API Core Basics

  Concepts demonstrated (from lesson-1/HelloWorld.vue):
  1. `data()` returning component state (`name`, `twoWayBind`, `eventLog`)
  2. `methods` called from template `{{ getName() }}` and event listeners `@click` / `@mouseover`
  3. `props` receiving typed primitives (`String`) and objects (`Object`) from parent
  4. `v-bind="$attrs"` forwarding non-prop fallthrough attributes (like `data-badge`)
     onto a specific inner element instead of only the root element
  5. `v-model` for two-way form input binding
  6. `ref="myInput"` + `this.$refs.myInput` for imperative DOM access
-->
<template>
  <div class="card border-warning mb-4">
    <div class="card-header fw-semibold">
      Options API: Props, $attrs, Events, v-model &amp; $refs
    </div>
    <div class="card-body">
      <!-- 1. Interpolation from data() and methods -->
      <p class="mb-2" @mouseover="logEvent('Hovered over data() paragraph')">
        By <code>data()</code>: <strong>{{ name }}</strong>
        <span class="text-body-secondary small ms-2">(hover me!)</span>
      </p>

      <!--
        2. Fallthrough Attributes ($attrs):
        The parent passed `data-extra="fallthrough-works"` which is NOT declared in `props`.
        Using `v-bind="$attrs"` places that attribute directly on this <p> tag!
      -->
      <p v-bind="$attrs" class="mb-2">
        By <code>methods</code>: <strong>{{ getName() }}</strong>
        <span class="badge text-bg-info ms-2">
          $attrs.data-extra = "{{ $attrs["data-extra"] }}"
        </span>
      </p>

      <!-- 3. Props from parent -->
      <div class="alert alert-secondary py-2 mb-3">
        Received Props &rarr;
        <code>msg</code>: <strong>{{ msg }}</strong> |
        <code>userObj</code>: <strong>{{ userObj.name }} (Age {{ userObj.age }})</strong>
      </div>

      <!-- 4. Click Event -->
      <div class="d-flex align-items-center gap-2 mb-3">
        <button
          class="btn btn-info btn-sm"
          @click="logEvent('Button clicked!')"
        >
          Trigger @click Event
        </button>
        <span class="small text-body-secondary">Last event: {{ eventLog }}</span>
      </div>

      <!-- 5. Two-way binding with v-model -->
      <div class="mb-3">
        <label class="form-label small fw-semibold">
          Two-way binding (<code>v-model</code>)
        </label>
        <input
          v-model="twoWayBind"
          type="text"
          class="form-control form-control-sm"
          placeholder="Type something to see reactive binding..."
        />
        <div class="form-text">
          Two-way bound value: <strong>{{ twoWayBind || "(empty)" }}</strong>
        </div>
      </div>

      <!-- 6. Template ref ($refs) -->
      <div>
        <label class="form-label small fw-semibold">
          Template Ref (<code>this.$refs.myInput</code>)
        </label>
        <div class="input-group input-group-sm">
          <input
            type="text"
            ref="myInput"
            class="form-control"
            placeholder="Click Focus to focus & read value via $refs"
          />
          <button class="btn btn-outline-warning" @click="focusAndReadRef">
            Focus &amp; Read $refs
          </button>
        </div>
        <div v-if="refReadValue !== null" class="form-text">
          Read via <code>this.$refs.myInput.value</code>:
          <code>"{{ refReadValue }}"</code>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PropsAndAttrsDemo",
  // Prevent Vue from automatically placing $attrs on the root <div>,
  // because we explicitly placed `v-bind="$attrs"` on the inner <p> tag above.
  inheritAttrs: false,
  props: {
    msg: {
      type: String,
      required: true,
    },
    userObj: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      name: "World",
      twoWayBind: "",
      eventLog: "None yet",
      refReadValue: null,
    };
  },
  methods: {
    getName() {
      return this.name;
    },
    logEvent(label) {
      this.eventLog = `${label} (${new Date().toLocaleTimeString()})`;
      console.log("[PropsAndAttrsDemo]", label);
    },
    focusAndReadRef() {
      // Access the underlying DOM <input> element directly via $refs
      this.$refs.myInput.focus();
      this.refReadValue = this.$refs.myInput.value;
    },
  },
};
</script>
