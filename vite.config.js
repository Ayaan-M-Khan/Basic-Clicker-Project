import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite reads this file when it starts.
// The React plugin teaches Vite how to turn JSX into JavaScript the browser can run.
export default defineConfig({
  plugins: [react()],
});
