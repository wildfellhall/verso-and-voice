import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { gutenbergPlugin } from "./server/gutenberg.mjs";
export default defineConfig({ plugins: [react(), gutenbergPlugin()] });
