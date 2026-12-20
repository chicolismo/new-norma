import { resolve } from 'path';
import { builtinModules } from "node:module";
import { defineConfig } from 'vite';

export default defineConfig({
    base: "./",
    root: "src",
    publicDir: "../public",
    envDir: "../",
    build: {
        ssr: true,
        target: "node25",
        rollupOptions: {
            input: {
                main: resolve(import.meta.dirname, 'src/index.html'),
                norma: resolve(import.meta.dirname, 'src/norma.ts'),
            },
            output: {
                // Gives the library a clean, predictable filename while
                // keeping hashes for the site
                entryFileNames: (chunkInfo) => {
                    return chunkInfo.name === 'norma' ? 'norma.js' : 'assets/[name]-[hash].js'
                },
            },
            external: [
                ...builtinModules,
                ...builtinModules.map(m => `node:${m}`),
            ],
        },
        minify: false,
        outDir: "../dist",
        emptyOutDir: true,
    },
})

