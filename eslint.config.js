// @ts-check
const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const jsdoc = require('eslint-plugin-jsdoc').default;

module.exports = defineConfig([
  {
    files: ['**/*.ts', '**/*.html'],
    rules: {
      'max-lines': ['error', 400],
    },
  },
  {
    files: ['**/*.ts'],
    plugins: { jsdoc },
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.createProcessor(),
    rules: {
      'jsdoc/require-jsdoc': [
        'error',
        {
          enableFixer: false,
          exemptEmptyConstructors: false,
          require: {
            FunctionDeclaration: true,
            FunctionExpression: true,
            ArrowFunctionExpression: true,
            MethodDefinition: true,
          },
          // Document callbacks above their call, e.g. describe() and it().
          contexts: ['CallExpression:has(> ArrowFunctionExpression, > FunctionExpression)'],
        },
      ],
      'jsdoc/require-description': 'error',
      'prefer-const': 'warn',
      'max-lines-per-function': [
        'error',
        {
          max: 14,
          skipBlankLines: false,
          skipComments: false,
          IIFEs: true,
        },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
  },
]);
