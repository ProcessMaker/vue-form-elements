import { fileURLToPath, URL } from "node:url";

import { resolve } from "path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import commonjs from "vite-plugin-commonjs";

const libraryName = "VueFormElements";

export default defineConfig({
  plugins: [vue(), commonjs()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    },
    extensions: [".js", ".mjs", ".vue", ".json"]
  },
  build: {
    cssCodeSplit: false,
    lib: {
      entry: resolve(__dirname, "src/components/new_index.js"),
      name: libraryName,
      fileName: (format) => `vue-form-elements.${format}.js`
    },
    rollupOptions: {
      external: ["vue", "moment", "moment-timezone"],
      output: {
        exports: "named",
        assetFileNames: `vue-form-elements.[ext]`,
        globals: {
          vue: "Vue",
          moment: "moment",
          "moment-timezone": "moment-timezone"
        }
      }
    }
  }
});
