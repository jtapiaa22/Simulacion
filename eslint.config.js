import js from '@eslint/js';
import globals from 'globals';

const prohibir = (...group) => ({
  'no-restricted-imports': [
    'error',
    { patterns: [{ group, message: 'Esta capa no puede importar ese módulo. Ver AGENTS.md.' }] },
  ],
});

export default [
  { ignores: ['node_modules/', 'coverage/'] },
  js.configs.recommended,
  {
    rules: {
      eqeqeq: 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      // RNF-05: las expresiones no se evalúan como código.
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      // Los stubs declaran los parámetros del contrato aunque todavía no los usen.
      'no-unused-vars': ['error', { args: 'none' }],
    },
  },
  // core no declara globals: usar document, window o process da error.
  {
    files: ['src/core/**/*.js'],
    rules: prohibir('electron', 'node:*', '**/main/**', '**/renderer/**'),
  },
  {
    files: ['src/renderer/**/*.js'],
    languageOptions: { globals: globals.browser },
    rules: prohibir('electron', 'node:*', '**/main/**'),
  },
  {
    files: ['src/main/**/*.js', '*.config.js'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['src/main/**/*.cjs'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
  {
    files: ['tests/**/*.js'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
];
