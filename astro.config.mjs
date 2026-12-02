import { defineConfig, sessionDrivers } from "astro/config";
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  adapter: node({
    mode: "standalone",
  }),
  session: {
    driver: sessionDrivers.memory(),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
