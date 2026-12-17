import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ignores: [
      'node_modules/**',
      'playwright-report/**',
      'allure-report/**',
      'allure-results/**',
      'blob-report/**',
      'test-results/**',
      'coverage/**',
      '.github/**',
      'api/**',
    ],
  },
  {
    rules: {
      'no-empty-pattern': 'off',
    },
  },
);
