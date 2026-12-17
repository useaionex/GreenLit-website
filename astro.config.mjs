import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://getgreenlit.shop",
  trailingSlash: "always",
  output: "static",
  build: {
    format: "directory",
  },
});
