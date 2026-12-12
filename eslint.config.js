// @ts-check
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

// Flat config for ESLint 9 + angular-eslint 22 (replaces .eslintrc.json).
// Parity with prior project baseline: selectors + angular recommended, without new
// Angular 22 recommended rules that would fail the entire legacy codebase.
module.exports = tseslint.config(
	{
		ignores: [
			'projects/**/*',
			'dist/**/*',
			'www/**/*',
			'android/**/*',
			'ios/**/*',
			'node_modules/**/*',
			'packages/**/*',
			// Dot-folder service stubs / specs are outside tsconfig include.
			'src/**/.services/**',
		],
	},
	{
		files: ['**/*.ts'],
		extends: [...angular.configs.tsRecommended],
		processor: angular.processInlineTemplates,
		rules: {
			'@angular-eslint/prefer-standalone': 'off',
			'@angular-eslint/prefer-inject': 'off',
			'@angular-eslint/prefer-on-push-component-change-detection': 'off',
			'@angular-eslint/prefer-signals': 'off',
			// Pre-existing codebase patterns (not introduced by this upgrade).
			'@angular-eslint/no-empty-lifecycle-method': 'off',
			'@angular-eslint/no-output-on-prefix': 'off',
			'@angular-eslint/no-output-native': 'off',
			'@angular-eslint/no-input-rename': 'off',
			'@angular-eslint/use-pipe-transform-interface': 'off',
			'@angular-eslint/use-lifecycle-interface': 'off',
			// Pre-existing base/modal naming (PageBase, *Order, selectors without app-).
			'@angular-eslint/component-class-suffix': 'off',
			'@angular-eslint/component-selector': 'off',
			'@angular-eslint/directive-selector': 'off',
		},
	},
	{
		files: ['**/*.html'],
		extends: [...angular.configs.templateRecommended],
		rules: {
			'@angular-eslint/template/eqeqeq': 'off',
			'@angular-eslint/template/prefer-control-flow': 'off',
		},
	}
);
