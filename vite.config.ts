
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import path from "node:path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const isProduction = mode === "production";

  return {
    plugins: [
      react(),

      svgr({
        svgrOptions: {
          icon: true,
          exportType: "named",
          namedExport: "ReactComponent",
        },
      }),
    ],

    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },

    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
    },

    server: {
      host: "127.0.0.1",
      port: 5173,
      strictPort: true,

      // Proxy only during local development
      proxy: isProduction
        ? undefined
        : {
            "/api": {
              target: env.VITE_BACKEND_URL || "http://127.0.0.1:8000",
              changeOrigin: true,
              secure: false,
            },

            "/sanctum": {
              target: env.VITE_BACKEND_URL || "http://127.0.0.1:8000",
              changeOrigin: true,
              secure: false,
            },
          },
    },

    preview: {
      host: "127.0.0.1",
      port: 4173,
      strictPort: true,
    },

    build: {
      outDir: "dist",
      emptyOutDir: true,
      sourcemap: false,
      manifest: true,
    },
  };
});
