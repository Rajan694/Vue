/**
 * src/main.js — Application Entry Point
 *
 * Every Vue 3 app starts here:
 * 1. Import `createApp` from 'vue'
 * 2. Import plugins: Pinia (state management) & Vue Router (SPA navigation)
 * 3. Import global CSS / JS frameworks (Bootstrap 5.3)
 * 4. Chain `.use(...)` to register plugins globally, then `.mount('#app')`
 */
import { createApp } from "vue";
import { createPinia } from "pinia";

// Bootstrap 5.3 CSS + interactive JS bundle (dropdowns, navbar collapse, etc.)
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import App from "./App.vue";
import router from "./router";

// Create the Pinia instance (global store manager)
const pinia = createPinia();

// Create, configure, and mount the root Vue application onto <div id="app"> in index.html
const app = createApp(App);
app.use(pinia);
app.use(router);
app.mount("#app");
