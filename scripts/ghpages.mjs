/**
 * Local GitHub Pages deploy helper (Windows + Linux/macOS).
 * CI uses .github/workflows/deploy.yml — this script is for manual deploys.
 */
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const repoName = process.env.GHPAGES_REPO_NAME || pkg.name;
const baseHref = process.env.GHPAGES_BASE_HREF || `/${repoName}/`;

console.log(`Building with base-href: ${baseHref}`);
execSync(`npm run build -- --configuration=production --base-href=${baseHref}`, {
  stdio: 'inherit',
  shell: true,
});

execSync('node scripts/ghpages-prepare.mjs', { stdio: 'inherit' });

const angularJson = JSON.parse(readFileSync('angular.json', 'utf8'));
const projectName = Object.keys(angularJson.projects)[0];
const staticDir = `dist/${projectName}`;
const browserDir = `${staticDir}/browser`;
const publishDir = existsSync(`${browserDir}/index.html`)
  ? browserDir
  : existsSync(`${staticDir}/index.html`)
    ? staticDir
    : null;

if (!publishDir) {
  console.error('ERROR: Build output not found. Run npm run build first.');
  process.exit(1);
}

execSync(`npx --yes angular-cli-ghpages --dir=${publishDir}`, {
  stdio: 'inherit',
  shell: true,
});
