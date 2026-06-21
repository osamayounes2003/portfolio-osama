/**
 * Resolves the Angular build output directory and prepares it for GitHub Pages.
 * Angular 17+ (@angular/build:application) outputs to dist/<project>/browser/
 * even for client-only builds. SSR builds use the same browser/ folder.
 */
import { copyFileSync, existsSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const angularJson = JSON.parse(readFileSync('angular.json', 'utf8'));
const projectName = Object.keys(angularJson.projects)[0];
const staticDir = join('dist', projectName);
const browserDir = join(staticDir, 'browser');

let publishDir = null;

if (existsSync(join(browserDir, 'index.html'))) {
  publishDir = browserDir;
} else if (existsSync(join(staticDir, 'index.html'))) {
  publishDir = staticDir;
}

if (!publishDir) {
  console.error(`ERROR: index.html not found in ${browserDir} or ${staticDir}`);
  process.exit(1);
}

copyFileSync(join(publishDir, 'index.html'), join(publishDir, '404.html'));
writeFileSync(join(publishDir, '.nojekyll'), '');

console.log(`GitHub Pages publish directory: ${publishDir}`);
