import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://christians-blog.pflugradts.de",
  trailingSlash: "always",
  build: { format: "directory" },
  markdown: { shikiConfig: { themes: { light: "github-light", dark: "github-dark" }, defaultColor: false } },
});
