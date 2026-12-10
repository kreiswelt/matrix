import { defineConfig } from "vite";

export default defineConfig({
  base: "/matrix/",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});