import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { minifyLitTemplates } from './literals.mjs';

const args = process.argv.slice(2);
const targets = [];
const exclude = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--exclude' && args[i + 1]) {
    exclude.push(resolve(args[++i]));
  } else {
    targets.push(resolve(args[i]));
  }
}

if (!targets.length) {
  throw new Error('Usage: node minify-dist.mjs <dir> [--exclude <dir>]');
}

const plugin = minifyLitTemplates({
  include: targets,
  exclude,
  stripCSSComments: true,
});

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walk(full));
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      files.push(full);
    }
  }
  return files;
}

const allFiles = (await Promise.all(targets.map(walk))).flat();
const concurrency = 16;
for (let i = 0; i < allFiles.length; i += concurrency) {
  await Promise.all(allFiles.slice(i, i + concurrency).map(async (file) => {
    // Fast pre-check: skip files with no template backticks.
    const source = await readFile(file, 'utf8');
    if (!source.includes('`')) return;
    const result = await plugin.transform(source, file);
    if (result?.code && result.code !== source) {
      await writeFile(file, result.code);
    }
  }));
}
