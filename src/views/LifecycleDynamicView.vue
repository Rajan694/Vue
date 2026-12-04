<!--
  src/views/LifecycleDynamicView.vue — Module 2

  Covers the remaining concepts from `lesson-1`:
  1. Dynamic Components: `<component :is="activeTab" />` + optional `<KeepAlive>`
  2. Component Lifecycle Hooks: Mounting, updating, and unmounting `LifeCycleDemo`
     via `v-if="showLifecycle"` while inspecting the live hook log
  3. `<Teleport to="#teleport-footer">`: Moving DOM output outside `#app`
-->
<template>
  <div>
    <ConceptHeader
      module-label="Module 2 — lesson-1"
      title="Lifecycle Hooks, Dynamic Components & Teleport"
      description="See when each Vue lifecycle hook runs, swap components dynamically with <component :is>, and teleport markup outside #app."
      source-path="src/views/LifecycleDynamicView.vue"
      :concepts="[
        '<component :is>',
        '<KeepAlive>',
        'beforeCreate / created',
        'beforeMount / mounted',
        'beforeUpdate / updated',
        'beforeUnmount / unmounted',
        '<Teleport>',
      ]"
    />

    <!-- Section 1: Dynamic Components -->
    <div class="card mb-4">
      <div class="card-header d-flex flex-wrap justify-content-between align-items-center gap-2">
        <span class="fw-semibold">
          1. Dynamic Components (<code>&lt;component :is="activeTab" /&gt;</code>)
        </span>
        <div class="form-check form-switch mb-0">
          <input
            class="form-check-input"
            type="checkbox"
            id="keepAliveSwitch"
            v-model="useKeepAlive"
          />
          <label class="form-check-label small" for="keepAliveSwitch">
            Wrap with <code>&lt;KeepAlive&gt;</code>
          </label>
        </div>
      </div>

      <div class="card-body">
        <div class="btn-group btn-group-sm mb-3">
          <button
            v-for="tab in tabs"
            :key="tab.name"
            class="btn"
            :class="activeTab === tab.name ? 'btn-primary' : 'btn-outline-primary'"
            @click="activeTab = tab.name"
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- Conditionally wrap dynamic component with <KeepAlive> to compare behavior -->
        <KeepAlive v-if="useKeepAlive">
          <component :is="activeTabComponent" />
        </KeepAlive>
        <component v-else :is="activeTabComponent" />
      </div>
    </div>

    <!-- Section 2: Lifecycle Hooks -->
    <div class="card mb-4">
      <div class="card-header d-flex justify-content-between align-items-center">
        <span class="fw-semibold">2. Options API Lifecycle Hooks</span>
        <div class="d-flex gap-2">
          <button
            class="btn btn-sm btn-outline-secondary"
            @click="hookLogs = []"
          >
            Clear Log
          </button>
          <button
            class="btn btn-sm"
            :class="showLifecycle ? 'btn-danger' : 'btn-success'"
            @click="showLifecycle = !showLifecycle"
          >
            {{ showLifecycle ? "Unmount Component (v-if=false)" : "Mount Component (v-if=true)" }}
          </button>
        </div>
      </div>

      <div class="card-body">
        <LifeCycleDemo
          v-if="showLifecycle"
          @hook-fired="onHookFired"
        />
        <div v-else class="alert alert-secondary mb-0">
          Component is currently unmounted. Click <strong>Mount Component</strong> to see creation &amp; mounting hooks fire!
        </div>

        <div class="mt-3">
          <div class="small fw-semibold mb-1">Live Hook Execution Log (also in DevTools Console):</div>
          <ul class="list-group list-group-flush border rounded small" style="max-height: 200px; overflow-y: auto">
            <li
              v-for="(entry, idx) in hookLogs"
              :key="idx"
              class="list-group-item py-1 font-monospace"
            >
              {{ entry }}
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Section 3: Teleport -->
    <div class="card">
      <div class="card-header fw-semibold">
        3. Teleport (<code>&lt;Teleport to="#teleport-footer"&gt;</code>)
      </div>
      <div class="card-body d-flex flex-wrap justify-content-between align-items-center gap-2">
        <p class="mb-0 small text-body-secondary">
          Toggle to render <code>TeleportFooter.vue</code> into
          <code>&lt;div id="teleport-footer"&gt;</code> at the bottom of the page
          (outside <code>#app</code> in <code>index.html</code>).
        </p>
        <button
          class="btn btn-sm"
          :class="showTeleport ? 'btn-warning' : 'btn-outline-warning'"
          @click="showTeleport = !showTeleport"
        >
          {{ showTeleport ? "Hide Teleported Footer" : "Show Teleported Footer" }}
        </button>
      </div>
    </div>

    <!-- Teleports the child component out of <main> directly into #teleport-footer -->
    <Teleport to="#teleport-footer">
      <TeleportFooter v-if="showTeleport" />
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import ConceptHeader from "@/components/common/ConceptHeader.vue";
import JavaTab from "@/components/lifecycle/JavaTab.vue";
import NodeTab from "@/components/lifecycle/NodeTab.vue";
import AngularTab from "@/components/lifecycle/AngularTab.vue";
import LifeCycleDemo from "@/components/lifecycle/LifeCycleDemo.vue";
import TeleportFooter from "@/components/lifecycle/TeleportFooter.vue";

// Dynamic component mapping (in <script setup>, pass component objects to :is)
const tabs = [
  { name: "JavaTab", label: "Java", component: JavaTab },
  { name: "NodeTab", label: "Node", component: NodeTab },
  { name: "AngularTab", label: "Angular", component: AngularTab },
];
const activeTab = ref("JavaTab");
const useKeepAlive = ref(false);

const activeTabComponent = computed(() => {
  return tabs.find((t) => t.name === activeTab.value)?.component || JavaTab;
});

// Lifecycle demo state
const showLifecycle = ref(true);
const hookLogs = ref([]);
const onHookFired = (msg) => {
  hookLogs.value.push(`[${new Date().toLocaleTimeString()}] ${msg}`);
};

// Teleport toggle
const showTeleport = ref(true);
</script>
