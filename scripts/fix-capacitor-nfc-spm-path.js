const fs = require('fs');
const path = require('path');

/**
 * `@art-erp/capacitor-nfc` is installed via `file:packages/capacitor-nfc` (symlink).
 * Cap CLI rewrites plugin Package.swift assuming a real package under
 * `node_modules/@scope/name` (`../../../ios/App/CapApp-SPM/symlinks/capacitor-ios`).
 * SwiftPM resolves the symlink to `packages/capacitor-nfc`, so that path escapes
 * the repo. Rewrite to `../../ios/...` which resolves from the real package root.
 *
 * Run from postinstall and after every `cap sync`.
 */
const root = process.cwd();
const packageSwiftPath = path.join(root, 'packages/capacitor-nfc/Package.swift');

if (!fs.existsSync(packageSwiftPath)) {
	console.log('[nfc-spm] Skip: packages/capacitor-nfc/Package.swift not found');
	process.exit(0);
}

const fromPath = '../../../ios/App/CapApp-SPM/symlinks/capacitor-ios';
const toPath = '../../ios/App/CapApp-SPM/symlinks/capacitor-ios';

const current = fs.readFileSync(packageSwiftPath, 'utf8');
if (!current.includes(fromPath)) {
	if (current.includes(toPath)) {
		console.log('[nfc-spm] Package.swift already uses packages/-relative capacitor-ios path');
		process.exit(0);
	}
	console.log('[nfc-spm] Skip: expected Cap CLI path not present');
	process.exit(0);
}

fs.writeFileSync(packageSwiftPath, current.split(fromPath).join(toPath), 'utf8');
console.log('[nfc-spm] Fixed capacitor-ios path for file: packages/capacitor-nfc (../../ios/...)');
