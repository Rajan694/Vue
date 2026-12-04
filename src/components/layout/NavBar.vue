<!--
  src/components/layout/NavBar.vue — Global Navigation & Theme Switcher

  Concepts shown here:
  1. `<RouterLink>` with `active-class` for automatic active-route highlighting
  2. Bootstrap 5 responsive navbar + dropdown menu for grouped tutorial modules
  3. Reactive theme state (`ref`) toggling Bootstrap 5.3 `data-bs-theme="dark" | "light"`
     on `document.body`
-->
<template>
  <nav
    class="navbar navbar-expand-lg border-bottom fixed-top bg-body-tertiary shadow-sm"
  >
    <div class="container-fluid">
      <!-- Brand link back to Curriculum Home -->
      <RouterLink to="/" class="navbar-brand d-flex align-items-center gap-2">
        <img
          src="@/assets/logo.svg"
          alt="Vue Logo"
          width="28"
          height="24"
          class="d-inline-block"
        />
        <span class="fw-bold">Vue 3 Mastery</span>
      </RouterLink>

      <!-- Mobile hamburger button (powered by Bootstrap JS bundle) -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
        aria-controls="mainNavbar"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNavbar">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <RouterLink class="nav-link" active-class="active fw-semibold" to="/">
              Home
            </RouterLink>
          </li>

          <!-- Core Vue Concepts Dropdown -->
          <li class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Core &amp; Router
            </a>
            <ul class="dropdown-menu">
              <li>
                <RouterLink
                  class="dropdown-item"
                  active-class="active"
                  to="/options-basics"
                >
                  1. Options API, Props, Slots &amp; Refs
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  class="dropdown-item"
                  active-class="active"
                  to="/lifecycle-dynamic"
                >
                  2. Lifecycle, Dynamic Components &amp; Teleport
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  class="dropdown-item"
                  active-class="active"
                  to="/router-provide"
                >
                  3. Vue Router, Provide/Inject &amp; 404
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  class="dropdown-item"
                  active-class="active"
                  to="/http-axios"
                >
                  4. HTTP Requests (Axios)
                </RouterLink>
              </li>
            </ul>
          </li>

          <!-- Composition & Pinia -->
          <li class="nav-item">
            <RouterLink
              class="nav-link"
              active-class="active fw-semibold"
              to="/composition-pinia"
            >
              5. Composition &amp; Pinia
            </RouterLink>
          </li>

          <!-- Notes Mini-App -->
          <li class="nav-item">
            <RouterLink
              class="nav-link"
              active-class="active fw-semibold"
              to="/notes"
            >
              6. Notes App
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink
              class="nav-link"
              active-class="active fw-semibold"
              to="/stats"
            >
              Stats
            </RouterLink>
          </li>

          <!-- Third-Party Libraries Dropdown -->
          <li class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              7. UI Libraries
            </a>
            <ul class="dropdown-menu">
              <li>
                <RouterLink
                  class="dropdown-item"
                  active-class="active"
                  to="/datatable"
                >
                  DataTable &amp; Excel Export
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  class="dropdown-item"
                  active-class="active"
                  to="/daterange"
                >
                  Date Range Picker
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  class="dropdown-item"
                  active-class="active"
                  to="/charts"
                >
                  Chart.js Doughnut
                </RouterLink>
              </li>
            </ul>
          </li>
        </ul>

        <!-- Theme Toggle Button (Bootstrap 5.3 dark/light theme attribute) -->
        <div class="d-flex align-items-center">
          <button
            class="btn btn-sm btn-outline-secondary"
            @click="toggleTheme"
            title="Toggle Bootstrap 5.3 dark/light theme"
          >
            {{ theme === "dark" ? "Switch to Light" : "Switch to Dark" }}
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";

// Track current Bootstrap theme so the button label stays reactive
const theme = ref(document.body.dataset.bsTheme || "dark");

const toggleTheme = () => {
  const nextTheme = document.body.dataset.bsTheme === "dark" ? "light" : "dark";
  document.body.dataset.bsTheme = nextTheme;
  theme.value = nextTheme;
};
</script>
