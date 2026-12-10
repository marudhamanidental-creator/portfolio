import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5180 },
  build: {
    target: "es2022",
    sourcemap: false,
    // The 3D tooth chunk (three.js, ~1 MB) is lazy-loaded only on capable devices after first paint.
    chunkSizeWarningLimit: 1100,
  },
});
