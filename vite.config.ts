import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// base "./" lets the site work from a GitHub Pages sub-path like /sanfranplan/
export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
});
