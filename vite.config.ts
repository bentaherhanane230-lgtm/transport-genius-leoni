import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: "@/components/ui", replacement: rootDir },
      { find: "@/components/charts", replacement: rootDir },
      { find: "@/components", replacement: rootDir },
      { find: "@/hooks", replacement: rootDir },
      { find: "@/lib", replacement: rootDir },
      { find: "@", replacement: rootDir },
    ],
  },
});
