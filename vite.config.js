import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import shrinkImages from "./shrink-images.js";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), shrinkImages()],
});
