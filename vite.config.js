import { defineConfig } from 'vite';
import { resolve } from 'path';
import { readFileSync, readdirSync } from 'fs';

/**
 * Vite plugin to inline HTML partials at build time.
 * Replaces <load src="..."> tags with the actual file content.
 */
function inlinePartialsPlugin() {
  return {
    name: 'inline-partials',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const loadRegex = /<load\s+src="([^"]+)"\s*><\/load>/g;
        let match;
        const replacements = [];

        while ((match = loadRegex.exec(html)) !== null) {
          const src = match[1];
          // Resolve path: /src/partials/header.html -> project/src/partials/header.html
          const filePath = resolve(process.cwd(), src.startsWith('/') ? src.slice(1) : src);
          try {
            const content = readFileSync(filePath, 'utf-8');
            replacements.push({ placeholder: match[0], content: content.trim() });
          } catch (err) {
            console.warn(`[inline-partials] Failed to load ${src}:`, err.message);
          }
        }

        let result = html;
        for (const { placeholder, content } of replacements) {
          result = result.replace(placeholder, content);
        }
        return result;
      },
    },
  };
}

export default defineConfig({
  base: '/naturall-organic-store/',
  plugins: [inlinePartialsPlugin()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
