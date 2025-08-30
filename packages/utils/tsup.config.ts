import { defineConfig } from "tsup";

export default defineConfig({
    entry: ["src/index.ts"],
    format: ["esm", "cjs"],
    dts: true,
    bundle: true,
    external: ["react", "puppeteer", "esbuild", "css-tree", "mdn-data"],
    esbuildOptions(options) {
        options.define = {
            "import.meta.url": "__filename",
        };
    },
});
