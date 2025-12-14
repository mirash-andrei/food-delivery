import withNuxt from './.nuxt/eslint.config.mjs';
import tsParser from '@typescript-eslint/parser';
import vueParser from 'vue-eslint-parser';
import unicorn from 'eslint-plugin-unicorn';

export default withNuxt(
  {
    linterOptions: {
			reportUnusedDisableDirectives: 'error',
		}
  },
  {
    files: [
      '**/app/**/*.{ts,vue,js}',
      '**/server/**/*.{ts,js}'
    ],
    ignores: [
      '**/app/**/*.spec.ts',
      '**/app/stories/**/*.ts'
    ],
    rules: {
      indent: [
        'error',
        2
      ],
      'linebreak-style': [
        'error',
        'unix'
      ],
      quotes: [
        'error',
        'single'
      ],
      semi: [
        'error',
        'always'
      ],
      'comma-dangle': [
        'error', 
        'never'
      ],
      'object-curly-spacing': [
        'error',
        'always'
      ],
      'no-multiple-empty-lines': [
        'error',
        {
          max: 1,
          maxBOF: 0,
          maxEOF: 0
        }
      ],
      curly: 'error',
      'no-nested-ternary': 'error',
      'prefer-const': 'error',
      'no-debugger': 'error',
      'no-alert': 'error',
      'complexity': [
        'error',
        10
      ], // Cyclomatic complexity
      'max-depth': [
        'error',
        5
      ], // Maximum nesting depth
      'max-lines': [
        'error',
        { 
          max: 300, skipBlankLines:
          true,
          skipComments: true 
        }
      ], // Maximum lines of code in a file
      'max-lines-per-function': [
        'error', {
          max: 80,
          skipBlankLines: true, 
          skipComments: true 
        }
      ],
      'max-params': [
        'error',
        3
      ], // Maximum function parameters
      'func-style': [
        'error', 
        'expression',
        { 
          allowArrowFunctions: true 
        }
      ], // Enforce arrow function expressions
      'vue/no-mutating-props': 'error',
      'vue/no-v-html': 'warn',
      'vue/require-direct-export': 'error',
      'vue/no-setup-props-reactivity-loss': 'warn',
      'vue/no-v-model-argument': 'error'
    }
  },
  {
    files: [
      '**/app/**/*.{ts,vue}',
      '**/server/**/*.{ts}'
    ],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tsParser,
        project: ['./tsconfig.eslint.json'],
        tsconfigRootDir: import.meta.dirname,
        extraFileExtensions: ['.vue']
      }
    },
    rules: {
      '@typescript-eslint/no-extraneous-class': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { 
          prefer: 'type-imports',
          fixStyle: 'separate-type-imports'
        }
      ],
      '@typescript-eslint/no-unsafe-call': 'warn',
      '@typescript-eslint/strict-boolean-expressions': 'warn',
      '@typescript-eslint/no-unsafe-member-access': 'warn'
    }
  },
  /* 
  * Enforce filename case consistently but allow different conventions per folder.
  * Use targeted overrides so components, composables and pages can use distinct styles. For more details see: https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/filename-case.md
  * */
  {
    // Components: require PascalCase for Vue components
    files: [
      '**/app/components/**/*.{vue,ts}'
    ],
    plugins: { 'unicorn': unicorn },
    rules: {
      'unicorn/filename-case': [
        'error',
        {
          cases: {
            pascalCase: true
          }
        }
      ]
    }
  },
  {
    // Composables / utils: prefer camelCase for composables and utility modules
    files: [
      '**/app/composables/**/*.ts',
      '**/app/utils/**/*.ts'
    ],
    plugins: { 'unicorn': unicorn },
    rules: {
      'unicorn/filename-case': [
        'error',
        {
          cases: {
            camelCase: true
          }
        }
      ]
    }
  },
  {
    // Pages: allow kebabCase (for dynamic route files)
    files: ['**/app/pages/**/*.vue'],
    plugins: { 'unicorn': unicorn },
    rules: {
      'unicorn/filename-case': [
        'error',
        {
          cases: {
            kebabCase: true
          }
        }
      ]
    }
  },
  {
    ignores: [
      '**/app/error.vue',
      '**/app/composables/useWebSocket.ts',
      '**/server/api/proxy/*.ts'
    ],
    rules: {
      'no-console': [
        'error',
        {
          allow: ['warn', 'error']
        }
      ]
    }
  }
);
