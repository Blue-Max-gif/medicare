import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";

// This project writes JSX inside .js files, so compile that JSX before Vite reads them.
const jsxInJs = {
  name: "jsx-in-js",
  enforce: "pre",
  async transform(code, id) {
    const file = id.split("?")[0];
    if (!/[\\/]src[\\/].*\.js$/.test(file)) return null;
    return transformWithOxc(code, file, { lang: "jsx", jsx: { runtime: "automatic" } });
  }
};

export default defineConfig({
  plugins: [jsxInJs, react()],
  optimizeDeps: { rolldownOptions: { moduleTypes: { ".js": "jsx" } } },
  server: {
    port: 5173,
    // The frontend calls /api/...; Vite forwards it to the backend.
    proxy: { "/api": "http://localhost:5000" }
  }
});
