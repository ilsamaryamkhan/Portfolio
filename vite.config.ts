import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// For GitHub Pages project sites, base must be "/<repo-name>/".
// Change "portfolio" below to your actual repo name before deploying.
export default defineConfig({
  plugins: [react()],
  base: "/",
});
