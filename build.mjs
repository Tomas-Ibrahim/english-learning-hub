import { build } from 'esbuild';
import fs from 'fs';
fs.rmSync('dist', { recursive: true, force: true }); fs.mkdirSync('dist', { recursive: true });
await build({ entryPoints: ['src/main.tsx'], bundle: true, outdir: 'dist', minify: true, jsx: 'automatic', format: 'iife',
  loader: { '.jpg': 'file', '.png': 'file', '.mp3': 'file', '.svg': 'file' }, assetNames: 'assets/[name]-[hash]',
  alias: { '@instinct/files': './src/instinct-files.tsx' },
  define: { 'process.env.NODE_ENV': '"production"', 'process.env.SUPABASE_URL': JSON.stringify(process.env.SUPABASE_URL || ''), 'process.env.SUPABASE_ANON_KEY': JSON.stringify(process.env.SUPABASE_ANON_KEY || ''), 'process.env.YOUTUBE_API_KEY': JSON.stringify(process.env.YOUTUBE_API_KEY || '') } });
fs.writeFileSync('dist/index.html', '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>English Learning Hub</title><link rel="stylesheet" href="main.css"></head><body><div id="root"></div><script src="main.js"></script></body></html>');
console.log('built dist/');
