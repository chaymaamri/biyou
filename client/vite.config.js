import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Sur GitHub Pages, le site est dans le sous-dossier /biyou/ (variable BASE_PATH du workflow)
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
  server: {
    port: 5173,
    // Les requêtes /api sont envoyées au serveur Express (port 3000)
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
