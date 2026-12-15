import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Les requêtes /api sont envoyées au serveur Express (port 3000)
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
