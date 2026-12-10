import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site: when built by GitHub Actions (GITHUB_REPOSITORY = "owner/repo")
// assets are served from "/<repo>/". Local builds use "./" so dist/ works from any folder.
// Custom domain (or a user/organization site at the root)? Change the base below to '/'.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_REPOSITORY ? '/' + process.env.GITHUB_REPOSITORY.split('/')[1] + '/' : './',
});
