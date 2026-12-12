import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const esmIndex = readFileSync(join(root, 'dist/esm/index.js'), 'utf8');
mkdirSync(join(root, 'dist'), { recursive: true });
// Minimal CJS shim for tooling that still resolves "main".
writeFileSync(
	join(root, 'dist/plugin.cjs.js'),
	`"use strict";\nmodule.exports = require('./esm/index.js');\n`,
);
console.log('Wrote dist/plugin.cjs.js');
// Ensure package consumers can resolve .js extensions from emitted ESM.
void esmIndex;
