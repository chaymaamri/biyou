import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  // Sur GitHub Pages, le site est dans le sous-dossier /biyou/
  base: command === "build" ? "/biyou/" : "/",
  plugins: [react()],
  server: {
    port: 5173,
    // Les requêtes /api sont envoyées au serveur Express (port 3000)
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
}));
