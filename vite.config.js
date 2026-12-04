import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// Vite configuration:
// - @vitejs/plugin-vue compiles Single File Components (.vue files)
// - '@' alias points to ./src so imports stay clean across nested folders
export default defineConfig({
  plugins: [vue()],
  optimizeDeps: {
    entries: ["index.html"],
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
