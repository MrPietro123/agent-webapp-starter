import { defineConfig } from "vite";

// "base" must match your repo name when deploying to GitHub Pages
// (https://<user>.github.io/<repo>/). The deploy workflow sets BASE_PATH for you.
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  test: { environment: "node" },
});
