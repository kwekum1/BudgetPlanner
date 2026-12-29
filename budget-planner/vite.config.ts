import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      // Bootstrap 4 expects a global jQuery/Popper; provide CJS-friendly resolves
      jquery: "jquery/dist/jquery.js"
    }
  },
  define: {
    // Vue 3 feature flags / older libs sometimes expect this
    __VUE_OPTIONS_API__: true,
    __VUE_PROD_DEVTOOLS__: false
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ["legacy-js-api"]
      }
    }
  },
  build: {
    outDir: "dist",
    sourcemap: true
  },
  server: {
    port: 8080
  }
});
