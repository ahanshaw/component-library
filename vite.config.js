import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));
const pages = [
	"index.html",
	"src/accordion/preview.html",
	"src/alert/preview.html",
	"src/combobox/preview.html",
	"src/dialog/preview.html",
	"src/jumplinks/preview.html",
	"src/nav/preview.html",
	"src/tabs/preview.html",
	"src/table/preview.html",
	"src/tooltip/preview.html",
	"src/bannervideo/preview.html",
].map((page) => resolve(root, page));

export default defineConfig({
	build: {
		outDir: "build",
		rollupOptions: {
			input: pages,
		},
	},
});
