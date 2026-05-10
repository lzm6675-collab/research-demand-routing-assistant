import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/research-demand-routing-assistant/",
  plugins: [react(), tailwindcss()],
});
