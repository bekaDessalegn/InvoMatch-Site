import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The same address as in vercel.json.
const legal = {
  "/legal.json": {
    target: "https://invomatch-api.onrender.com",
    changeOrigin: true,
    rewrite: () => "/api/legal",
  },
};

export default defineConfig({
  plugins: [react()],
  server: { proxy: legal },
  preview: { proxy: legal },
});
