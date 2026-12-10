// Post-build checks for static export with basePath '/learning':
// 1. Flattens Next.js 16 nested RSC segment folders (__next.foo/__PAGE__.txt -> __next.foo.__PAGE__.txt)
//    so static hosts without rewrites can serve client router prefetches.
// 2. Verifies every HTML asset URL uses /learning/_next/ (no unprefixed /_next/).
// 3. Enforces the Cloudflare Workers static-assets safety ceiling (< 19,000 output files; hard limit 20,000).
import { existsSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const MAX_OUTPUT_FILES = 19_000;
const out = resolve(process.cwd(), 'out');

if (!existsSync(out)) {
  console.error('Missing out/. Run next build first.');
  process.exit(1);
}

function flattenSegments(dir: string): number {
  let moved = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) {
      const walk = (current: string, prefix: string): void => {
        for (const child of readdirSync(current, { withFileTypes: true })) {
          const childPath = join(current, child.name);
          const name = `${prefix}.${child.name}`;
          if (child.isDirectory()) walk(childPath, name);
          else {
            renameSync(childPath, join(dir, name));
            moved += 1;
          }
        }
      };
      walk(full, entry.name);
      rmSync(full, { recursive: true, force: true });
    } else if (entry.name !== '_next') {
      moved += flattenSegments(full);
    }
  }
  return moved;
}

function collectFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...collectFiles(full));
    else files.push(full);
  }
  return files;
}

const flattened = flattenSegments(out);
const allFiles = collectFiles(out);
const htmlFiles = allFiles.filter((file) => file.endsWith('.html'));

const bad = htmlFiles.filter((file) => /(?:src|href)="\/_next\//.test(readFileSync(file, 'utf8')));
if (bad.length > 0) {
  console.error(`Unprefixed /_next/ URLs in: ${bad.join(', ')}`);
  process.exit(1);
}

if (allFiles.length > MAX_OUTPUT_FILES) {
  console.error(`Output file count ${allFiles.length} exceeds limit ${MAX_OUTPUT_FILES}.`);
  process.exit(1);
}

console.log(`postbuild: flattened ${flattened} RSC segment files.`);
console.log(
  `postbuild: ${allFiles.length} output files (limit ${MAX_OUTPUT_FILES}), ${htmlFiles.length} HTML pages, no unprefixed /_next/ URLs.`,
);
