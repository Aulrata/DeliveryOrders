import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// API: DeliveryOrders.Api profile "http" → http://localhost:5296 (see launchSettings.json)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      "/api": {
        target: "http://localhost:5296",
        changeOrigin: true,
      },
    },
  },
});
