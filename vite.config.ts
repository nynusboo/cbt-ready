import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
	build: {
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (id.includes("node_modules/katex")) {
						return "vendor-katex";
					}
					if (
						id.includes("node_modules/react/") ||
						id.includes("node_modules/react-dom/") ||
						id.includes("node_modules/@tanstack/react-router")
					) {
						return "vendor-react";
					}
					if (
						id.includes("node_modules/@radix-ui") ||
						id.includes("node_modules/lucide-react") ||
						id.includes("node_modules/sonner")
					) {
						return "vendor-ui";
					}
					return undefined;
				},
			},
		},
	},
	test: {
		environment: "jsdom",
		globals: false,
	},
});
