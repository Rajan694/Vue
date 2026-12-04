<!--
  src/views/HttpAxiosView.vue — Module 4: HTTP Requests with Axios

  Concepts demonstrated (from lesson-2/HttpReq.vue):
  1. Fetching remote API data inside `onMounted` using `async/await` and `axios.get`
  2. Managing `loading`, `users` list, and `errorMessage` reactive states
  3. Rendering lists with `v-for` into Bootstrap cards
  4. Handling HTTP errors cleanly with `try / catch` and inspecting `error.response.status`
-->
<template>
  <div>
    <ConceptHeader
      module-label="Module 4 — lesson-2"
      title="HTTP Requests & Error Handling with Axios"
      description="Fetch remote data asynchronously on mount, display loading/empty states, and catch HTTP errors cleanly."
      source-path="src/views/HttpAxiosView.vue"
      :concepts="['axios.get', 'async / await', 'onMounted', 'loading state', 'try / catch']"
    />

    <!-- Action Controls -->
    <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
      <button class="btn btn-primary btn-sm" @click="fetchUsers" :disabled="loading">
        {{ loading ? "Loading..." : "Reload Users (200 OK)" }}
      </button>
      <button class="btn btn-outline-danger btn-sm" @click="triggerError">
        Trigger 404 Error (try/catch demo)
      </button>
      <span v-if="errorStatus" class="badge text-bg-danger">
        Caught Error: {{ errorStatus }}
      </span>
    </div>

    <!-- Loading Spinner -->
    <div v-if="loading" class="alert alert-info d-flex align-items-center gap-2">
      <div class="spinner-border spinner-border-sm" role="status"></div>
      <span>Fetching users from API...</span>
    </div>

    <!-- Empty State -->
    <div v-else-if="users.length === 0" class="alert alert-warning">
      No user data loaded.
    </div>

    <!-- User Cards Grid -->
    <div v-else class="row g-3">
      <div v-for="user in users" :key="user.id" class="col-sm-6 col-md-4 col-lg-3">
        <div class="card h-100 shadow-sm">
          <img
            :src="user.avatar"
            class="card-img-top"
            :alt="`${user.first_name} ${user.last_name}`"
            style="height: 180px; object-fit: cover"
          />
          <div class="card-body">
            <h5 class="card-title h6 mb-1">
              {{ user.first_name }} {{ user.last_name }}
            </h5>
            <p class="card-text small text-body-secondary mb-0">
              ID #{{ user.id }} &bull; {{ user.email }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import ConceptHeader from "@/components/common/ConceptHeader.vue";

const users = ref([]);
const loading = ref(false);
const errorStatus = ref("");

// Fetch users from reqres.in using async/await
const fetchUsers = async () => {
  loading.value = true;
  errorStatus.value = "";
  try {
    const response = await axios.get("https://reqres.in/api/users?page=2");
    users.value = response.data.data;
  } catch (error) {
    // Handle network or HTTP errors gracefully
    errorStatus.value = error.response
      ? `HTTP ${error.response.status}`
      : error.message;
  } finally {
    // `finally` always runs whether the request succeeded or failed
    loading.value = false;
  }
};

// Intentional failing request to demonstrate try/catch error status extraction
const triggerError = async () => {
  errorStatus.value = "";
  try {
    await axios.get("https://reqres.in/api/unknown/23");
  } catch (error) {
    errorStatus.value = error.response
      ? `HTTP ${error.response.status} (Not Found)`
      : error.message;
    console.warn("[HttpAxiosView] Caught expected error:", errorStatus.value);
  }
};

// Fetch initial users as soon as this view mounts
onMounted(() => {
  fetchUsers();
});
</script>
