import js from '@eslint/js';
import globals from 'globals';
export default [
  js.configs.recommended,
  { files: ['**/*.mjs'], languageOptions: {globals: globals.node} },
  { files: ['src/scripts/*.js','admin/*.mjs'], languageOptions: {globals: globals.browser} }
];
