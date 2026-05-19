import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: "@/components/ui", replacement: path.resolve(__dirname, ".") },
      { find: "@/components/charts", replacement: path.resolve(__dirname, ".") },
      { find: "@/components", replacement: path.resolve(__dirname, ".") },
      { find: "@/hooks", replacement: path.resolve(__dirname, ".") },
      { find: "@/lib", replacement: path.resolve(__dirname, ".") },
      { find: "@", replacement: path.resolve(__dirname, ".") }
    ]
  }
});
