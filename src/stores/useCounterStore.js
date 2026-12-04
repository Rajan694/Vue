/**
 * src/stores/useCounterStore.js — Pinia Store (Options-Style Store)
 *
 * What is Pinia?
 * - Vue's official global state management library.
 * - Unlike a composable (`useCounter()`), a Pinia store is a SINGLETON shared
 *   across every page and component in your app.
 *
 * Three core building blocks:
 * 1. `state`:   function returning initial reactive data (like `data()`).
 * 2. `getters`: computed values derived from `state` (like `computed`).
 * 3. `actions`: methods that mutate `state` (like `methods`, can also be async).
 */
import { defineStore } from "pinia";

export const useCounterStore = defineStore("counter", {
  // 1. STATE: shared data across all components
  state: () => ({
    counter: 0,
  }),

  // 2. ACTIONS: functions that modify state using `this`
  actions: {
    increment(amount = 1) {
      this.counter += amount;
    },
    decrement(amount = 1) {
      this.counter -= amount;
    },
    reset() {
      this.counter = 0;
    },
  },

  // 3. GETTERS: cached derived values based on `state`
  getters: {
    oddOrEven: (state) => {
      return state.counter % 2 === 0 ? "Even" : "Odd";
    },
  },
});
