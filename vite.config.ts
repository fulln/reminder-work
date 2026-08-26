import { cloudflare } from "@cloudflare/vite-plugin";
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    cloudflare({
      remoteBindings: !process.env.CI,
      viteEnvironment: { name: "ssr" },
    }),
    reactRouter(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
});
