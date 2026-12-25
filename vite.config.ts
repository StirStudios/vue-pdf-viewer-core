import { resolve } from "node:path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "VuePdfViewerCore",
      formats: ["es"],
      fileName: () => "index.mjs",
      // Vite 6 and later name this after the package; the sites import style.css.
      cssFileName: "style",
    },
    rollupOptions: {
      external: ["vue", "pdfjs-dist"],
      output: {
        globals: {
          vue: "Vue",
        },
      },
    },
  },
});
