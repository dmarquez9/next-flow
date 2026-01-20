import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

import importPlugin from 'eslint-plugin-import'
import sortDestructureKeys from 'eslint-plugin-sort-destructure-keys'

const eslintConfig = defineConfig([
  // Reglas base de Next + Core Web Vitals
  ...nextVitals,

  // Reglas TypeScript de Next (typescript-eslint, etc.)
  ...nextTs,

  // Tus reglas personalizadas
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      import: importPlugin,
      'sort-destructure-keys': sortDestructureKeys,
    },
    rules: {
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
          ],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
          pathGroups: [
            {
              pattern: 'react',
              group: 'builtin',
              position: 'before',
            },
          ],
          pathGroupsExcludedImportTypes: ['react'],
        },
      ],
      'sort-destructure-keys/sort-destructure-keys': [
        'error',
        { caseSensitive: false },
      ],
    },
  },

  // Iguales que los defaults de eslint-config-next, pero explícitos
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig
