import { defineConfig } from "vite";

export default defineConfig({
    base: "./",
    root: "src",
    publicDir: "../public",
    envDir: "../",
    build: {
        outDir: "../dist",
        emptyOutDir: true,
    },
});
