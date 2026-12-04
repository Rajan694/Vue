/**
 * src/composables/useCounter.js — Custom Composable (Composition API)
 *
 * What is a Composable?
 * - A function (by convention named `useSomething`) that encapsulates stateful
 *   Vue Composition API logic (`ref`, `reactive`, `computed`, `watch`).
 * - IMPORTANT: Unlike a Pinia store (global singleton), calling `useCounter()`
 *   inside two different components creates TWO INDEPENDENT copies of state!
 */
import { ref, reactive, computed, watch } from "vue";

export function useCounter(initialValue = 0) {
  // 1. `ref()` wraps primitives (number, string, boolean). Access via `.value` in JS,
  //    but automatically unwrapped in `<template>`.
  const counter = ref(initialValue);

  // 2. `reactive()` wraps objects/arrays directly (no `.value` needed).
  //    Great for grouping related properties together.
  const counterData = reactive({
    count: initialValue,
    lastAction: "Initialized",
  });

  // 3. `watch()` on a `ref` directly:
  watch(counter, (newValue, oldValue) => {
    console.log(`[useCounter ref] changed from ${oldValue} to ${newValue}`);
  });

  // 4. `watch()` on a `reactive` property MUST use a getter function `() => obj.prop`:
  watch(
    () => counterData.count,
    (newValue, oldValue) => {
      console.log(
        `[useCounter reactive] count changed from ${oldValue} to ${newValue}`
      );
    }
  );

  // 5. `computed()` caches derived values and only recalculates when dependencies change.
  const oddOrEven = computed(() => {
    return counter.value % 2 === 0 ? "Even" : "Odd";
  });

  // 6. Functions to mutate reactive state:
  const increment = (amount = 1) => {
    counter.value += amount;
    counterData.count += amount;
    counterData.lastAction = `+${amount}`;
  };

  const decrement = (amount = 1) => {
    counter.value -= amount;
    counterData.count -= amount;
    counterData.lastAction = `-${amount}`;
  };

  const reset = () => {
    counter.value = initialValue;
    counterData.count = initialValue;
    counterData.lastAction = "Reset";
  };

  // Expose state, computed properties, and actions to whichever component calls `useCounter()`
  return {
    counter,
    counterData,
    oddOrEven,
    increment,
    decrement,
    reset,
  };
}
