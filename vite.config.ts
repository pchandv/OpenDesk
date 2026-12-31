import {defineConfig} from 'vite'
export default defineConfig({
 base:'./',build:{outDir:'studios',lib:{entry:'src/main.tsx',formats:['es'],fileName:()=> 'apps.js'},minify:'esbuild',rollupOptions:{output:{chunkFileNames:'[name].js'}}},
 define:{'process.env.NODE_ENV':'"production"'}
})
